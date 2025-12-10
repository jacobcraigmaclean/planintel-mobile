/**
 * Shared API constants and configuration
 */

export const API_TIMEOUTS = {
  DEFAULT: 8000,
  LONG: 30000,
  SHORT: 3000,
} as const;

export const API_RETRY_CONFIG = {
  DEFAULT_RETRIES: 1,
  MAX_RETRIES: 3,
} as const;

export const RATE_LIMITS = {
  ANONYMOUS: 100, // requests per minute
  AUTHENTICATED: 500,
  BUSINESS: 1000,
} as const;
