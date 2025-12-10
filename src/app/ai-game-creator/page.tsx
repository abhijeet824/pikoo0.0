// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Copy, Check, Plus, Menu, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";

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
  updatedAt: number;
}

const SESSIONS_KEY = "gamegenSessions";
const ACTIVE_SESSION_KEY = "gamegenActiveSessionId";

function createDefaultSession(): ChatSession {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    title: "New Chat",
    messages: [
      {
        role: "ai",
        content:
          "Hello! I'm your **GamegenAI** — the AI Game Maker! Tell me what kind of game you'd like to create, and I'll build it step by step.",
      },
    ],
    generatedHtml: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function makeTitleFromPrompt(prompt: string): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "New Chat";
  const slice = trimmed.slice(0, 40);
  return trimmed.length > 40 ? slice + "..." : slice;
}

export default function Home() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ----- Load sessions on mount -----
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSIONS_KEY);
      if (stored) {
        const parsed: ChatSession[] = JSON.parse(stored);
        if (parsed.length > 0) {
          setSessions(parsed);
          const storedActiveId = localStorage.getItem(ACTIVE_SESSION_KEY);
          if (storedActiveId && parsed.some((s) => s.id === storedActiveId)) {
            setActiveSessionId(storedActiveId);
          } else {
            setActiveSessionId(parsed[0].id);
          }
          return;
        }
      }
    } catch (e) {
      console.warn("Failed to load chat sessions from localStorage", e);
    }

    // No sessions found -> create default one
    const defaultSession = createDefaultSession();
    setSessions([defaultSession]);
    setActiveSessionId(defaultSession.id);
  }, []);

  // ----- Persist sessions & active session -----
  useEffect(() => {
    try {
      if (sessions.length > 0) {
        localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
      }
      if (activeSessionId) {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      }
    } catch (e) {
      console.warn("Failed to save chat sessions to localStorage", e);
    }
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null;
  const messages: Message[] = activeSession?.messages ?? [];
  const generatedHtml = activeSession?.generatedHtml ?? null;

   // 👉 ADD THIS FUNCTION HERE
  const handleNewChat = () => {
    const newSession = createDefaultSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setSidebarOpen(false); // close mobile sidebar if open
  };

  // ----- Auto scroll on new messages or session switch -----
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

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
        "https://staging.qrksee.com/game-html/";

      const apiMessages = updatedMessages.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      }));

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: apiMessages,
        }),
      });

      if (!res.ok) {
        const errBody: any = await res.json().catch(() => ({}));

        if (
          errBody &&
          typeof errBody.raw === "string" &&
          errBody.raw.length > 0
        ) {
          // Backend returned a markdown prompt instead of HTML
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

      // Optional “game ready” message
      const aiReply: Message = {
        role: "ai",
        content:
          "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇",
      };

      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== sessionId) return s;

          const newMessages = [...s.messages];

          // If backend sent any explanation/notes, show them as an AI message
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
            generatedHtml: html, // pure <!DOCTYPE html> ... </html> from backend
            updatedAt: Date.now(),
          };
        })
      );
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

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!input.trim() || isLoading || !activeSessionId) return;

  //   const sessionId = activeSessionId;
  //   const currentSession =
  //     sessions.find((s) => s.id === sessionId) || activeSession;
  //   if (!currentSession) return;

  //   const userMessage: Message = { role: "user", content: input };
  //   const previousMessages = currentSession.messages || [];
  //   const updatedMessages = [...previousMessages, userMessage];

  //   // Update session locally (add user message + maybe update title)
  //   setSessions((prev) =>
  //     prev.map((s) => {
  //       if (s.id !== sessionId) return s;
  //       const hadUserBefore =
  //         s.messages.filter((m) => m.role === "user").length > 0;
  //       const newTitle = hadUserBefore ? s.title : makeTitleFromPrompt(input);

  //       return {
  //         ...s,
  //         title: newTitle,
  //         messages: updatedMessages,
  //         updatedAt: Date.now(),
  //       };
  //     })
  //   );

  //   setInput("");
  //   setIsLoading(true);

  //   try {
  //     const backendUrl =
  //       process.env.NEXT_PUBLIC_GAME_API_URL ||
  //       "https://staging.qrksee.com/game-html/";

  //     const apiMessages = updatedMessages.map((m) => ({
  //       role: m.role === "user" ? "user" : "assistant",
  //       content: m.content,
  //     }));

  //     const res = await fetch(backendUrl, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         messages: apiMessages,
  //       }),
  //     });

  //     if (!res.ok) {
  //       const errBody: any = await res.json().catch(() => ({}));

  //       if (
  //         errBody &&
  //         typeof errBody.raw === "string" &&
  //         errBody.raw.length > 0
  //       ) {
  //         // Backend returned a markdown prompt instead of HTML
  //         setSessions((prev) =>
  //           prev.map((s) =>
  //             s.id === sessionId
  //               ? {
  //                   ...s,
  //                   messages: [
  //                     ...s.messages,
  //                     { role: "ai", content: errBody.raw },
  //                   ],
  //                   updatedAt: Date.now(),
  //                 }
  //               : s
  //           )
  //         );
  //       } else {
  //         const detail =
  //           (errBody && errBody.detail) ||
  //           `Backend error: ${res.status} ${res.statusText}`;

  //         setSessions((prev) =>
  //           prev.map((s) =>
  //             s.id === sessionId
  //               ? {
  //                   ...s,
  //                   messages: [
  //                     ...s.messages,
  //                     {
  //                       role: "ai",
  //                       content: `Error from game generator API: ${detail}`,
  //                     },
  //                   ],
  //                   updatedAt: Date.now(),
  //                 }
  //               : s
  //           )
  //         );
  //       }

  //       return;
  //     }

  //     const data = await res.json();
  //     const html = data.html as string | undefined;

  //     if (!html) {
  //       setSessions((prev) =>
  //         prev.map((s) =>
  //           s.id === sessionId
  //             ? {
  //                 ...s,
  //                 messages: [
  //                   ...s.messages,
  //                   {
  //                     role: "ai",
  //                     content:
  //                       "The backend did not return any HTML (`data.html` was missing).",
  //                   },
  //                 ],
  //                 updatedAt: Date.now(),
  //               }
  //             : s
  //         )
  //       );
  //       return;
  //     }

  //     const aiReply: Message = {
  //       role: "ai",
  //       content:
  //         "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇",
  //     };

  //     setSessions((prev) =>
  //       prev.map((s) =>
  //         s.id === sessionId
  //           ? {
  //               ...s,
  //               messages: [...s.messages, aiReply],
  //               generatedHtml: html,
  //               updatedAt: Date.now(),
  //             }
  //           : s
  //       )
  //     );
  //   } catch (err: any) {
  //     setSessions((prev) =>
  //       prev.map((s) =>
  //         s.id === sessionId
  //           ? {
  //               ...s,
  //               messages: [
  //                 ...s.messages,
  //                 {
  //                   role: "ai",
  //                   content:
  //                     "Error: Failed to connect to the game generator backend. Check that your Django server is running and CORS/URL are configured.",
  //                 },
  //               ],
  //               updatedAt: Date.now(),
  //             }
  //           : s
  //       )
  //     );
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // ----- Sidebar content (shared between desktop + mobile overlay) -----
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-gray-200 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">GamegenAI</h2>
          <p className="text-xs text-gray-500">AI Game Creator chats</p>
        </div>
        <button
          type="button"
          onClick={handleNewChat}
          className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-blue-700 transition"
        >
          <Plus className="w-3 h-3" />
          New
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {sessions.length === 0 && (
          <p className="px-4 text-xs text-gray-500">
            No chats yet. Start by creating a new one.
          </p>
        )}
        <ul className="space-y-1 px-2">
          {sessions.map((session) => {
            const isActive = session.id === activeSessionId;
            return (
              <li key={session.id}>
                <button
                  onClick={() => {
                    setActiveSessionId(session.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left rounded-lg px-3 py-2 text-xs sm:text-sm transition border ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-800 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <div className="truncate">{session.title}</div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      isActive ? "text-blue-100" : "text-gray-400"
                    }`}
                  >
                    {session.messages.filter((m) => m.role === "user").length}{" "}
                    prompts
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-4 py-3 border-t border-gray-200 text-[11px] text-gray-400">
        <p>Tip: Each chat remembers its own game and preview.</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-gray-200">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-64 bg-white h-full border-r border-gray-200 shadow-xl">
            <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-gray-200">
              <h2 className="text-sm font-semibold text-gray-900">GamegenAI</h2>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-600" />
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

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Header (mobile/top bar) */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 shadow-sm">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-full hover:bg-gray-100 border border-gray-200"
              >
                <Menu className="w-5 h-5 text-gray-700" />
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold">
                  AI Game Creator
                </h1>
                <p className="text-xs sm:text-sm text-gray-500">
                  Your Personal AI Game Creator
                </p>
              </div>
            </div>

            {/* New Chat button only on mobile (desktop has it in sidebar) */}
            <button
              type="button"
              onClick={handleNewChat}
              className="md:hidden inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-blue-700 transition"
            >
              <Plus className="w-3 h-3" />
              New Chat
            </button>
          </div>
        </header>

        {/* Messages + Preview */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 sm:px-6 py-3 sm:py-4 rounded-3xl shadow-sm prose prose-sm max-w-[90%] sm:max-w-none ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-gray-200"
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
                        const match = /language-(\w+)/.exec(className || "");
                        const codeString = String(children).replace(/\n$/, "");

                        if (!inline && match) {
                          return (
                            <div className="my-4 relative group rounded-lg overflow-hidden border border-gray-300">
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(codeString);
                                  setCopiedCode(codeString);
                                  setTimeout(() => setCopiedCode(null), 2000);
                                }}
                                className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1.5 z-10 shadow-lg"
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
                            className="bg-gray-100 px-1.5 py-0.5 rounded text-xs sm:text-sm font-medium text-red-600"
                            {...props}
                          >
                            {children}
                          </code>
                        );
                      }) as Components["code"],

                      h1: ({ children }) => (
                        <h1 className="text-2xl font-bold mt-4 mb-2 text-gray-800">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-xl font-bold mt-3 mb-1 text-gray-800">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-lg font-semibold mt-3 mb-1 text-gray-700">
                          {children}
                        </h3>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-5 my-2 space-y-1">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-5 my-2 space-y-1">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="text-gray-700">{children}</li>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          className="text-blue-100 underline underline-offset-2 hover:text-white font-medium"
                        >
                          {children}
                        </a>
                      ),
                      p: ({ children }) => (
                        <p className="my-2 text-gray-800 leading-relaxed">
                          {children}
                        </p>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-3">
                          {children}
                        </blockquote>
                      ),
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 px-5 py-3 rounded-3xl flex items-center gap-3 shadow-sm">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                  <span className="text-gray-600 text-sm">
                    GamegenAI is thinking...
                  </span>
                </div>
              </div>
            )}

            {generatedHtml && (
              <div className="mt-4 sm:mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                    Live Game Preview
                  </h2>

                  {/* 👉 Open Game Button */}
                  <button
                    onClick={() => {
                      const blob = new Blob([generatedHtml], {
                        type: "text/html",
                      });
                      const url = URL.createObjectURL(blob);
                      window.open(url, "_blank"); // opens in new tab
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-4 py-2 rounded-full shadow"
                  >
                    Open Game
                  </button>
                </div>

                <div className="border border-gray-300 rounded-xl overflow-hidden bg-white shadow-sm">
                  <iframe
                    title="Generated Game Preview"
                    srcDoc={generatedHtml}
                    sandbox="allow-scripts allow-same-origin"
                    className="w-full h-[360px] sm:h-[450px] md:h-[600px] bg-white"
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input bar */}
        <div className="border-t border-gray-200 bg-white p-3 sm:p-4">
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl mx-auto flex flex-col gap-2 sm:gap-3"
          >
            <div className="flex gap-2 sm:gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your dream game... (e.g. 2D platformer, RPG, puzzle, etc.)"
                className="flex-1 bg-gray-100 text-gray-900 rounded-2xl px-4 sm:px-6 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all border border-gray-200 placeholder-gray-500 text-sm sm:text-base"
                disabled={isLoading || !activeSessionId}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim() || !activeSessionId}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-center gap-2 transition shadow-md disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                <span className="hidden sm:inline">
                  {isLoading ? "" : "Send"}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
