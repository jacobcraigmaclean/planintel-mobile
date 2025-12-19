/**
 * InteraCore Mobile App - Environment Configuration
 * ==================================================
 *
 * This module handles environment detection, validation, and configuration.
 * It ensures the app never accidentally connects to the wrong environment.
 *
 * Environments:
 * - local: Developer's machine with Expo Go or dev client
 * - sandbox: TestFlight/Internal testing builds
 * - production: App Store/Play Store builds (DO NOT MODIFY)
 */

export type InteraCoreEnvironment = 'local' | 'sandbox' | 'production';

interface EnvironmentConfig {
  name: InteraCoreEnvironment;
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseProjectId: string;
  isProduction: boolean;
  isSandbox: boolean;
  isLocal: boolean;
  debugEnabled: boolean;
}

/**
 * Valid environment names
 */
const VALID_ENVIRONMENTS: InteraCoreEnvironment[] = ['local', 'sandbox', 'production'];

/**
 * Production Supabase URL - used for safety checks
 */
const PRODUCTION_SUPABASE_URL = 'https://jjolkwljzxrvxqlwezim.supabase.co';

/**
 * Get environment variable with Expo prefix
 */
function getEnvVar(key: string): string | undefined {
  // @ts-ignore - process.env exists in Expo
  return process.env[`EXPO_PUBLIC_${key}`] || process.env[key];
}

/**
 * Detect the current environment
 */
function detectEnvironment(): InteraCoreEnvironment {
  const envVar = getEnvVar('INTERACORE_ENV');

  if (envVar && VALID_ENVIRONMENTS.includes(envVar as InteraCoreEnvironment)) {
    return envVar as InteraCoreEnvironment;
  }

  // Check if running in Expo Go (development)
  // @ts-ignore
  if (__DEV__) {
    return 'local';
  }

  // Default to production for release builds
  console.warn(
    '[InteraCore] EXPO_PUBLIC_INTERACORE_ENV not set. Defaulting to production for release build.'
  );
  return 'production';
}

/**
 * Validate environment safety
 */
function validateEnvironmentSafety(env: InteraCoreEnvironment, supabaseUrl: string): void {
  const isPointingAtProd = supabaseUrl === PRODUCTION_SUPABASE_URL;

  if (env === 'local' && isPointingAtProd) {
    console.warn(
      '\n⚠️  WARNING: Local environment is pointing at PRODUCTION Supabase!\n' +
      '   Consider using a sandbox Supabase project for development.\n'
    );
  }
}

/**
 * Load and validate environment configuration
 */
function loadEnvironmentConfig(): EnvironmentConfig {
  const env = detectEnvironment();

  // Required variables
  const supabaseUrl = getEnvVar('SUPABASE_URL') || '';
  const supabaseAnonKey = getEnvVar('SUPABASE_ANON_KEY') || '';
  const supabaseProjectId = getEnvVar('SUPABASE_PROJECT_ID') || '';

  // Validate required variables
  if (!supabaseUrl) {
    console.error('[InteraCore] EXPO_PUBLIC_SUPABASE_URL is required but not set');
  }

  if (!supabaseAnonKey) {
    console.error('[InteraCore] EXPO_PUBLIC_SUPABASE_ANON_KEY is required but not set');
  }

  // Safety validation
  if (supabaseUrl) {
    validateEnvironmentSafety(env, supabaseUrl);
  }

  const config: EnvironmentConfig = {
    name: env,
    supabaseUrl,
    supabaseAnonKey,
    supabaseProjectId,
    isProduction: env === 'production',
    isSandbox: env === 'sandbox',
    isLocal: env === 'local',
    // @ts-ignore
    debugEnabled: env === 'local' || __DEV__,
  };

  // Log environment info (except in production)
  if (!config.isProduction && config.debugEnabled) {
    console.log(`[InteraCore] Environment: ${env.toUpperCase()}`);
    console.log(`[InteraCore] Supabase: ${supabaseUrl}`);
  }

  return config;
}

/**
 * The current environment configuration
 */
export const environment = loadEnvironmentConfig();

/**
 * Helper to check if we're in a development context
 */
export const isDevelopment = environment.isLocal || environment.isSandbox;

/**
 * Helper to prevent accidental production operations
 */
export function requireNonProduction(operation: string): void {
  if (environment.isProduction) {
    throw new Error(
      `[InteraCore] Operation "${operation}" is not allowed in production.`
    );
  }
}

export default environment;
