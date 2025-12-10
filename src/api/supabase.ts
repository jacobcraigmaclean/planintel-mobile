/**
 * Platform-agnostic Supabase client factory
 * Works on both web (localStorage) and React Native (AsyncStorage)
 */
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

export interface StorageAdapter {
  getItem: (key: string) => Promise<string | null> | string | null;
  setItem: (key: string, value: string) => Promise<void> | void;
  removeItem: (key: string) => Promise<void> | void;
}

// For Expo/React Native, check for EXPO_PUBLIC_ prefixed env vars
const SUPABASE_URL =
  (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_SUPABASE_URL) ||
  (typeof process !== 'undefined' && process.env?.SUPABASE_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_URL) ||
  "https://jjolkwljzxrvxqlwezim.supabase.co";

const SUPABASE_ANON_KEY =
  (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_SUPABASE_ANON_KEY) ||
  (typeof process !== 'undefined' && process.env?.SUPABASE_PUBLISHABLE_KEY) ||
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_PUBLISHABLE_KEY) ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impqb2xrd2xqenhydnhxbHdlemltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4OTEyNjAsImV4cCI6MjA2OTQ2NzI2MH0.mF4xboqb4YXTqjI9RiZP8xtQKq6ctQSKgG4kMSLOCrc";

/**
 * Create a Supabase client with the given storage adapter
 *
 * @param storage - Storage adapter (localStorage for web, AsyncStorage for React Native)
 * @returns Typed Supabase client
 *
 * @example Web usage:
 * ```ts
 * import { createSupabaseClient } from '@planintel/shared';
 * export const supabase = createSupabaseClient(localStorage);
 * ```
 *
 * @example React Native usage:
 * ```ts
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 * import { createSupabaseClient } from '@planintel/shared';
 * export const supabase = createSupabaseClient(AsyncStorage);
 * ```
 */
export function createSupabaseClient(storage: StorageAdapter): SupabaseClient<Database> {
  // Type-safe window check
  const isBrowser = typeof globalThis !== 'undefined' &&
                    typeof (globalThis as any).window !== 'undefined';

  return createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      storage: storage as any,
      persistSession: true,
      autoRefreshToken: true,
      // Security enhancements
      flowType: 'pkce', // Use PKCE flow for better security
      detectSessionInUrl: isBrowser, // Only detect on web
    }
  });
}

/**
 * Web-specific Supabase client using localStorage
 * Import this directly in web apps for convenience
 */
const isBrowser = typeof globalThis !== 'undefined' &&
                  typeof (globalThis as any).window !== 'undefined';

export const supabase = isBrowser
  ? createSupabaseClient((globalThis as any).localStorage)
  : null as any; // Will be null during SSR, but we don't use SSR

export type { Database };
