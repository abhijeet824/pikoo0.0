'use client';

import React, { useState } from 'react';
import { Plus, Search, X, MessageSquare, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext'; // Import your hook
import { useRouter } from 'next/navigation';

interface SidebarContentProps {
  createNewSession: () => void;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  filteredSessions: any[]; 
  activeSessionId: string | number | null; 
  selectSession: (id: any) => void; 
}

const SidebarContent: React.FC<SidebarContentProps> = ({ 
  createNewSession, 
  searchQuery, 
  setSearchQuery, 
  filteredSessions, 
  activeSessionId, 
  selectSession 
}) => {
  const { user, signOutUser, signInWithGoogle } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();

  return (
    <div className="flex flex-col h-full bg-slate-50/50 backdrop-blur-md">
      {/* Header & New Game */}
      <div className="p-4 space-y-4">
        <button 
          onClick={createNewSession} 
          className="group w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-blue-600 transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.2)] hover:shadow-blue-500/30 active:scale-95 text-sm"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" /> 
          New Game 
        </button>

        {/* Smart Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className={`w-4 h-4 transition-colors ${searchQuery ? 'text-blue-500' : 'text-slate-400'}`} />
          </div>
          <input
            type="text"
            placeholder="Search your games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/80 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all placeholder:text-slate-400"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute inset-y-0 right-2 flex items-center px-1 text-slate-400 hover:text-slate-600">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex-1 px-4 overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between px-2 mb-4">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">
            {searchQuery ? 'Search Results' : 'Your Games'}
          </span>
          <span className="text-[10px] bg-slate-200/50 text-slate-600 px-1.5 py-0.5 rounded-md font-bold">
            {filteredSessions.length}
          </span>
        </div>

        <div className="space-y-1.5">
          <AnimatePresence mode="popLayout">
            {filteredSessions.length > 0 ? (
              filteredSessions.map((session) => {
                const isActive = session.id === activeSessionId;
                return (
                  <motion.button
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={session.id}
                    onClick={() => selectSession(session.id)}
                    className={`group w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm transition-all duration-200 relative cursor-pointer hover:-translate-y-[1px] ${
                      isActive ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                    }`}
                  >
                    {isActive && <div className="absolute left-0 w-1 h-4 bg-blue-600 rounded-full" />}
                    <MessageSquare className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"}`} />
                    <span className="truncate flex-1">{session.title}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />}
                  </motion.button>
                );
              })
            ) : (
              <div className="text-center py-10">
                <p className="text-xs text-slate-400 font-medium italic">Describe your game above...</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer / Profile Section */}
      <div className="p-4 mt-auto relative">
        <AnimatePresence>
          {showMenu && user && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-[90px] left-4 right-4 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden"
            >
              <button 
                onClick={() => { signOutUser(); setShowMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {user ? (
          /* LOGGED IN STATE */
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className={`w-full p-3 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:bg-white/60 hover:border-white/80 ${showMenu ? 'ring-2 ring-blue-500/20 shadow-md' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-xl border-2 border-white shadow-lg shadow-blue-500/10 object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white font-bold">
                    {user.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div className="overflow-hidden text-left">
                <div className="font-bold text-sm text-slate-800 truncate">{user.displayName || 'Pikoo User'}</div>
                <div className="text-[11px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded inline-block tracking-tight uppercase">FREE PLAN</div>
              </div>
            </div>
          </button>
        ) : (
          /* LOGGED OUT STATE */
          <button 
            onClick={() => router.push('/login')}
            className="w-full p-3 bg-white border border-slate-200 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all duration-300 group shadow-sm active:scale-95"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
              <LogIn className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
            </div>
            <span className="font-bold text-sm text-slate-700">Sign In</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SidebarContent;