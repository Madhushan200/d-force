'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, CheckCircle, Play, FileText, ChevronRight, 
  Award, Sparkles, AlertCircle, BookOpen 
} from 'lucide-react';
import { mockDb } from '../../../lib/supabase';
import { getCurrentUser } from '../../../lib/auth';
import { ACADEMY_COURSES, MOCK_LESSONS } from '../../../lib/constants';
import { Course, Lesson, CourseProgress } from '../../../lib/types';

export default function CourseClassroom() {
  const params = useParams();
  const router = useRouter();
  const courseId = typeof params.courseId === 'string' ? params.courseId : '';

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [memberId, setMemberId] = useState<string | null>(null);
  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [congratsVisible, setCongratsVisible] = useState(false);

  useEffect(() => {
    if (!courseId) return;

    // Load course
    const c = ACADEMY_COURSES.find((co) => co.id === courseId);
    if (!c) return;
    setCourse(c);

    // Load lessons
    const les = MOCK_LESSONS[courseId] || [
      { id: `${courseId}-1`, title: 'Lesson 1: Getting Started', content: 'This is the first lesson content. Learn the core definitions and terms.' },
      { id: `${courseId}-2`, title: 'Lesson 2: Core Workflows', content: 'Detailed lesson on creating digital value and connecting platforms.' }
    ];
    setLessons(les);

    // Get current member progress
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user && user.role === 'member') {
        const member = mockDb.getMemberByProfileId(user.id);
        if (member) {
          setMemberId(member.id);
          const prog = mockDb.getCourseProgress(member.id).find((p) => p.course_id === courseId);
          if (prog) setProgress(prog);
        }
      }
    };
    checkAuth();
  }, [courseId]);

  if (!course) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-zinc-500 gap-4">
        <AlertCircle className="w-12 h-12 text-zinc-400" />
        <div>Course not found.</div>
        <Link href="/academy" className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-xs">
          Back to Academy
        </Link>
      </div>
    );
  }

  const activeLesson = lessons[activeLessonIndex];
  const completedLessons = progress?.completed_lessons || [];
  const isCurrentCompleted = completedLessons.includes(activeLesson?.id);

  const handleMarkComplete = () => {
    if (!memberId || !activeLesson) return;

    mockDb.completeLesson(course.id, activeLesson.id);
    
    // Refresh progress state
    const progs = mockDb.getCourseProgress(memberId);
    const updatedProg = progs.find((p) => p.course_id === course.id);
    setProgress(updatedProg || null);

    // Check if course completed after this
    if (updatedProg && updatedProg.is_completed) {
      setCongratsVisible(true);
    } else {
      // Go to next lesson if available
      if (activeLessonIndex < lessons.length - 1) {
        setActiveLessonIndex((prev) => prev + 1);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
      
      {/* 1. Sidebar: Lessons Directory list */}
      <div className="w-full lg:w-80 bg-zinc-50 dark:bg-[#07060f] border-r border-zinc-200 dark:border-zinc-900 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-900 flex flex-col gap-3">
          <Link
            href="/academy"
            className="flex items-center gap-1 text-xs text-zinc-500 hover:text-emerald-500 transition-colors font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Academy
          </Link>
          <div>
            <h1 className="font-extrabold text-sm text-zinc-950 dark:text-white line-clamp-1">
              {course.title}
            </h1>
            <p className="text-[10px] text-zinc-400 mt-0.5">Instructor: {course.instructor}</p>
          </div>
        </div>

        <nav className="flex-1 p-2 flex flex-col gap-1">
          {lessons.map((les, idx) => {
            const isCompleted = completedLessons.includes(les.id);
            const isActive = activeLessonIndex === idx;

            return (
              <button
                key={les.id}
                onClick={() => setActiveLessonIndex(idx)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 border border-transparent'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="text-xs font-bold text-zinc-400 dark:text-zinc-600 mt-0.5">
                    {idx + 1}.
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{les.title}</p>
                    <span className="text-[9px] text-zinc-400 flex items-center gap-1 mt-0.5">
                      <FileText className="w-3 h-3" /> Module Lesson
                    </span>
                  </div>
                </div>
                {isCompleted && (
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Progress Bar */}
        {progress && (
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-900 bg-white/20 dark:bg-black/20 flex flex-col gap-2">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500">
              <span>Overall Progress</span>
              <span>{Math.round((completedLessons.length / course.lessons_count) * 100)}%</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${(completedLessons.length / course.lessons_count) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Main content pane */}
      <div className="flex-1 flex flex-col bg-white dark:bg-black overflow-y-auto">
        {activeLesson ? (
          <div className="flex-1 p-6 sm:p-10 max-w-3xl w-full mx-auto flex flex-col gap-8">
            
            {/* Lesson Title */}
            <div className="flex flex-col gap-2 border-b border-zinc-100 dark:border-zinc-900 pb-4">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500">
                Lesson {activeLessonIndex + 1} of {lessons.length}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white">
                {activeLesson.title}
              </h2>
            </div>

            {/* Video Placeholder */}
            <div className="aspect-video w-full rounded-2xl bg-zinc-100 dark:bg-[#07060f] border border-zinc-200 dark:border-zinc-900 overflow-hidden flex flex-col items-center justify-center gap-3 relative shadow-inner group">
              <div className="p-4 rounded-full bg-emerald-500 text-white dark:text-black shadow-lg cursor-pointer transform group-hover:scale-105 transition-transform">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <span className="text-xs font-bold text-zinc-500 tracking-wide uppercase">
                Video Lesson Tutorial Stream (Placeholder)
              </span>
            </div>

            {/* Content Text */}
            <div className="flex flex-col gap-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
              <p>{activeLesson.content}</p>
              
              <h3 className="font-bold text-zinc-950 dark:text-white text-base mt-4">Lesson Practice Action Task:</h3>
              <p>
                Open your digital canvas or tool, implement the steps explained in the lesson, export your template or setup catalog link, and keep it ready to showcase to your assigned rural seller.
              </p>
            </div>

            {/* Actions Bar */}
            <div className="border-t border-zinc-100 dark:border-zinc-900 pt-6 flex items-center justify-between gap-4 mt-auto">
              {!memberId ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 text-amber-500 text-xs w-full">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Please <Link href="/auth/login" className="underline font-bold">Log In</Link> as a D-Force Member to track your learning progress and earn points.</span>
                </div>
              ) : (
                <>
                  <div className="text-xs text-zinc-400">
                    {isCurrentCompleted ? '✓ Completed' : 'Complete to earn points'}
                  </div>
                  
                  <button
                    onClick={handleMarkComplete}
                    disabled={isCurrentCompleted}
                    className={`flex items-center gap-1.5 px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer ${
                      isCurrentCompleted
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-not-allowed'
                        : 'bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black shadow-emerald-500/15'
                    }`}
                  >
                    {isCurrentCompleted ? 'Lesson Completed' : 'Complete & Next'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-zinc-400">
            Select a lesson from the directory to start learning.
          </div>
        )}
      </div>

      {/* Congrats Popup Modal */}
      {congratsVisible && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-8 rounded-3xl text-center max-w-md w-full flex flex-col items-center gap-6 shadow-2xl border border-emerald-500/20">
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 animate-bounce">
              <Award className="w-10 h-10" />
            </div>
            
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                Course Certified!
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Congratulations! You completed all lessons in <strong>{course.title}</strong>. You have been awarded <strong>+{course.points} Points</strong> and a certification badge has been added to your profile.
              </p>
            </div>

            <button
              onClick={() => {
                setCongratsVisible(false);
                router.push('/academy');
              }}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold rounded-xl text-xs"
            >
              Collect Rewards & Exit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
