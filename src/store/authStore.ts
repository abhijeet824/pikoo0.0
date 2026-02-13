// store/authStore.ts
'use client';

import { create } from 'zustand';
import { User } from 'firebase/auth';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  tokenExpiry: number | null; // Timestamp when token expires
  
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setTokenExpiry: (expiry: number | null) => void;
  signOut: () => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,
  tokenExpiry: null,

  setUser: (user) => {
    console.log('authStore: setUser called with', user ? `${user.email} (${user.uid})` : 'null');
    set({ 
      user, 
      isAuthenticated: !!user,
      loading: false  // Always set loading to false when setUser is called
    });
  },

  setLoading: (loading) => {
    console.log('authStore: setLoading called with', loading);
    set({ loading });
  },

  setTokenExpiry: (expiry) => {
    console.log('authStore: setTokenExpiry called with', expiry);
    set({ tokenExpiry: expiry });
  },

  signOut: () => {
    console.log('authStore: signOut called');
    set({ 
      user: null, 
      isAuthenticated: false, 
      tokenExpiry: null,
      loading: false  // Set loading to false on sign out
    });
  },

  reset: () => {
    console.log('authStore: reset called');
    set({ 
      user: null, 
      isAuthenticated: false, 
      loading: true, 
      tokenExpiry: null 
    });
  },
}));