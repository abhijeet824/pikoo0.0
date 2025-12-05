// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null); // 👈 holds latest index.html
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("chatHistory");
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        {
          role: "ai",
          content:
            "Hello! I'm your **GamegenAI** — the AI Game Maker!  Tell me what kind of game you'd like to create, and I'll build it step by step.",
        },
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chatHistory", JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_GAME_API_URL ||
        "https://staging.qrksee.com/game-html/";

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            ...messages.map((m) => ({
              role: m.role === "user" ? "user" : "assistant",
              content: m.content,
            })),
            { role: "user", content: input },
          ],
        }),
      });

      if (!res.ok) {
        const errBody: any = await res.json().catch(() => ({}));

        if (
          errBody &&
          typeof errBody.raw === "string" &&
          errBody.raw.length > 0
        ) {
          setMessages((prev) => [
            ...prev,
            {
              role: "ai",
              content: errBody.raw, // markdown text with questions
            },
          ]);
        } else {
          const detail =
            (errBody && errBody.detail) ||
            `Backend error: ${res.status} ${res.statusText}`;
          setMessages((prev) => [
            ...prev,
            {
              role: "ai",
              content: `Error from game generator API: ${detail}`,
            },
          ]);
        }

        return;
      }

      const data = await res.json();
      const html = data.html as string | undefined;

      if (!html) {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            content:
              "The backend did not return any HTML (`data.html` was missing).",
          },
        ]);
        return;
      }

      // 🔥 This updates the iframe preview only
      setGeneratedHtml(html);

      // ❌ OLD: this was showing the full index.html as a giant code block
      // const aiReply: Message = {
      //   role: "ai",
      //   content:
      //     "Here is your generated **index.html** for the game:\n\n```html\n" +
      //     html +
      //     "\n```",
      // };
      // setMessages((prev) => [...prev, aiReply]);

      // ✅ NEW: just a small confirmation message (no code)
      const aiReply: Message = {
        role: "ai",
        content:
          "Your game has been generated/updated. Scroll down to play it in the preview below. 🎮👇",
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            "Error: Failed to connect to the game generator backend. Check that your Django server is running and CORS/URL are configured.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b border-gray-200 px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-center">AI game creator</h1>
        <p className="text-sm text-gray-500 text-center mt-1">
          Your Personal AI Game Creator
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={` px-6 py-4 rounded-3xl shadow-sm prose prose-sm max-w-none ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200"
                }`}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    // @ts-ignore
                    code: (({ inline, className, children, ...props }) => {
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
                                fontSize: "14px",
                                padding: "16px",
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
                          className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-medium text-red-600"
                          {...props}
                        >
                          {children}
                        </code>
                      );
                    }) as Components["code"],
                    h1: ({ children }) => (
                      <h1 className="text-2xl font-bold mt-6 mb-3 text-gray-800">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-xl font-bold mt-5 mb-2 text-gray-800">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-700">
                        {children}
                      </h3>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc pl-6 my-3 space-y-1">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal pl-6 my-3 space-y-1">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="text-gray-700">{children}</li>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        className="text-blue-600 underline hover:text-blue-800 font-medium"
                      >
                        {children}
                      </a>
                    ),
                    p: ({ children }) => (
                      <p className="my-3 text-gray-800 leading-relaxed">
                        {children}
                      </p>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4">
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
              <div className="bg-white border border-gray-200 px-6 py-4 rounded-3xl flex items-center gap-3 shadow-sm">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                <span className="text-gray-600">GamegenAI is thinking...</span>
              </div>
            </div>
          )}

          {/* Live preview of generated game using iframe srcDoc */}
          {generatedHtml && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-3 text-gray-800">
                Live Game Preview
              </h2>
              <div className="border border-gray-300 rounded-xl overflow-hidden bg-white shadow-sm">
                <iframe
                  title="Generated Game Preview"
                  srcDoc={generatedHtml}
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-[600px] bg-white"
                />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-gray-200 bg-white p-5">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your dream game... (e.g. 2D platformer, RPG, puzzle, etc.)"
              className="flex-1 bg-gray-100 text-gray-900 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all border border-gray-200 placeholder-gray-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-2xl px-7 py-4 flex items-center gap-2 transition shadow-md disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
              {isLoading ? "" : "Send"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
