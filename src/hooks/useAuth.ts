// hooks/useAuth.ts
'use client';

import { useAuthStore } from '@/store/authStore';
import { auth } from '@/lib/firebase';
import { signInWithPopup, signOut as firebaseSignOut, GoogleAuthProvider } from 'firebase/auth';
import { initializeTokenExpiry, startTokenRefreshTimer, stopTokenRefreshTimer } from '@/lib/authUtils';

export function useAuth() {
  const { user, isAuthenticated, loading } = useAuthStore();
  const setUser = useAuthStore((state) => state.setUser);
  const signOutStore = useAuthStore((state) => state.signOut);

  /**
   * Sign in with Google
   */
  const signInWithGoogle = async () => {
    console.log('useAuth: Triggering Google sign-in...');
    const provider = new GoogleAuthProvider();
    
    try {
      const result = await signInWithPopup(auth, provider);
      console.log('useAuth: Google sign-in successful:', result.user.email);
      
      // Initialize token expiry
      initializeTokenExpiry();
      
      // Start auto-refresh timer
      startTokenRefreshTimer();
      
      // Update Zustand store
      setUser(result.user);
      
      return result.user;
      
    } catch (error: any) {
      console.error('useAuth: Google sign-in error:', error);
      
      if (error.code === 'auth/popup-blocked') {
        alert('Popup blocked—please allow popups for this site and retry.');
      }
      
      throw error;
    }
  };

  /**
   * Sign out user
   */
  const signOutUser = async () => {
    console.log('useAuth: Signing out user...');
    
    try {
      // Stop token refresh timer
      stopTokenRefreshTimer();
      
      // Sign out from Firebase
      await firebaseSignOut(auth);
      
      // Clear Zustand store
      signOutStore();
      
      console.log('useAuth: Sign out successful');
      
    } catch (error) {
      console.error('useAuth: Sign out error:', error);
      throw error;
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    signInWithGoogle,
    signOutUser,
  };
}