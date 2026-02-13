// lib/authUtils.ts
'use client';

import { auth } from '@/lib/firebase';
import { useAuthStore } from '@/store/authStore';

const TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000; // 5 minutes in milliseconds
const TOKEN_VALIDITY_DURATION = 60 * 60 * 1000; // 1 hour (Firebase default)

/**
 * Check if the current token is expiring soon (within 5 minutes)
 */
export function isTokenExpiringSoon(): boolean {
  const { tokenExpiry } = useAuthStore.getState();
  
  if (!tokenExpiry) return true; // No expiry means we should refresh
  
  const now = Date.now();
  const timeUntilExpiry = tokenExpiry - now;
  
  return timeUntilExpiry < TOKEN_REFRESH_THRESHOLD;
}

/**
 * Get a valid Firebase ID token, refreshing if necessary
 * This is the main function used by Axios interceptor
 */
export async function getValidToken(): Promise<string | null> {
  const currentUser = auth.currentUser;
  
  if (!currentUser) {
    console.warn('authUtils: No user logged in');
    return null;
  }

  try {
    // Force refresh if token is expiring soon
    const forceRefresh = isTokenExpiringSoon();
    
    if (forceRefresh) {
      console.log('authUtils: Token expiring soon, forcing refresh...');
    }

    // Get token (Firebase handles caching and refresh automatically)
    const token = await currentUser.getIdToken(forceRefresh);
    
    // Update token expiry in store
    const newExpiry = Date.now() + TOKEN_VALIDITY_DURATION;
    useAuthStore.getState().setTokenExpiry(newExpiry);
    
    console.log('authUtils: Token obtained/refreshed successfully');
    return token;
    
  } catch (error) {
    console.error('authUtils: Error getting token:', error);
    return null;
  }
}

/**
 * Force refresh the user's ID token
 */
export async function refreshUserToken(): Promise<string | null> {
  const currentUser = auth.currentUser;
  
  if (!currentUser) {
    console.warn('authUtils: Cannot refresh token - no user logged in');
    return null;
  }

  try {
    console.log('authUtils: Force refreshing token...');
    const token = await currentUser.getIdToken(true); // Force refresh
    
    // Update expiry
    const newExpiry = Date.now() + TOKEN_VALIDITY_DURATION;
    useAuthStore.getState().setTokenExpiry(newExpiry);
    
    console.log('authUtils: Token force-refreshed successfully');
    return token;
    
  } catch (error) {
    console.error('authUtils: Error force-refreshing token:', error);
    return null;
  }
}

/**
 * Start automatic token refresh timer
 * Refreshes token every 50 minutes (before 1-hour expiry)
 */
let tokenRefreshInterval: NodeJS.Timeout | null = null;

export function startTokenRefreshTimer(): void {
  // Clear existing interval
  if (tokenRefreshInterval) {
    clearInterval(tokenRefreshInterval);
  }

  // Refresh every 50 minutes (3000000ms)
  tokenRefreshInterval = setInterval(async () => {
    const { user } = useAuthStore.getState();
    
    if (user) {
      console.log('authUtils: Auto-refresh timer triggered');
      await refreshUserToken();
    }
  }, 50 * 60 * 1000); // 50 minutes

  console.log('authUtils: Token refresh timer started (50min intervals)');
}

/**
 * Stop automatic token refresh timer
 */
export function stopTokenRefreshTimer(): void {
  if (tokenRefreshInterval) {
    clearInterval(tokenRefreshInterval);
    tokenRefreshInterval = null;
    console.log('authUtils: Token refresh timer stopped');
  }
}

/**
 * Initialize token expiry when user signs in
 */
export function initializeTokenExpiry(): void {
  const expiry = Date.now() + TOKEN_VALIDITY_DURATION;
  useAuthStore.getState().setTokenExpiry(expiry);
}