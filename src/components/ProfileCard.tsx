//components/ProfileCard.tsx

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function ProfileCard() {
  const { user, signOutUser, loading } = useAuth();
  const router = useRouter();

  console.log('ProfileCard: user =', user);
  console.log('ProfileCard: loading =', loading);

  // 1. While the app is checking the cookie/Firebase session
  if (loading) {
    return (
      <div className="h-14 w-48 bg-slate-100 animate-pulse rounded-2xl"></div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {user ? (
          /* STATE: LOGGED IN */
          <motion.div 
            key="user-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white/70 backdrop-blur-2xl border border-slate-200/60 p-3 pr-4 rounded-3xl shadow-sm flex items-center gap-3"
          >
            <div className="relative w-10 h-10">
              <div className="absolute -inset-0.5 bg-linear-to-tr from-blue-600 to-purple-500 rounded-full opacity-40 blur-[1px]"></div>
              <img 
                src={user.photoURL || ''} 
                alt="Profile" 
                className="relative w-full h-full rounded-full border border-white object-cover"
              />
            </div>
            
            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-slate-900 leading-none">{user.displayName?.split(' ')[0]}</p>
              <button 
                onClick={() => signOutUser()}
                className="text-[10px] font-bold text-slate-400 hover:text-red-500 uppercase tracking-wider transition-colors"
              >
                Sign Out
              </button>
            </div>
          </motion.div>
        ) : (
          /* STATE: NOT LOGGED IN */
          <motion.button
            key="login-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => router.push('/login')}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:shadow-md transition-all active:scale-95"
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            Sign In to Pikoo
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}