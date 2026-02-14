//components/SidebarProfile.tsx

'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';

export default function SidebarProfile() {
  const { user, signOutUser } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  console.log('SidebarProfile: user =', user);

  if (!user) return null;

  return (
    <div className="relative mt-auto p-4">
      {/* Expanded Menu Popover */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full left-4 mb-4 w-64 bg-white/80 backdrop-blur-2xl border border-slate-200/60 rounded-3xl shadow-2xl p-2 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-slate-100 mb-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Logged in as</p>
              <p className="text-sm font-bold text-slate-900 truncate">{user.email}</p>
            </div>
            
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-2xl transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              My Profile
            </button>
            
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-slate-50 rounded-2xl transition-colors text-blue-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              Upgrade Plan
            </button>

            <button 
              onClick={() => {
                signOutUser();
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-2xl transition-colors mt-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Profile Trigger */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 ${
          isMenuOpen ? 'bg-slate-100 shadow-inner' : 'hover:bg-slate-50'
        }`}
      >
        <div className="relative flex-shrink-0">
          <img 
            src={user.photoURL || ''} 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
          />
          <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        
        <div className="flex-1 text-left overflow-hidden">
          <p className="text-sm font-bold text-slate-900 truncate">{user.displayName}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Free Plan</p>
        </div>

        <svg className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}