'use client';

import React, { useState } from 'react';
import { Plus, Search, X, MessageSquare, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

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

  console.log('SidebarContent: user =', user);

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Header & New Game */}
      <div className="p-4 space-y-4">
        <button 
          onClick={createNewSession} 
          className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 active:scale-95 text-xs uppercase tracking-widest shadow-lg shadow-black/10"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" /> 
          New Game 
        </button>

        {/* Smart Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className={`w-4 h-4 transition-colors ${searchQuery ? 'text-black' : 'text-gray-300'}`} />
          </div>
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-black focus:bg-white transition-all placeholder:text-gray-300 font-medium"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute inset-y-0 right-2 flex items-center px-1 text-gray-300 hover:text-black">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex-1 px-4 overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between px-2 mb-4 mt-2">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
            {searchQuery ? 'Results' : 'Library'}
          </span>
          <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded-full font-bold">
            {filteredSessions.length}
          </span>
        </div>

        <div className="space-y-1">
          <AnimatePresence mode="popLayout">
            {filteredSessions.length > 0 ? (
              filteredSessions.map((session) => {
                const isActive = session.id === activeSessionId;
                return (
                  <motion.button
                    layout
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    key={session.id}
                    onClick={() => selectSession(session.id)}
                    className={`group w-full text-left px-3 py-3 rounded-xl flex items-center gap-3 text-sm transition-all duration-200 relative ${
                      isActive 
                        ? "bg-black text-white shadow-xl translate-x-1" 
                        : "text-gray-500 hover:bg-gray-50 hover:text-black"
                    }`}
                  >
                    <MessageSquare className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-300 group-hover:text-black"}`} />
                    <span className={`truncate flex-1 ${isActive ? "font-bold" : "font-medium"}`}>
                      {session.title}
                    </span>
                    {isActive && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    )}
                  </motion.button>
                );
              })
            ) : (
              <div className="text-center py-10">
                <p className="text-[11px] text-gray-300 font-bold uppercase tracking-widest">Empty State</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer / Profile Section */}
      <div className="p-4 mt-auto border-t border-gray-50">
        <AnimatePresence>
          {showMenu && user && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-[90px] left-4 right-4 bg-white border border-black/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <button 
                onClick={() => { 
                  signOutUser(); 
                  setShowMenu(false); 
                }}
                className="w-full flex items-center gap-3 px-4 py-4 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {user ? (
          /* LOGGED IN STATE */
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className={`w-full p-2 bg-white border rounded-2xl transition-all duration-300 ${
              showMenu ? 'border-black' : 'border-gray-100 hover:border-black/20'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-xl grayscale hover:grayscale-0 transition-all object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-black">
                    {user.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-black border-2 border-white rounded-full" />
              </div>
              <div className="overflow-hidden text-left">
                <div className="font-black text-[13px] text-black truncate leading-tight uppercase tracking-tighter">
                  {user.displayName || 'Pikoo User'}
                </div>
                <div className="text-[9px] text-gray-400 font-black tracking-widest uppercase">
                  Studio Plan
                </div>
              </div>
            </div>
          </button>
        ) : (
          /* LOGGED OUT STATE */
          <button 
            onClick={() => router.push('/login')}
            className="w-full p-4 bg-black text-white rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-800 transition-all duration-300 group shadow-lg active:scale-95"
          >
            <LogIn className="w-4 h-4" />
            <span className="font-black text-xs uppercase tracking-[0.2em]">Sign In</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SidebarContent;