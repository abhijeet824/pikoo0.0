// hooks/useAuth.ts
'use client';

import { useAuthStore } from '@/store/authStore';
import { auth } from '@/lib/firebase';
import { signInWithPopup, signOut as firebaseSignOut, GoogleAuthProvider } from 'firebase/auth';
import { initializeTokenExpiry, startTokenRefreshTimer, stopTokenRefreshTimer } from '@/lib/authUtils';
import axiosInstance from '@/lib/axiosInstance'; // Add this import

export function useAuth() {
  const { user, isAuthenticated, loading } = useAuthStore();
  const setUser = useAuthStore((state) => state.setUser);
  const signOutStore = useAuthStore((state) => state.signOut);

  /**
   * Send user data to backend after Google sign-in
   */
  const sendGoogleSignInToBackend = async (user: any) => {
    try {
      // Get IP address
      let ipAddress = "unknown";
      try {
        const ipResponse = await fetch("https://api.ipify.org?format=json");
        const ipData = await ipResponse.json();
        ipAddress = ipData.ip;
      } catch (ipError) {
        console.error("Failed to fetch IP:", ipError);
      }

      // Send to backend
      await axiosInstance.post("/signin-google/", {
        firebase_uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        ip_address: ipAddress,
      });
      
      console.log("useAuth: User info sent to backend successfully");
    } catch (error) {
      console.error("useAuth: Failed to send user info to backend:", error);
      // Don't throw - allow sign-in to continue even if backend fails
    }
  };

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
      
      // ✅ ADD THIS: Send user data to backend (async, non-blocking)
      sendGoogleSignInToBackend(result.user)
        .catch((err) => {
          console.error("useAuth: Backend sync failed but continuing:", err);
        });
      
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