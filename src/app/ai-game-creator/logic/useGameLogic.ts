// src/app/useGameLogic.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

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
  const uuid = uuidv4();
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

  const deployGame = async (sessionId: string, htmlToDeploy: string, configToDeploy: string) => {
    const session = sessions.find((s) => s.id === sessionId);
    if (!session?.uuid) return;  // Only check for UUID, since HTML/config are passed directly

    try {
      const deployUrl =
        process.env.NEXT_PUBLIC_DEPLOY_API_URL ||
        "https://backend.pikoo.ai/api/deploy/";

      const res = await fetch(deployUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uuid: session.uuid,
          html: htmlToDeploy,
          config: configToDeploy,
        }),
      });

      if (!res.ok) {
        throw new Error(`Deploy failed: ${res.statusText}`);
      }

      const data = await res.json();
      const url = data.url;

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                deployedUrl: url,
                messages: [
                  ...s.messages,
                  {
                    role: "ai",
                    content: `Game deployed! Share it here: ${url}`,
                  },
                ],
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
                    content: `Deploy error: ${err.message}.`,
                  },
                ],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    }
  };

  // CHANGED: Define an interface for the expected API response structure
  interface GameApiResponse {
    html: string;
    config: string;
    details: string;
    raw?: string;  // Optional, for backward compatibility with some error cases
  }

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
        }),
      });

      // CHANGED: Use the new interface for typing the response/error body
      if (!res.ok) {
        const errBody: Partial<GameApiResponse> = await res.json().catch(() => ({}));

        let errorContent: string;

        // CHANGED: Prioritize 'raw' over 'details' so user sees raw text instead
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
      const html = data.html;  // CHANGED: Assume always string (no | undefined)
      const config = data.config;  // CHANGED: Assume always string (no | undefined)
      const details = data.details;  // CHANGED: Assume always string (no | undefined)

      // CHANGED: Simplified check—no need for !html/!config since always present; just check trimmed emptiness
      if (html.trim() === '' && config.trim() === '') {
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
                        details ||
                        "The backend did not return any HTML or config.",
                    },
                  ],
                  updatedAt: Date.now(),
                }
              : s
          )
        );
        return;
      }

      // Compute the values to deploy upfront (use existing if not new)
      const htmlToDeploy = html.trim() !== '' ? html : currentSession.generatedHtml ?? '';
      const configToDeploy = config.trim() !== '' ? config : currentSession.generatedConfig ?? '';

      // Bail if nothing to deploy (though your earlier check should catch this)
      if (htmlToDeploy === '' && configToDeploy === '') return;

      const isFirstHtml = !currentSession.generatedHtml && html;

      const aiReply: Message = {
        role: "ai",
        content:
          "Your game has been generated/updated. Deploying now... Scroll down to play it in the preview below. 🎮👇",
      };

      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== sessionId) return s;
          const newMessages = [...s.messages];
          if (details && details.trim().length > 0) {
            newMessages.push({ role: "ai", content: details });
          }
          newMessages.push(aiReply);

          return {
            ...s,
            messages: newMessages,
            generatedHtml: html.trim() !== '' ? html : s.generatedHtml,
            generatedConfig: config.trim() !== '' ? config : s.generatedConfig,
            editMode: isFirstHtml ? true : s.editMode,
            updatedAt: Date.now(),
          };
        })
      );

      // Now deploy with the computed values
      await deployGame(sessionId, htmlToDeploy, configToDeploy);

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