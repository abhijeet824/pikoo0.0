"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import axiosInstance from "@/lib/axiosInstance"; // ✅ use your interceptor

export interface Message {
  role: "user" | "ai";
  content: string;
}

export interface GddSession {
  id: string;
  title: string;
  messages: Message[];
  gddPatch: Record<string, any>;
  isDone: boolean;
  createdAt: number;
  updatedAt: number;
  uuid?: string;
}

const SESSIONS_KEY = "pikooGddSessions";
const ACTIVE_SESSION_KEY = "pikooGddActiveSessionId";

function makeTitleFromPrompt(prompt: string): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "New GDD";
  const slice = trimmed.slice(0, 40);
  return trimmed.length > 40 ? slice + "..." : slice;
}

export function createDefaultGddSession(): GddSession {
  const id = Date.now().toString();
  const uuid = uuidv4();
  return {
    id,
    uuid,
    title: "New GDD",
    messages: [
      {
        role: "ai",
        content:
          "Tell me the game idea in one line. I’ll build a simple MVP GDD step by step.",
      },
    ],
    gddPatch: {},
    isDone: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

// Convert UI messages -> backend history format
function toBackendHistory(messages: Message[]) {
  const recent = messages.slice(-20);
  return recent.map((m) => ({
    role: m.role === "user" ? "user" : "ai",
    content: m.content,
  }));
}

type GddApiResponse =
  | {
      type: "question";
      question: string;
      gdd: null;
      patch: Record<string, any>;
    }
  | {
      type: "gdd";
      question: null;
      gdd: string;
      patch: Record<string, any>;
    };

export function useGddLogic() {
  const [sessions, setSessions] = useState<GddSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatTextareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId),
    [sessions, activeSessionId]
  );

  const messages: Message[] = activeSession?.messages ?? [];
  const hasStarted = messages.some((m) => m.role === "user");

  // --- mount: load sessions ---
  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      const active = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (saved) {
        const parsed: GddSession[] = JSON.parse(saved);
        const normalized = parsed.map((s) => ({ ...s, uuid: s.uuid || uuidv4() }));
        setSessions(normalized);
        setActiveSessionId(active || normalized[0]?.id || null);
      } else {
        const s = createDefaultGddSession();
        setSessions([s]);
        setActiveSessionId(s.id);
      }
    } catch {
      const s = createDefaultGddSession();
      setSessions([s]);
      setActiveSessionId(s.id);
    }
  }, []);

  // --- persist to localStorage ---
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    if (activeSessionId) localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
  }, [sessions, activeSessionId, isMounted]);

  // --- auto-resize textareas ---
  useEffect(() => {
    const resize = (el: HTMLTextAreaElement | null) => {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    };
    resize(textareaRef.current);
    resize(chatTextareaRef.current);
  }, [input]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

  const createNewSession = () => {
    const current = activeSession;
    const currentIsEmpty = current?.messages.every((m) => m.role !== "user");
    if (currentIsEmpty) {
      setInput("");
      setSidebarOpen(false);
      return;
    }
    const s = createDefaultGddSession();
    setSessions((prev) => [s, ...prev]);
    setActiveSessionId(s.id);
    setInput("");
    setSidebarOpen(false);
  };

  const selectSession = (id: string) => {
    setActiveSessionId(id);
    setSidebarOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !activeSessionId) return;

    const sessionId = activeSessionId;
    const current = sessions.find((s) => s.id === sessionId);
    if (!current) return;

    if (current.isDone) {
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
                      "This GDD is complete. Start a new session to create another one.",
                  },
                ],
                updatedAt: Date.now(),
              }
            : s
        )
      );
      setInput("");
      return;
    }

    const userMsg: Message = { role: "user", content: input };
    const updatedMessages = [...current.messages, userMsg];

    // optimistic UI update
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== sessionId) return s;
        const hadUserBefore = s.messages.some((m) => m.role === "user");
        return {
          ...s,
          title: hadUserBefore ? s.title : makeTitleFromPrompt(input),
          messages: updatedMessages,
          updatedAt: Date.now(),
        };
      })
    );

    const userText = input;
    setInput("");
    setIsLoading(true);

    try {
      // ✅ use axiosInstance (baseURL already set to https://backend.pikoo.ai)
      const path =
        process.env.NEXT_PUBLIC_GDD_API_URL?.replace("https://backend.pikoo.ai", "") ||
        "/gdd/turn/";

      const { data } = await axiosInstance.post<GddApiResponse>(path, {
        user_message: userText,
        patch: current.gddPatch || {},
        history: toBackendHistory(updatedMessages),
      });

      const aiContent =
        data.type === "question"
          ? data.question
          : data.gdd || "GDD generated, but empty response.";

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                gddPatch: data.patch || s.gddPatch,
                isDone: data.type === "gdd",
                messages: [...updatedMessages, { role: "ai", content: aiContent }],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    } catch (err: any) {
      const status = err?.response?.status;
      const body =
        err?.response?.data != null
          ? typeof err.response.data === "string"
            ? err.response.data
            : JSON.stringify(err.response.data)
          : "";

      const msg = status
        ? `Backend error ${status}: ${body || err?.message || "Request failed."}`
        : `Error: ${err?.message || "Failed to connect."}`;

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: [...s.messages, { role: "ai", content: msg }],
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
    sidebarOpen,
    setSidebarOpen,
    isMounted,
    textareaRef,
    chatTextareaRef,
    messagesEndRef,
    hasStarted,
    messages,
    createNewSession,
    selectSession,
    handleSubmit,
  };
}
