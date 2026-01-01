// app/login/page.tsx
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';  // Add useState

export default function LoginPage() {
  const { user, signInWithGoogle, loading } = useAuth();
  const router = useRouter();
  const [isLoggingIn, setIsLoggingIn] = useState(false);  // New state to track login flow

  useEffect(() => {
    if (user && !loading && !isLoggingIn) {  // Skip if mid-login
      console.log('LoginPage: User logged in, auto-redirecting to /ai-game-creator');
      router.push('/ai-game-creator');
    }
  }, [user, loading, isLoggingIn, router]);

  if (loading) return null;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome</h1>
        <button
          onClick={async () => {
            setIsLoggingIn(true);  // Flag start of login
            try {
              await signInWithGoogle();  // Await full sign-in (including cookie set)
              router.push('/ai-game-creator'); //this is hardcoded i will make it dynamic when its necessary 
            } catch (error) {
              console.error('Login failed:', error);
            } finally {
              setIsLoggingIn(false);  // Reset flag
            }
          }}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
          disabled={loading || isLoggingIn}
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}