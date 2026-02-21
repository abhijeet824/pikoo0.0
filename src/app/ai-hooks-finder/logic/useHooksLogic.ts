"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import axiosInstance from "@/lib/axiosInstance"; // ✅ use your interceptor
import { trackEvent } from "@/lib/mixpanel";

export interface Message {
  role: "user" | "ai";
  content: string;
}

export interface HooksSession {
  id: string;
  title: string;
  messages: Message[];
  isDone: boolean;
  createdAt: number;
  updatedAt: number;
  uuid?: string;
}

const SESSIONS_KEY = "pikooHooksSessions";
const ACTIVE_SESSION_KEY = "pikooHooksActiveSessionId";

function makeTitleFromPrompt(prompt: string): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "New Hooks Session";
  const slice = trimmed.slice(0, 40);
  return trimmed.length > 40 ? slice + "..." : slice;
}

export function createDefaultHooksSession(): HooksSession {
  return {
    id: Date.now().toString(),
    uuid: uuidv4(),
    title: "New Hooks Session",
    messages: [],
    isDone: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

// Convert UI messages → backend history format
function toBackendHistory(messages: Message[]) {
  const recent = messages.slice(-12);
  return recent.map((m) => ({
    role: m.role === "user" ? "user" : "assistant",
    content: m.content,
  }));
}

// Real shape coming from your current backend
type HooksBackendResponse =
  | {
      type: "question";
      question: string | null;
      hooks: null;
    }
  | {
      type: "hooks";
      question: null;
      hooks: Array<{
        hook: string;
        link: string;
      }>;
    };

export function useHooksLogic() {
  const [sessions, setSessions] = useState<HooksSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Sidebar compatibility
  const [searchQuery, setSearchQuery] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatTextareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId),
    [sessions, activeSessionId],
  );

  // Sidebar compatibility: filtered sessions
  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) => (s.title || "").toLowerCase().includes(q));
  }, [sessions, searchQuery]);

  const messages: Message[] = activeSession?.messages ?? [];
  const hasStarted = messages.some((m) => m.role === "user");

  // Load from localStorage
  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(SESSIONS_KEY);
      const active = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (saved) {
        const parsed: HooksSession[] = JSON.parse(saved);
        const normalized = parsed.map((s) => ({
          ...s,
          uuid: s.uuid || uuidv4(),
        }));
        setSessions(normalized);
        setActiveSessionId(active || normalized[0]?.id || null);
      } else {
        const s = createDefaultHooksSession();
        setSessions([s]);
        setActiveSessionId(s.id);
      }
    } catch {
      const s = createDefaultHooksSession();
      setSessions([s]);
      setActiveSessionId(s.id);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    if (activeSessionId)
      localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
  }, [sessions, activeSessionId, isMounted]);

  // Auto-resize textareas
  useEffect(() => {
    const resize = (el: HTMLTextAreaElement | null) => {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    };
    resize(textareaRef.current);
    resize(chatTextareaRef.current);
  }, [input]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeSessionId]);

  const createNewSession = () => {
    const current = activeSession;
    const currentIsEmpty = !current?.messages.some((m) => m.role === "user");
    if (currentIsEmpty) {
      setInput("");
      setSidebarOpen(false);
      return;
    }
    const s = createDefaultHooksSession();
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

    // Prevent sending more messages after final hooks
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
                      "Hooks already generated for this idea.\nStart a new session for another video.",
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

    const userMsg: Message = { role: "user", content: input.trim() };
    const updatedMessages = [...current.messages, userMsg];

    // Optimistic UI update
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
      }),
    );

    const userText = input.trim();
    setInput("");
    setIsLoading(true);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_HOOKS_API_URL ||
        "https://backend.pikoo.ai/hooks/recommend/";

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: userText,
          history: toBackendHistory(updatedMessages),
        }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`API ${res.status}: ${text || "no message"}`);
      }

      const data: HooksBackendResponse = await res.json();

      let aiContent = "";

      if (data.type === "question" && data.question) {
        aiContent = data.question;
      } else if (data.type === "hooks" && data.hooks?.length) {
        aiContent =
          "Here are 5 strong hooks that fit your idea:\n\n" +
          data.hooks
            .map((h, i) => `${i + 1}. **${h.hook}**\n ${h.link}`)

            .join("\n\n") +
          "\n\nPick one and adapt it to your style & voice!";
      } else {
        aiContent =
          "Sorry, something went wrong with the recommendations. Try again?";
      }

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                isDone: data.type === "hooks",
                messages: [
                  ...updatedMessages,
                  { role: "ai", content: aiContent },
                ],
                updatedAt: Date.now(),
              }
            : s,
        ),
      );
      if (data.type === "hooks") {
        trackEvent("Experience Created", {
          pikoo_id: current.uuid,
          prompt: userText,
          which: "hook",
        });
      }
    } catch (err: any) {
      console.error(err);
      const errorMsg = err?.message?.includes("Failed to fetch")
        ? "Cannot reach the backend. Is the server running?"
        : `Error: ${err?.message || "Unknown error"}`;

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                messages: [...s.messages, { role: "ai", content: errorMsg }],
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
    // sidebar
    sessions,
    filteredSessions,
    searchQuery,
    setSearchQuery,
    createNewSession,
    selectSession,
    activeSessionId,

    // generator ui
    activeSession,
    input,
    setInput,
    isLoading,
    sidebarOpen,
    setSidebarOpen,
    isMounted,

    // chat ui
    textareaRef,
    chatTextareaRef,
    messagesEndRef,
    hasStarted,
    messages,
    handleSubmit,
  };
}
