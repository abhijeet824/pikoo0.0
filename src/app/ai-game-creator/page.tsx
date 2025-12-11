// src/app/page.tsx (or src/app/ai-game-creator/page.tsx)
"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Copy, Check, Plus, Menu, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "ai";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  generatedHtml: string | null;
  createdAt: number;
}

const SESSIONS_KEY = "gamegenSessions";
const ACTIVE_SESSION_KEY = "gamegenActiveSessionId";

function createDefaultSession(): ChatSession {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    title: "New game idea",
    messages: [
      {
        role: "ai",
        content:
          "Hi! I'm **GamegenAI** — your personal AI game creator.\n\nTell me any game idea (platformer, RPG, puzzle, multiplayer shooter…) and I’ll build a fully playable HTML5 game for you instantly!",
      },
    ],
    generatedHtml: null,
    createdAt: Date.now(),
  };
}

export default function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null); // ← Fixed: proper name
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Helper to avoid repeating setActiveSessionId
  const setActiveId = (id: string) => {
    setActiveSessionId(id);
  };

  // Load sessions
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          setSessions(parsed);
          const active = localStorage.getItem(ACTIVE_SESSION_KEY);
          const validActive = active && parsed.some((s: ChatSession) => s.id === active);
          setActiveId(validActive ? active : parsed[0].id);
          return;
        }
      }
    } catch (_) {}

    const def = createDefaultSession();
    setSessions([def]);
    setActiveId(def.id); // Now works!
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

  const activeSession = sessions.find(s => s.id === activeSessionId);
  const messages = activeSession?.messages ?? [];
  const html = activeSession?.generatedHtml;

  const newChat = () => {
    const sess = createDefaultSession();
    setSessions(prev => [sess, ...prev]);
    setActiveId(sess.id);
    setSidebarOpen(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeSessionId]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !activeSessionId) return;

    const userMsg: Message = { role: "user", content: input };

    setSessions(prev => prev.map(s => s.id === activeSessionId ? {
      ...s,
      messages: [...s.messages, userMsg],
      title: s.messages.length === 1 ? input.slice(0, 40) + (input.length > 40 ? "…" : "") : s.title
    } : s));

    const currentMessages = [...activeSession!.messages, userMsg];
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_GAME_API_URL || "https://staging.qrksee.com/game-html/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: currentMessages.map(m => ({
              role: m.role === "user" ? "user" : "assistant",
              content: m.content
            }))
          })
        }
      );

      const data = await res.json();
      const assistantText = data.assistant_text ?? "";
      const gameHtml = data.html;

      const reply: Message = {
        role: "ai",
        content: assistantText || "Your game is ready! Scroll down to play it."
      };

      setSessions(prev => prev.map(s => s.id === activeSessionId ? {
        ...s,
        messages: assistantText
          ? [...s.messages, userMsg, { role: "ai", content: assistantText }, reply]
          : [...s.messages, userMsg, reply],
        generatedHtml: gameHtml || s.generatedHtml
      } : s));

    } catch (err) {
      setSessions(prev => prev.map(s => s.id === activeSessionId ? {
        ...s,
        messages: [...s.messages, userMsg, {
          role: "ai",
          content: "Sorry, something went wrong. Is your backend running?"
        }]
      } : s));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 flex text-black">
        {/* Gemini Dark Blue Sidebar */}
        <aside className={`fixed md:relative inset-y-0 left-0 z-50 w-64 bg-[#202124] text-gray-200 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-800">
              <button
                onClick={newChat}
                className="w-full flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-700 rounded-xl py-3 text-sm font-medium transition"
              >
                <Plus className="w-5 h-5" />
                New game
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {sessions.map(s => (
                <button
                  key={s.id}
                  onClick={() => { setActiveId(s.id); setSidebarOpen(false); }}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-800 transition ${activeSessionId === s.id ? "bg-gray-800 border-l-4 border-blue-500" : ""}`}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="truncate text-sm">{s.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Chat Area – Gemini Style */}
        <div className="flex-1 flex flex-col bg-linear-to-b from-gray-50 to-white">
          <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-medium flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-blue-600" />
                GamegenAI
              </h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <AnimatePresence>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`my-6 flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-3xl ${m.role === "user" ? "order-2" : ""}`}>
                      <div className={`inline-block px-6 py-4 rounded-3xl shadow-lg ${m.role === "user" ? "bg-blue-600 text-white" : "bg-white"}`}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ /* same as before */ }}>
                          {m.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start my-6">
                  <div className="bg-white px-6 py-4 rounded-3xl shadow-lg flex items-center gap-3">
                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                    <span>Generating your game…</span>
                  </div>
                </motion.div>
              )}

              <AnimatePresence>
                {html && (
                  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="my-12">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-semibold">Your Game is Ready!</h2>
                      <button
                        onClick={() => window.open(URL.createObjectURL(new Blob([html], { type: "text/html" })), "_blank")}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
                      >
                        Open Fullscreen
                      </button>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                      <iframe srcDoc={html} className="w-full h-96 md:h-[600px] bg-white" sandbox="allow-scripts allow-same-origin" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Floating Gemini-style input */}
          <div className="p-4 md:p-8">
            <form onSubmit={send} className="max-w-4xl mx-auto">
              <div className="relative">
                <textarea
                  rows={1}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(e); }}}
                  placeholder="Describe the game you want to create..."
                  className="w-full resize-none rounded-3xl border border-gray-300 bg-white px-6 py-5 pr-16 text-lg shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 bottom-3 p-3 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white shadow-lg transition"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                </button>
              </div>
              <p className="text-center text-xs text-gray-500 mt-3">
                GamegenAI can generate full HTML5 games instantly
              </p>
            </form>
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </>
  );
}