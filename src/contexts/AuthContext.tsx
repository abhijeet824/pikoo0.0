// contexts/AuthContext.tsx
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('AuthProvider: Setting up onAuthStateChanged');
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log('AuthProvider: onAuthStateChanged → User:', currentUser ? { uid: currentUser.uid, email: currentUser.email } : 'null');
      setUser(currentUser);
      setLoading(false);  // Always resolve loading after first fire
    });
    return () => {
      console.log('AuthProvider: Cleaning up listener');
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = async () => {
    console.log('AuthProvider: Triggering signInWithPopup');
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      console.log('AuthProvider: Popup success, setting session for', result.user.email);
      const res = await fetch('/api/auth/set-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      console.log('AuthProvider: Cookie set response:', res.status, res.ok ? 'OK' : 'FAILED');
      if (!res.ok) {
        const errorData = await res.json();
        console.error('AuthProvider: Cookie error details:', errorData);
      }
    } catch (error: any) {
      console.error('AuthProvider: signInWithPopup error:', error);
      if (error.code === 'auth/popup-blocked') {
        alert('Popup blocked—please allow popups for this site (check address bar) and retry.');
      }
    }
  };

  const signOutUser = async () => {
    console.log('AuthProvider: Signing out');
    await signOut(auth);
  };

  const value: AuthContextType = {
    user,
    loading,
    signInWithGoogle,
    signOutUser,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-lg">Authenticating...</div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};