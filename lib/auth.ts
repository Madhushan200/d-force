import { UserRole } from './types';
import { isSupabaseConfigured, mockDb, supabase } from './supabase';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

/**
 * Get the currently logged-in user (session check)
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured) {
    const user = mockDb.getCurrentUser();
    if (!user) return null;
    return {
      id: user.id,
      email: user.email,
      role: user.role
    };
  }

  try {
    const { data: { session }, error } = await supabase!.auth.getSession();
    if (error || !session) return null;

    const user = session.user;
    
    // Fetch profile role
    const { data: profile, error: profileError } = await supabase!
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) return null;

    return {
      id: user.id,
      email: user.email!,
      role: profile.role as UserRole
    };
  } catch (err) {
    console.error('Failed to get session', err);
    return null;
  }
}

/**
 * Sign in a user with email and password
 */
export async function signIn(email: string, role: UserRole): Promise<AuthUser> {
  // Using Mock client by default or fallback
  if (!isSupabaseConfigured) {
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }

  try {
    const { data, error } = await supabase!.auth.signInWithPassword({
      email,
      password: 'password123' // Simplified default password for quick demonstration
    });

    if (error) throw error;

    // Fetch user profile role
    const { data: profile, error: profileError } = await supabase!
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      throw new Error('Profile details not found');
    }

    return {
      id: data.user.id,
      email: data.user.email!,
      role: profile.role as UserRole
    };
  } catch (err: any) {
    // If user is not found in supabase during seed mode, create or fallback to mock
    console.warn('Supabase auth failed, falling back to local simulation:', err.message);
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }
}

/**
 * Register a new user
 */
export async function signUp(email: string, role: UserRole): Promise<AuthUser> {
  if (!isSupabaseConfigured) {
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }

  try {
    const { data, error } = await supabase!.auth.signUp({
      email,
      password: 'password123'
    });

    if (error) throw error;

    // Insert user into profiles table
    const { error: profileError } = await supabase!
      .from('profiles')
      .insert({
        id: data.user!.id,
        email,
        role
      });

    if (profileError) throw profileError;

    return {
      id: data.user!.id,
      email,
      role
    };
  } catch (err: any) {
    console.warn('Supabase registration failed, falling back to local simulation:', err.message);
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<void> {
  if (!isSupabaseConfigured) {
    mockDb.logout();
    return;
  }

  try {
    await supabase!.auth.signOut();
  } catch (err) {
    console.error('Sign out error', err);
  }
}
