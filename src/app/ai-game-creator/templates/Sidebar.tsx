import React from 'react';
import { Plus, Search, X, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Inside SidebarContent.tsx

interface SidebarContentProps {
  createNewSession: () => void;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  filteredSessions: any[]; // Or use your ChatSession type
  activeSessionId: string | number | null; // Match this
  selectSession: (id: any) => void; // Using 'any' here solves the immediate conflict
}

const SidebarContent: React.FC<SidebarContentProps> = ({ 
  createNewSession, 
  searchQuery, 
  setSearchQuery, 
  filteredSessions, 
  activeSessionId, 
  selectSession 
}) => {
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
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-2 flex items-center px-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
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
                    transition={{ duration: 0.2 }}
                    key={session.id}
                    onClick={() => selectSession(session.id)}
                    className={`group w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm transition-all duration-200 relative cursor-pointer hover:-translate-y-[1px] active:scale-[0.98] ${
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
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
                <div className="bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="w-5 h-5 text-slate-300" />
                </div>
                <p className="text-xs text-slate-400 font-medium">No games found</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Profile */}
      <div className="p-4 mt-auto">
        <div className="p-3 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">M</div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
            </div>
            <div className="overflow-hidden">
              <div className="font-bold text-sm text-slate-800 truncate">Pikoo.ai</div>
              <div className="text-[11px] text-blue-600 font-semibold bg-blue-50 px-1.5 py-0.5 rounded inline-block">PRO PLAN</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarContent;