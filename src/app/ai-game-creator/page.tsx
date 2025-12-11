// src/app/ai-game-creator/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Upload, Send, Sparkles, Gamepad2, Globe, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface ChatSession {
  id: string;
  title: string;
  messages: { role: "user" | "ai"; content: string }[];
}

const SESSIONS_KEY = "pikooSessions";
const ACTIVE_SESSION_KEY = "pikooActiveSessionId";

export default function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Safely derive activeSession and hasStarted
  const activeSession = sessions.find((s) => s.id === activeSessionId);
  const hasStarted = !!activeSession?.messages?.length; // ← Fixed: non-null assertion + safe check

  // Load sessions
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      const active = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved);
        setSessions(parsed);
        setActiveSessionId(active || parsed[0]?.id || null);
      } else {
        const defaultSession: ChatSession = {
          id: Date.now().toString(),
          title: "New Game Project",
          messages: [],
        };
        setSessions([defaultSession]);
        setActiveSessionId(defaultSession.id);
      }
    } catch (e) {
      console.error("Failed to load sessions:", e);
      const defaultSession: ChatSession = {
        id: Date.now().toString(),
        title: "New Game Project",
        messages: [],
      };
      setSessions([defaultSession]);
      setActiveSessionId(defaultSession.id);
    }
  }, []);

  // Save sessions
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
      if (activeSessionId) {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      }
    }
  }, [sessions, activeSessionId]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [input]);

  // Typing animation on first load
  useEffect(() => {
    if (!hasStarted && isTyping && activeSession) {
      const text = "Create a retro pixel platformer with lava caves and flying enemies...";
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          setInput((prev) => prev + text[i]);
          i++;
        } else {
          clearInterval(timer);
          setIsTyping(false);
        }
      }, 40);
      return () => clearInterval(timer);
    }
  }, [hasStarted, isTyping, activeSession]);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: "New Game Project",
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setInput("");
  };

  const selectSession = (id: string) => {
    setActiveSessionId(id);
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !activeSessionId) return;

    const userMessage = { role: "user" as const, content: input };
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSessionId
          ? { ...s, messages: [...s.messages, userMessage] }
          : s
      )
    );
    setInput("");
  };

  return (
    <>
      <div className="flex h-screen bg-white text-slate-900 overflow-hidden">
        {/* Gradient SVG */}
        <svg width="0" height="0">
          <defs>
            <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2b7fff" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </svg>

        {/* Sidebar */}
        <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-6 text-2xl font-bold">
              <svg viewBox="0 0 24 24" className="w-7 h-7">
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="url(#brandGradient)"
                />
              </svg>
              <span>Pikoo</span>
            </div>

            <button
              onClick={createNewSession}
              className="w-full flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg font-medium hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm"
            >
              <Plus className="w-5 h-5" />
              New Game Project
            </button>
          </div>

          <div className="px-4 flex-1 overflow-y-auto">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Your Games
            </div>
            <div className="space-y-1">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => selectSession(session.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-all ${
                    session.id === activeSessionId
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "hover:bg-slate-100"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {session.title}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                M
              </div>
              <div>
                <div className="font-semibold text-sm">Mayank</div>
                <div className="text-xs text-slate-500">Pro Gamer Plan</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 relative flex flex-col items-center justify-center overflow-hidden">
          {/* Glow Blobs */}
          <div className="absolute inset-0 -z-10 opacity-60 pointer-events-none">
            <div className="absolute top-0 left-10 w-[50vw] h-[50vh] rounded-full blur-3xl bg-blue-500/10" />
            <div className="absolute bottom-0 right-0 w-[60vw] h-[60vh] rounded-full blur-3xl bg-purple-500/10" />
          </div>

          {/* Top Nav */}
          <header className="absolute top-0 right-0 p-8 z-10">
            <div className="flex gap-6 text-slate-600">
              <a href="#" className="hover:text-blue-600 font-medium transition">
                Docs
              </a>
              <a href="#" className="hover:text-blue-600 font-medium transition">
                Support
              </a>
            </div>
          </header>

          {/* Hero / Chat View */}
          {!hasStarted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl px-8"
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs">New</span>
                Pikoo Game Engine 2.0 is live →
              </div>

              <h1 className="text-6xl md:text-7xl font-extrabold mb-4">
                Build something
                <svg viewBox="0 0 24 24" className="inline-block w-14 h-14 mx-2 align-middle">
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="url(#brandGradient)"
                  />
                </svg>
                Pikoo
              </h1>
              <p className="text-xl text-slate-600 mb-12">Vibe coding gaming platform for everyone.</p>

              <form onSubmit={sendMessage} className="w-full max-w-3xl">
                <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200/80 transition-all hover:shadow-3xl">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe the game you want to build..."
                    className="w-full bg-transparent text-lg resize-none outline-none min-h-16 max-h-64"
                    rows={3}
                  />

                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                    <div className="flex gap-2">
                      <button type="button" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition">
                        <Upload className="w-5 h-5 text-slate-600" />
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium flex items-center gap-2 transition"
                      >
                        <Sparkles className="w-4 h-4" /> Assets
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium flex items-center gap-2 transition"
                      >
                        <Gamepad2 className="w-4 h-4" /> Genre
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium flex items-center gap-2 transition"
                      >
                        <Globe className="w-4 h-4" /> Vibe
                      </button>
                      <button
                        type="submit"
                        disabled={!input.trim()}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          input.trim()
                            ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700 scale-105"
                            : "bg-slate-200 text-slate-400"
                        }`}
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </form>

              <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur border-t border-slate-200 px-8 py-5 flex justify-between items-center">
                <div className="font-semibold">Community Creations</div>
                <a href="#" className="text-blue-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  View Gallery →
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-slate-500">Chat mode coming soon...</div>
          )}
        </main>
      </div>
    </>
  );
}