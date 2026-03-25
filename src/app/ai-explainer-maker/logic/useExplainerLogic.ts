// src/app/useGameLogic.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { nanoid } from "nanoid";
import axiosInstance from "@/lib/axiosInstance";
import { trackEvent } from "@/lib/mixpanel";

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

/**
 * 🔥 IMPORTANT:
 * Unique storage keys for THIS tool only
 * This prevents session mixing with other tools.
 */
const SESSIONS_KEY = "pikooExplainerSessions";
const ACTIVE_SESSION_KEY = "pikooExplainerActiveSessionId";

export function createDefaultSession(): ChatSession {
  const id = Date.now().toString();
  const uuid = nanoid(8);

  return {
    id,
    title: "New Explainer",
    messages: [],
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
  if (!trimmed) return "New Explainer";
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

  /* =========================
     SEARCH FILTER
  ========================== */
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

  /* =========================
     LOAD FROM LOCAL STORAGE
  ========================== */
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

  /* =========================
     SAVE TO LOCAL STORAGE
  ========================== */
  useEffect(() => {
    if (!isMounted) return;

    const validSessions = sessions.filter((s) =>
      s.messages.some((m) => m.role === "user"),
    );

    localStorage.setItem(SESSIONS_KEY, JSON.stringify(validSessions));

    if (activeSessionId) {
      localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
    }
  }, [sessions, activeSessionId, isMounted]);

  /* =========================
     AUTO RESIZE TEXTAREA
  ========================== */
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

  /* =========================
     AUTO SCROLL
  ========================== */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

  /* =========================
     CREATE NEW SESSION
  ========================== */
  const createNewSession = () => {
    const currentIsEmpty = activeSession?.messages.every(
      (m) => m.role !== "user",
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
    raw?: string;
    url?: string;
  }

  /* =========================
     HANDLE SUBMIT
  ========================== */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !activeSessionId) return;

    if (activeSession?.deployedUrl) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSessionId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    role: "ai",
                    content:
                      "Your explainer is already generated. Please start a new session to create a different explainer.",
                  },
                ],
                updatedAt: Date.now(),
              }
            : s,
        ),
      );
      setInput("");
      return;
    }

    const sessionId = activeSessionId;
    const currentSession = sessions.find((s) => s.id === sessionId);
    if (!currentSession) return;

    const userMessage: Message = { role: "user", content: input };

    const updatedMessages = [...currentSession.messages, userMessage];

    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              title:
                s.messages.filter((m) => m.role === "user").length === 0
                  ? makeTitleFromPrompt(input)
                  : s.title,
              messages: updatedMessages,
              updatedAt: Date.now(),
            }
          : s,
      ),
    );

    setInput("");
    setIsLoading(true);

    try {
      const endpoint = "/api/interactive/from-transcript/";

      const { data } = await axiosInstance.post<GameApiResponse>(endpoint, {
        input_as_text: userMessage.content,
      });

      const url = data.url;

      let shareUrl: string | undefined;

      if (url) {
        const parsed = new URL(url);
        shareUrl = `https://pikoo.ai/g${parsed.pathname}`;
      }

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                deployedUrl: shareUrl || s.deployedUrl,
                updatedAt: Date.now(),
              }
            : s,
        ),
      );
      if (shareUrl) {
        trackEvent("Experience Created", {
          which: "explainer",
          pikoo_id: currentSession.uuid,
          url: shareUrl,
          prompt: userMessage.content,
        });
      }
    } catch (err: any) {
      const status = err?.response?.status;
      const errBody = err?.response?.data;

      trackEvent("Experience Generation Failed", {
        which: "explainer",
        prompt: userMessage.content,
        error: errBody?.details || errBody?.raw || (status ? `Backend error: ${status}` : "Unknown error"),
      });

      let errorContent =
        "Error: Failed to connect to the quiz generator backend.";

      if (errBody?.raw) errorContent = errBody.raw;
      else if (errBody?.details) errorContent = errBody.details;
      else if (typeof errBody === "string") errorContent = errBody;
      else if (status) errorContent = `Backend error: ${status}`;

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
            : s,
        ),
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
