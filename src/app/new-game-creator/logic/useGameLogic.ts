// src/app/useGameLogic.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { nanoid } from 'nanoid';

export interface Message {
  role: "user" | "ai";
  content: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  generatedHtml: string | null;
  generatedConfig: string | null;
  editMode: boolean;
  createdAt: number;
  updatedAt: number;
  uuid?: string;
  deployedUrl?: string;
}

const SESSIONS_KEY = "pikooSessions";
const ACTIVE_SESSION_KEY = "pikooActiveSessionId";

export function createDefaultSession(): ChatSession {
  const id = Date.now().toString();
  const uuid = nanoid(8);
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
    generatedConfig: null,
    editMode: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    uuid,
  };
}

export function makeTitleFromPrompt(prompt: string): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "New Game Project";
  const slice = trimmed.slice(0, 40);
  return trimmed.length > 40 ? slice + "..." : slice;
}

export function useGameLogic() {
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
  const generatedConfig = activeSession?.generatedConfig ?? null;
  const deployedUrl = activeSession?.deployedUrl ?? null;

  const [searchQuery, setSearchQuery] = useState<string>("");

  const [filteredSessions, setFilteredSessions] = useState<ChatSession[]>([]);

  const [isSearching, setIsSearching] = useState<boolean>(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredSessions(sessions);
      return;
    }

    const query = searchQuery.toLowerCase();

    const filtered = sessions.filter((session) => {
      const title = session.title.toLowerCase();
      const keywords = query.split(" ").filter((k) => k.length > 0);
      return keywords.every((word) => title.includes(word));
    });

    setFilteredSessions(filtered);
  }, [searchQuery, sessions]);

  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      const active = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved);
        const updatedParsed = parsed.map((s) => ({
          ...s,
          uuid: s.uuid || nanoid(8),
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

  useEffect(() => {
    if (isMounted) {
      const validSessions = sessions.filter((s) =>
        s.messages.some((m) => m.role === "user")
      );

      if (validSessions.length > 0) {
        localStorage.setItem(SESSIONS_KEY, JSON.stringify(validSessions));
      }

      if (activeSessionId) {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      }
    }
  }, [sessions, activeSessionId, isMounted]);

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

  const createNewSession = () => {
    const currentIsEmpty = activeSession?.messages.every(
      (m) => m.role !== "user"
    );

    if (currentIsEmpty) {
      setInput("");
      setSidebarOpen(false);
      return;
    }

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

  interface GameApiResponse {
    html: string;
    config: string;
    details: string;
    raw?: string;  // Optional
    url?: string;  // Optional deployed URL from backend
  }

  const handleSubmit = async (e: React.FormEvent) => {
     alert("I am here inside handleSubmit")
    e.preventDefault();
    if (!input.trim() || isLoading || !activeSessionId) return;

    const sessionId = activeSessionId;

    const currentSession =
      sessions.find((s) => s.id === sessionId) || activeSession;

      alert(currentSession)

    if (!currentSession) return;

    const userMessage: Message = { role: "user", content: input };
    const previousMessages = currentSession.messages || [];
    const updatedMessages = [...previousMessages, userMessage];

    setSessions((prev) =>
      prev.map((s) => {
        alert(s.id)
        alert(sessionId)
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
      alert("I am here inside try")
      const backendUrl =
        process.env.NEXT_PUBLIC_GAME_API_URL ||
        "https://backend.pikoo.ai/game-html/";

      let apiMessages: { role: string; content: string }[];

      if (currentSession.editMode && currentSession.generatedHtml) {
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
            : updatedMessages.length - 10;

        const recentMessages = updatedMessages.slice(Math.max(0, startIndex));

        apiMessages = [
          {
            role: "assistant",
            content: `CURRENT GAME CODE (full index.html):\n\n${currentSession.generatedHtml.trim()}\n\nCURRENT CONFIG (full config.json):\n\n${
              currentSession.generatedConfig?.trim() ?? ""
            }`,
          },
          ...recentMessages.map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        ];
      } else {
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
          uuid: currentSession.uuid  // Send UUID to backend for deployment
        }),
      });

      if (!res.ok) {
        const errBody: Partial<GameApiResponse> = await res.json().catch(() => ({}));

        let errorContent: string;

        if (errBody.raw && errBody.raw.trim() !== '') {
          errorContent = errBody.raw;
        } else if (errBody.details && errBody.details.trim() !== '') {
          errorContent = errBody.details;
        } else {
          errorContent = `Backend error: ${res.status} ${res.statusText}`;
        }

        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  messages: [
                    ...s.messages,
                    { role: "ai", content: errorContent },
                  ],
                  updatedAt: Date.now(),
                }
              : s
          )
        );
        return;
      }

      const data: GameApiResponse = await res.json();
      const html = data.html;
      const config = data.config;
      const details = data.details;
      const url = data.url;  // Get deployed URL from response if present

      let shareUrl: string | undefined = undefined;
      if (url) {
        const parsed = new URL(url);
        shareUrl = `https://pikoo.ai/g${parsed.pathname}`;
      }

      const isFirstHtml = !currentSession.generatedHtml && html.trim() !== '';

      const newMessages = [...updatedMessages];
      if (html.trim() === '' && config.trim() === '') {
        const aiContent = details.trim() !== '' ? details : "The backend did not return any response.";
        newMessages.push({ role: "ai", content: aiContent });
      } else {
        if (details.trim() !== '') {
          newMessages.push({ role: "ai", content: details });
        }
        let aiReplyContent = "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇";
        if (shareUrl) {
          aiReplyContent = `Your game has been generated/updated and deployed! Share it here: ${shareUrl}. Scroll down to play it in the preview below. 🎮👇`;
        }
        newMessages.push({ role: "ai", content: aiReplyContent });
      }

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: newMessages,
                generatedHtml: html.trim() !== '' ? html : s.generatedHtml,
                generatedConfig: config.trim() !== '' ? config : s.generatedConfig,
                deployedUrl: shareUrl || s.deployedUrl,
                editMode: isFirstHtml ? true : s.editMode,
                updatedAt: Date.now(),
              }
            : s
        )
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
                      "Error: Failed to connect to the game generator backend.",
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



  
  return {
    sessions,
    activeSessionId,
    activeSession,
    input,
    setInput,
    isLoading,
    isTyping,
    copiedCode,
    setCopiedCode,
    sidebarOpen,
    setSidebarOpen,
    isMounted,
    textareaRef,
    chatTextareaRef,
    messagesEndRef,
    hasStarted,
    messages,
    generatedHtml,
    generatedConfig,
    deployedUrl,
    createNewSession,
    selectSession,
    handleSubmit,
    filteredSessions,
    searchQuery,
    setSearchQuery,
  };
}