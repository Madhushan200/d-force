'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Award, CheckCircle, GraduationCap, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { getCurrentUser } from '../../lib/auth';
import { ACADEMY_COURSES } from '../../lib/constants';
import { CourseProgress, Course, DForceMember } from '../../lib/types';

export default function Academy() {
  const [member, setMember] = useState<DForceMember | null>(null);
  const [progressList, setProgressList] = useState<CourseProgress[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState('');

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user && user.role === 'member') {
        const activeMember = mockDb.getMemberByProfileId(user.id);
        if (activeMember) {
          setMember(activeMember);
          setProgressList(mockDb.getCourseProgress(activeMember.id));
        }
      }
    };
    checkAuth();
  }, []);

  // Filter courses
  const filteredCourses = difficultyFilter === '' 
    ? ACADEMY_COURSES 
    : ACADEMY_COURSES.filter(c => c.difficulty === difficultyFilter);

  // Helper to find course progress percentage
  const getCourseProgressDetails = (courseId: string, lessonsCount: number) => {
    const progress = progressList.find(p => p.course_id === courseId);
    if (!progress) return { percent: 0, completed: false };
    
    const count = progress.completed_lessons.length;
    const percent = Math.min(100, Math.round((count / lessonsCount) * 100));
    return {
      percent,
      completed: progress.is_completed
    };
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col gap-12">
      
      {/* Header Banner */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-500/5 via-green-500/5 to-teal-500/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-4 text-center md:text-left md:w-3/5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider w-fit mx-auto md:mx-0">
            <GraduationCap className="w-4 h-4" /> D-Force Academy
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            Learn Digital Skills, Build Rural Sri Lanka
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Gain free training in high-demand areas. Complete course modules, pass practical quizzes, earn gamified points, unlock levels, and start offering digital services to village merchants.
          </p>
        </div>

        {member && (
          <div className="glass-panel p-6 rounded-2xl bg-white/40 dark:bg-black/40 text-center w-full md:w-72 flex flex-col gap-3">
            <div className="text-3xl font-extrabold text-emerald-500">{member.courses_completed}</div>
            <div className="text-xs uppercase font-bold text-zinc-400 tracking-wider">Courses Certified Completed</div>
            <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500" 
                style={{ width: `${(member.courses_completed / ACADEMY_COURSES.length) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-zinc-400 font-semibold font-mono">
              Academy Rank: {member.badge_level}
            </span>
          </div>
        )}
      </div>

      {/* Filter and Content Lists */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">Available Courses</h2>
          <div className="flex gap-2">
            {['', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  difficultyFilter === diff
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-white/50 dark:bg-black/30 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                {diff === '' ? 'All Levels' : diff}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const progress = getCourseProgressDetails(course.id, course.lessons_count);
            return (
              <div 
                key={course.id} 
                className="glass-panel rounded-3xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-800 transition-all flex flex-col justify-between h-full group"
              >
                {/* Image */}
                <div className="h-48 w-full relative">
                  <img src={course.image_url} alt={course.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute top-4 left-4 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] text-emerald-400 font-bold border border-emerald-500/20 uppercase">
                    {course.difficulty}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:text-emerald-500 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                      {course.description}
                    </p>
                  </div>

                  {/* Course stats */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.lessons_count} Lessons</span>
                    </div>

                    {/* Progress slider if member is logged in */}
                    {member && (
                      <div className="flex flex-col gap-1.5 border-t border-zinc-200/50 dark:border-zinc-900/50 pt-3">
                        <div className="flex justify-between text-[10px] font-semibold text-zinc-500">
                          <span>Progress</span>
                          <span>{progress.percent}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${progress.completed ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                            style={{ width: `${progress.percent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <Link
                    href={`/academy/${course.id}`}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-center text-xs font-bold transition-all ${
                      progress.completed
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/20'
                        : 'bg-zinc-100 dark:bg-zinc-900 hover:bg-emerald-500 dark:hover:bg-emerald-500 text-zinc-900 dark:text-zinc-100 hover:text-white dark:hover:text-black'
                    }`}
                  >
                    {progress.completed ? '✓ Certified Completed' : progress.percent > 0 ? 'Continue Course' : 'Start Course'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
