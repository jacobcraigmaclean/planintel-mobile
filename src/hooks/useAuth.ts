/**
 * Platform-agnostic authentication hook
 * Works on both web and React Native
 *
 * Platform-specific notes:
 * - window.location.origin → Use a platform-specific config
 * - localStorage → Handled by Supabase client's storage adapter
 */
import { useState, useEffect } from 'react';
import { User, Session, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

export interface AuthConfig {
  supabase: SupabaseClient<Database>;
  redirectUrl?: string; // Platform-specific redirect URL
  storage?: {
    setItem: (key: string, value: string) => void | Promise<void>;
    getItem: (key: string) => string | null | Promise<string | null>;
  };
}

export interface AuthHook {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, metadata?: { firstName?: string; lastName?: string; user_type?: string }) => Promise<void>;
  signInWithGoogle: (userType: 'patient' | 'business') => Promise<void>;
  signInWithApple: (userType: 'patient' | 'business') => Promise<void>;
  sendPhoneOTP: (phone: string) => Promise<void>;
  verifyPhoneOTP: (phone: string, token: string, userType: 'patient' | 'business') => Promise<void>;
  signOut: () => Promise<void>;
}

/**
 * Authentication hook
 *
 * @example Web usage:
 * ```ts
 * import { supabase } from '@/integrations/supabase/client';
 * import { useAuth } from '@planintel/shared';
 *
 * const auth = useAuth({
 *   supabase,
 *   redirectUrl: window.location.origin,
 *   storage: localStorage
 * });
 * ```
 *
 * @example React Native usage:
 * ```ts
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 * import { supabase } from './supabase'; // Your RN supabase client
 * import { useAuth } from '@planintel/shared';
 *
 * const auth = useAuth({
 *   supabase,
 *   redirectUrl: 'planintel://auth/callback',
 *   storage: AsyncStorage
 * });
 * ```
 */
export const useAuth = (config: AuthConfig): AuthHook => {
  const { supabase, redirectUrl = '', storage } = config;
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, metadata?: { firstName?: string; lastName?: string; user_type?: string }) => {
    setLoading(true);
    try {
      console.log('Starting signup process for:', email, 'Type:', metadata?.user_type);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            first_name: metadata?.firstName,
            last_name: metadata?.lastName,
            user_type: metadata?.user_type,
          }
        }
      });

      if (error) {
        console.error('Signup error:', error);
        throw error;
      }

      console.log('Signup successful:', data?.user?.id);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async (userType: 'patient' | 'business') => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${redirectUrl}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
          scopes: 'email profile',
        },
      });
      if (error) throw error;

      // Store user type for callback handling
      if (storage) {
        await storage.setItem('pendingUserType', userType);
      }
    } finally {
      setLoading(false);
    }
  };

  const signInWithApple = async (userType: 'patient' | 'business') => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'apple',
        options: {
          redirectTo: `${redirectUrl}/auth/callback`,
        },
      });
      if (error) throw error;

      // Store user type for callback handling
      if (storage) {
        await storage.setItem('pendingUserType', userType);
      }
    } finally {
      setLoading(false);
    }
  };

  const sendPhoneOTP = async (phone: string) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone,
      });
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  };

  const verifyPhoneOTP = async (phone: string, token: string, userType: 'patient' | 'business') => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        phone,
        token,
        type: 'sms',
      });
      if (error) throw error;

      // After successful phone verification, record the auth provider
      if (user) {
        await supabase.from('user_auth_providers').insert({
          user_id: user.id,
          provider: 'phone',
          phone: phone,
          is_primary: true,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    session,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signInWithApple,
    sendPhoneOTP,
    verifyPhoneOTP,
    signOut,
  };
};
