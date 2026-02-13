// components/AuthInitializer.tsx
'use client';

import { useEffect } from 'react';
import { initializeAuth } from '@/lib/firebase';

/**
 * AuthInitializer component
 * This initializes the Firebase auth listener when the app mounts
 * Place this component in your root layout
 */
export default function AuthInitializer() {
  useEffect(() => {
    console.log('AuthInitializer: Initializing Firebase auth...');
    const unsubscribe = initializeAuth();

    // Cleanup listener on unmount
    return () => {
      console.log('AuthInitializer: Cleaning up Firebase auth listener');
      unsubscribe();
    };
  }, []);

  // This component doesn't render anything
  return null;
}