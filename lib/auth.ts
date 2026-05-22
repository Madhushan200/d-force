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
    if (error) {
      console.error('Supabase session error:', error);
    }
    
    if (session) {
      const user = session.user;
      
      // Fetch profile role
      let { data: profile, error: profileError } = await supabase!
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profileError || !profile) {
        // Self-heal: Create profile in Supabase using role metadata or default to member
        const fallbackRole = user.user_metadata?.role || 'member';
        console.log('Profile missing or error, attempting self-heal with role:', fallbackRole);
        const { data: newProfile, error: insertError } = await supabase!
          .from('profiles')
          .insert({
            id: user.id,
            email: user.email!,
            role: fallbackRole
          })
          .select('role')
          .single();

        if (!insertError && newProfile) {
          profile = newProfile;
        } else {
          console.warn('Profile self-healing failed:', insertError?.message);
        }
      }

      // Fallback to metadata role to prevent login loop if DB profile is missing
      const finalRole = (profile?.role || user.user_metadata?.role || 'member') as UserRole;
      const authUser: AuthUser = {
        id: user.id,
        email: user.email!,
        role: finalRole
      };
      
      // Sync to mockDb
      mockDb.syncCurrentUser(authUser.id, authUser.email, authUser.role);
      return authUser;
    }

    // Fallback to mock session only if NO Supabase session exists
    const mockUser = mockDb.getCurrentUser();
    if (mockUser) {
      return {
        id: mockUser.id,
        email: mockUser.email,
        role: mockUser.role
      };
    }
    return null;
  } catch (err) {
    console.error('Failed to get session', err);
    // Fallback to mock session on exception
    const mockUser = mockDb.getCurrentUser();
    if (mockUser) {
      return {
        id: mockUser.id,
        email: mockUser.email,
        role: mockUser.role
      };
    }
    return null;
  }
}

/**
 * Sign in a user with email and password
 */
export async function signIn(email: string, role: UserRole, password?: string): Promise<AuthUser> {
  // Using Mock client by default or fallback
  if (!isSupabaseConfigured) {
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }

  try {
    const { data, error } = await supabase!.auth.signInWithPassword({
      email,
      password: password || 'password123'
    });

    if (error) throw error;

    // Fetch user profile role
    let { data: profile, error: profileError } = await supabase!
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      // Self-heal: Create profile in Supabase using role parameters or metadata
      const fallbackRole = data.user.user_metadata?.role || role;
      const { data: newProfile, error: insertError } = await supabase!
        .from('profiles')
        .insert({
          id: data.user.id,
          email: data.user.email!,
          role: fallbackRole
        })
        .select('role')
        .single();

      if (!insertError && newProfile) {
        profile = newProfile;
      }
    }

    // Fallback to metadata or parameter role to prevent block
    const finalRole = (profile?.role || data.user.user_metadata?.role || role) as UserRole;

    const authUser: AuthUser = {
      id: data.user.id,
      email: data.user.email!,
      role: finalRole
    };

    // Sync to mockDb
    mockDb.syncCurrentUser(authUser.id, authUser.email, authUser.role);

    return authUser;
  } catch (err: any) {
    const isPreset = ['member@dforce.lk', 'mentor@dforce.lk', 'client@dforce.lk', 'admin@dforce.lk'].includes(email);
    if (!isPreset) {
      console.error('Supabase authentication failed:', err.message || err);
      throw err;
    }
    // If user is not found in supabase during seed mode, create or fallback to mock
    console.warn('Supabase auth failed, falling back to local simulation:', err.message);
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }
}

/**
 * Register a new user
 */
export async function signUp(email: string, role: UserRole, password?: string): Promise<AuthUser> {
  if (!isSupabaseConfigured) {
    const user = mockDb.setCurrentUser(email, role);
    return user;
  }

  try {
    const { data, error } = await supabase!.auth.signUp({
      email,
      password: password || 'password123',
      options: {
        data: {
          role: role
        },
        emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/auth/login` : undefined
      }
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

    if (profileError) {
      console.warn('Could not insert profile during signup (might need email confirmation):', profileError.message);
    }

    const authUser: AuthUser = {
      id: data.user!.id,
      email,
      role
    };

    // Sync to mockDb
    mockDb.syncCurrentUser(authUser.id, authUser.email, authUser.role);

    return authUser;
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
    mockDb.logout(); // Clear mockDb session as well
  } catch (err) {
    console.error('Sign out error', err);
  }
}
