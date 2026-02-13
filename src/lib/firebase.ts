// lib/firebase.ts
'use client';

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; // Optional, if using Firestore
import { useAuthStore } from '@/store/authStore';
import { initializeTokenExpiry, startTokenRefreshTimer, stopTokenRefreshTimer } from '@/lib/authUtils';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app: FirebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

// Initialize auth (1 arg only: app)
const authInstance = getAuth(app);

// Set persistence AFTER init (this is the correct API)
setPersistence(authInstance, browserLocalPersistence);  // Enables localStorage for auth state

export const auth = authInstance;
export const db = getFirestore(app); // Optional

/**
 * Initialize Firebase auth listener
 * This should be called once in your app layout
 */
export function initializeAuth() {
  console.log('Firebase: Initializing auth listener...');
  
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    console.log('Firebase: Auth state changed ->', user ? `${user.email} (${user.uid})` : 'null');
    
    if (user) {
      console.log('Firebase: User signed in, updating store...');
      // User is signed in
      useAuthStore.getState().setUser(user);
      
      // Initialize token expiry
      console.log('Firebase: Initializing token expiry...');
      initializeTokenExpiry();
      
      // Start auto-refresh timer
      console.log('Firebase: Starting auto-refresh timer...');
      startTokenRefreshTimer();
      
    } else {
      console.log('Firebase: No user, updating store to null...');
      // User is signed out
      useAuthStore.getState().setUser(null);  // This will set loading: false
      
      // Stop auto-refresh timer
      console.log('Firebase: Stopping auto-refresh timer...');
      stopTokenRefreshTimer();
    }
    
    console.log('Firebase: Auth state update complete');
  });

  return unsubscribe;
}