/**
 * Shared RBAC and permissions utilities
 * This file will be populated with permission logic from the web app
 */

export type UserType = 'patient' | 'business' | 'admin';
export type PortalAccess = 'user' | 'business' | 'admin';

// Placeholder - will be populated from src/lib/permissions.ts
export function hasPortalAccess(userType: UserType | null, portal: PortalAccess): boolean {
  // TODO: Copy from web app
  return true;
}
