// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Upload,
  Send,
  Sparkles,
  Gamepad2,
  Globe,
  MessageSquare,
  Loader2,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";
import Header from "@/components/Header";
import { v4 as uuidv4 } from 'uuid'; // NEW: Import for UUID generation

interface Message {
  role: "user" | "ai";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  generatedHtml: string | null;
  editMode: boolean;
  createdAt: number;
  updatedAt: number;
  uuid?: string; // NEW: Optional UUID for deployment
  deployedUrl?: string; // NEW: Stores the live deployed URL after success
}

const SESSIONS_KEY = "pikooSessions";
const ACTIVE_SESSION_KEY = "pikooActiveSessionId";

function createDefaultSession(): ChatSession {
  const id = Date.now().toString();
  const uuid = uuidv4(); // NEW: Generate UUID immediately
  return {
    id,
    title: "New Game Project",
    messages: [
      {
        role: "ai",
        content:
          "Hello! I'm Pikoo — the Vibe Coding Gaming Platform! Tell me what kind of game you'd like to create, and I'll build it step by step.",
      },
    ],
    generatedHtml: null,
    editMode: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    uuid, // NEW
  };
}

function makeTitleFromPrompt(prompt: string): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "New Game Project";
  const slice = trimmed.slice(0, 40);
  return trimmed.length > 40 ? slice + "..." : slice;
}

export default function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatTextareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId);
  const hasStarted =
    !!activeSession?.messages?.length &&
    activeSession.messages.some((m) => m.role === "user");
  const messages: Message[] = activeSession?.messages ?? [];
  const generatedHtml = activeSession?.generatedHtml ?? null;
  const deployedUrl = activeSession?.deployedUrl ?? null; // NEW

  // Load sessions (client-only)
  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      const active = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved);
        // NEW: Backfill UUID for old sessions if missing
        const updatedParsed = parsed.map(s => ({
          ...s,
          uuid: s.uuid || uuidv4(),
        }));
        setSessions(updatedParsed);
        setActiveSessionId(active || updatedParsed[0]?.id || null);
      } else {
        const defaultSession = createDefaultSession();
        setSessions([defaultSession]);
        setActiveSessionId(defaultSession.id);
      }
    } catch (e) {
      console.error("Failed to load sessions:", e);
      const defaultSession = createDefaultSession();
      setSessions([defaultSession]);
      setActiveSessionId(defaultSession.id);
    }
  }, []);

  // Save sessions
  useEffect(() => {
    if (sessions.length > 0 && isMounted) {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
      if (activeSessionId) {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      }
    }
  }, [sessions, activeSessionId, isMounted]);

  // Auto-resize textarea
  useEffect(() => {
    const resizeTextarea = (textarea: HTMLTextAreaElement | null) => {
      if (textarea) {
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    };
    resizeTextarea(textareaRef.current);
    resizeTextarea(chatTextareaRef.current);
  }, [input]);

  // Typing animation on first load (only after mount to avoid hydration mismatch)
  useEffect(() => {
    if (!hasStarted && isTyping && activeSession && isMounted) {
      const text =
        " Create a retro pixel platformer with lava caves and flying enemies...";
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length - 1) {
          setInput((prev) => prev + text[i]);
          i++;
        } else {
          clearInterval(timer);
          setIsTyping(false);
        }
      }, 40);
      return () => clearInterval(timer);
    }
  }, [hasStarted, isTyping, activeSession, isMounted]);

  // Auto scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

  const createNewSession = () => {
    const newSession = createDefaultSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setInput("");
    setSidebarOpen(false);
  };

  const selectSession = (id: string) => {
    setActiveSessionId(id);
    setSidebarOpen(false);
  };

  // NEW: Function to deploy the game HTML to backend
  const deployGame = async (sessionId: string) => {
    const session = sessions.find((s) => s.id === sessionId);
    if (!session?.generatedHtml || !session.uuid) return;

    try {
      const deployUrl =
        process.env.NEXT_PUBLIC_DEPLOY_API_URL ||
        "https://backend.pikoo.ai/api/deploy/"; // NEW: Assume this env var or default URL

      const res = await fetch(deployUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uuid: session.uuid,
          html: session.generatedHtml,
        }),
      });

      if (!res.ok) {
        throw new Error(`Deploy failed: ${res.statusText}`);
      }

      const data = await res.json();
      const url = data.url; // Expect { url: "https://game.pikoo.ai/<uuid>/" }

      // Save deployed URL to session
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                deployedUrl: url,
                messages: [
                  ...s.messages,
                  { role: "ai", content: `Game deployed! Share it here: ${url}` },
                ],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    } catch (err: any) {
      // Show error in chat
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    role: "ai",
                    content: `Deploy error: ${err.message}. The preview still works locally.`,
                  },
                ],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !activeSessionId) return;

    const sessionId = activeSessionId;
    const currentSession =
      sessions.find((s) => s.id === sessionId) || activeSession;
    if (!currentSession) return;

    const userMessage: Message = { role: "user", content: input };
    const previousMessages = currentSession.messages || [];
    const updatedMessages = [...previousMessages, userMessage];

    // Update session locally (add user message + maybe update title)
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== sessionId) return s;
        const hadUserBefore =
          s.messages.filter((m) => m.role === "user").length > 0;
        const newTitle = hadUserBefore ? s.title : makeTitleFromPrompt(input);

        return {
          ...s,
          title: newTitle,
          messages: updatedMessages,
          updatedAt: Date.now(),
        };
      })
    );

    setInput("");
    setIsLoading(true);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_GAME_API_URL ||
        "https://backend.pikoo.ai/game-html/";

      let apiMessages: { role: string; content: string }[];

      if (currentSession.editMode && currentSession.generatedHtml) {
        // EDIT MODE: Send only current code + recent conversation
        const generationMarkerText =
          "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇";

        // Find where the first generation message appeared
        const generationMsgIndex = updatedMessages.findIndex(
          (msg) =>
            msg.role === "ai" &&
            msg.content.startsWith(
              "Your game has been generated/updated. Scroll down"
            )
        );

        const startIndex =
          generationMsgIndex !== -1
            ? generationMsgIndex
            : updatedMessages.length - 10; // fallback: last few messages

        const recentMessages = updatedMessages.slice(Math.max(0, startIndex));

        apiMessages = [
          {
            role: "assistant",
            content: `CURRENT GAME CODE (full index.html):\n\n${currentSession.generatedHtml.trim()}`,
          },
          ...recentMessages.map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        ];
      } else {
        // CREATION MODE: Send full history
        apiMessages = updatedMessages.map((m) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        }));
      }

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: apiMessages,
          edit_mode: currentSession.editMode,
        }),
      });

      if (!res.ok) {
        const errBody: any = await res.json().catch(() => ({}));

        if (
          errBody &&
          typeof errBody.raw === "string" &&
          errBody.raw.length > 0
        ) {
          setSessions((prev) =>
            prev.map((s) =>
              s.id === sessionId
                ? {
                    ...s,
                    messages: [
                      ...s.messages,
                      { role: "ai", content: errBody.raw },
                    ],
                    updatedAt: Date.now(),
                  }
                : s
            )
          );
        } else {
          const detail =
            (errBody && errBody.detail) ||
            `Backend error: ${res.status} ${res.statusText}`;

          setSessions((prev) =>
            prev.map((s) =>
              s.id === sessionId
                ? {
                    ...s,
                    messages: [
                      ...s.messages,
                      {
                        role: "ai",
                        content: `Error from game generator API: ${detail}`,
                      },
                    ],
                    updatedAt: Date.now(),
                  }
                : s
            )
          );
        }

        return;
      }

      const data = await res.json();
      const html = data.html as string | undefined;
      const assistantText = data.assistant_text as string | undefined;

      if (!html) {
        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  messages: [
                    ...s.messages,
                    {
                      role: "ai",
                      content:
                        "The backend did not return any HTML (`data.html` was missing).",
                    },
                  ],
                  updatedAt: Date.now(),
                }
              : s
          )
        );
        return;
      }

      // Detect FIRST time HTML is generated
      const wasInEditMode = currentSession.editMode;
      const isFirstHtml = !currentSession.generatedHtml && html;

      const aiReply: Message = {
        role: "ai",
        content:
          "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇",
      };

      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== sessionId) return s;

          const newMessages = [...s.messages];

          if (assistantText && assistantText.trim().length > 0) {
            newMessages.push({
              role: "ai",
              content: assistantText,
            });
          }

          newMessages.push(aiReply);

          return {
            ...s,
            messages: newMessages,
            generatedHtml: html,
            editMode: isFirstHtml ? true : s.editMode,
            updatedAt: Date.now(),
          };
        })
      );

      // NEW: Auto-deploy on every HTML generation/update
      await deployGame(sessionId);

    } catch (err: any) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    role: "ai",
                    content:
                      "Error: Failed to connect to the game generator backend. Check that your Django server is running and CORS/URL are configured.",
                  },
                ],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Sidebar Content
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <button
            onClick={createNewSession}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg font-medium hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm text-sm"
          >
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>

      <div className="px-4 mt-4">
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

      <div className="mt-auto p-4 border-t border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          <div>
            <div className="font-semibold text-sm">Pikoo.ai</div>
            <div className="text-xs text-slate-500">Pro Gamer Plan (Free)</div>
          </div>
        </div>
      </div>
    </div>
  );

  // Show loading/placeholder until mounted to avoid hydration mismatches
  if (!isMounted) {
    return <div className="flex h-screen bg-white" />; // Minimal placeholder
  }

  return (
    <>
      <div className="flex h-screen bg-white text-slate-900 overflow-hidden">
        {/* Gradient Definitions */}
        <svg width="0" height="0">
          <defs>
            <linearGradient
              id="brandGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#2b7fff" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </svg>

        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-slate-50 border-r border-slate-200  flex-col">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="w-64 bg-slate-50 h-full border-r border-slate-200 shadow-xl">
              <div className="flex items-center justify-between p-4 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xl font-bold">
                  <svg viewBox="0 0 24 24" className="w-6 h-6">
                    <path
                      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                      fill="url(#brandGradient)"
                    />
                  </svg>
                  <span>Pikoo</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-1">
                  <X className="w-6 h-6 text-slate-600" />
                </button>
              </div>
              <SidebarContent />
            </div>
            <div
              className="flex-1 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            />
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 relative flex flex-col overflow-hidden">
          {/* Background Glow Blobs */}
          <div className="absolute inset-0 -z-10 opacity-60">
            <div className="absolute top-0 left-10 w-[50vw] h-[50vh] rounded-full blur-3xl bg-blue-500/10"></div>
            <div className="absolute bottom-0 right-0 w-[60vw] h-[60vh] rounded-full blur-3xl bg-purple-500/10"></div>
          </div>

          {/* Top Nav */}
          <header className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-4 border-b border-slate-200 bg-white/80 backdrop-blur z-40">
             <Header/> 
          </header>

          {/* Content */}
          {!hasStarted ? (
            <div className="flex-1 flex flex-col justify-center items-center px-8 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-6xl text-center space-y-8 pb-24"
              >
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                  <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs">
                    New
                  </span>
                  Pikoo Game Engine 2.0 is live →
                </div>

                <h1 className="text-6xl md:text-6xl font-extrabold leading-tight">
                  Build something
                  <svg
                    viewBox="0 0 24 24"
                    className="inline-block w-14 h-14 mx-2 -mt-2 align-middle"
                  >
                    <path
                      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                      fill="url(#brandGradient)"
                    />
                  </svg>
                  Pikoo
                </h1>

                <p className="text-xl text-slate-600">
                  Vibe coding gaming platform for everyone.
                </p>

                {/* Input Form */}
                <form onSubmit={handleSubmit} className="w-full">
                  <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200/80 hover:shadow-3xl transition-shadow">
                    <div className="flex items-start gap-3 flex-1">
                      <textarea
                        ref={chatTextareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Message Pikoo..."
                        className="flex-1 bg-transparent text-lg resize-none outline-none min-h-12 max-h-32 overflow-y-auto placeholder:text-slate-400"
                        rows={1}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                      />
                     
                    </div>

                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                      <div className="flex gap-2">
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
                          disabled={!input.trim() || isLoading}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                            input.trim() && !isLoading
                              ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                              : "bg-slate-200 text-slate-400"
                          }`}
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </motion.div>

            </div>
          ) : (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto pt-20 pb-40 px-4 md:px-8">
                <div className="max-w-3xl mx-auto space-y-6">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-2xl px-6 py-4 rounded-3xl ${
                          msg.role === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-white text-slate-900 border border-slate-200"
                        }`}
                      >
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            code: (({
                              inline,
                              className,
                              children,
                              ...props
                            }: any) => {
                              const match = /language-(\w+)/.exec(
                                className || ""
                              );
                              const codeString = String(children).replace(
                                /\n$/,
                                ""
                              );

                              if (!inline && match) {
                                return (
                                  <div className="my-4 relative group rounded-lg overflow-hidden border border-slate-300">
                                    <button
                                      onClick={() => {
                                        navigator.clipboard.writeText(
                                          codeString
                                        );
                                        setCopiedCode(codeString);
                                        setTimeout(
                                          () => setCopiedCode(null),
                                          2000
                                        );
                                      }}
                                      className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1.5 z-10 shadow-lg"
                                    >
                                      {copiedCode === codeString ? (
                                        <>
                                          <Check className="w-3.5 h-3.5" />
                                          Copied!
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3.5 h-3.5" />
                                          Copy
                                        </>
                                      )}
                                    </button>
                                    <SyntaxHighlighter
                                      language={match[1] || "text"}
                                      style={tomorrow}
                                      customStyle={{
                                        margin: 0,
                                        borderRadius: "8px",
                                        fontSize: "13px",
                                        padding: "12px",
                                      }}
                                      showLineNumbers
                                      wrapLines
                                    >
                                      {codeString}
                                    </SyntaxHighlighter>
                                  </div>
                                );
                              }

                              return (
                                <code
                                  className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-medium text-red-600"
                                  {...props}
                                >
                                  {children}
                                </code>
                              );
                            }) as Components["code"],
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex justify-start my-8">
                      <div className="bg-white border border-slate-200 px-6 py-4 rounded-3xl flex items-center gap-3">
                        <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                        <span className="text-slate-600">Generating...</span>
                      </div>
                    </div>
                  )}

                  {generatedHtml && !isLoading && activeSession?.editMode && (
                    <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg max-w-fit mx-auto mb-4">
                      <Sparkles className="w-4 h-4" />
                      Edit Mode Active — Tell me what to change!
                    </div>
                  )}

                  {generatedHtml && !isLoading && (
                    <div className="mt-8 space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-slate-900">
                          Live Game Preview
                        </h2>
                        <button
                          onClick={() => {
                            const blob = new Blob([generatedHtml], {
                              type: "text/html",
                            });
                            const url = URL.createObjectURL(blob);
                            window.open(url, "_blank");
                          }}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                        >
                          Open Game
                        </button>
                      </div>
                      <div className="border border-slate-300 rounded-xl overflow-hidden bg-white shadow-md">
                        <iframe
                          title="Generated Game Preview"
                          srcDoc={generatedHtml}
                          sandbox="allow-scripts allow-same-origin"
                          className="w-full h-[400px] md:h-[600px] bg-white"
                        />
                      </div>
                      {/* NEW: Show deployed URL if available */}
                      {deployedUrl && (
                        <div className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg max-w-fit mx-auto">
                          <Globe className="w-4 h-4" />
                          Live at: {deployedUrl}
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(deployedUrl);
                              setCopiedCode(deployedUrl);
                              setTimeout(() => setCopiedCode(null), 2000);
                            }}
                            className="ml-2 p-1 rounded hover:bg-blue-100"
                          >
                            {copiedCode === deployedUrl ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Bottom Input for Chat Mode */}
              <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur border-t border-slate-200 z-10 md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl md:px-8 md:rounded-3xl md:shadow-2xl md:border md:border-slate-200/80">
                <form onSubmit={handleSubmit} className="p-4 md:p-6">
                  <div className="flex items-end gap-3">
                    <textarea
                      ref={textareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Describe the game you want to build..."
                      className="w-full bg-transparent text-lg resize-none outline-none min-h-16 max-h-64"
                      rows={3}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmit(e);
                        }
                      }}
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || isLoading}
                      className={`p-3 rounded-full transition-all ${
                        input.trim() && !isLoading
                          ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                          : "bg-slate-200 text-slate-400"
                      }`}
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}