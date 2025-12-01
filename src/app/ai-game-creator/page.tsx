// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  

  useEffect(() => {
    const saved = localStorage.getItem("chatHistory");
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        { role: "ai", content: "Hello! I'm your ChaoAI the ai Game Maker" }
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
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY || "YOUR_KEY_HERE";

    if (!API_KEY || API_KEY === "YOUR_KEY_HERE") {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: "ai", content: "Please add your OpenAI API key in `.env.local`" }]);
        setIsLoading(false);
      }, 1000);
      return;
    }

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [...messages, userMessage].map(m => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content
          })),
          temperature: 0.8,
        }),
      });

      const data = await res.json();
      const aiReply = data.choices?.[0]?.message?.content || "No response.";

      setMessages(prev => [...prev, { role: "ai", content: aiReply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "ai", content: "Error: Failed to reach AI." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b border-gray-200 px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-center">Chao AI </h1>
        <p className="text-sm text-gray-500 text-center mt-1">
          Your Own AI Game Maker
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-3xl px-6 py-4 rounded-3xl shadow-sm prose prose-sm max-w-none ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200"
                }`}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }) {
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
                              className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-gray-100 hover:bg-gray-200 text-xs px-3 py-1.5 rounded border flex items-center gap-1.5 z-10"
                            >
                              {copiedCode === codeString ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              {copiedCode === codeString ? "Copied!" : "Copy"}
                            </button>
                            <SyntaxHighlighter
                              language={match[1]}
                              style={tomorrow}
                              customStyle={{ margin: 0, borderRadius: "8px", fontSize: "14px" }}
                              showLineNumbers
                            >
                              {codeString}
                            </SyntaxHighlighter>
                          </div>
                        );
                      }

                      return (
                        <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-medium" {...props}>
                          {children}
                        </code>
                      );
                    },
                    // Optional: style headings, lists, etc.
                    h1: ({ children }) => <h1 className="text-2xl font-bold mt-6 mb-3">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-xl font-bold mt-5 mb-2">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-lg font-semibold mt-4 mb-2">{children}</h3>,
                    ul: ({ children }) => <ul className="list-disc pl-5 my-3 space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal pl-5 my-3 space-y-1">{children}</ol>,
                    a: ({ href, children }) => <a href={href} className="text-blue-600 underline hover:text-blue-800">{children}</a>,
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
                <Loader2 className="w-5 h-5 animate-spin text-gray-500" />
                <span className="text-gray-600">Thinking...</span>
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
              placeholder="Start making your"
              className="flex-1 bg-gray-100 text-gray-900 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all border border-gray-200"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-2xl px-7 py-4 flex items-center gap-2 transition shadow-md"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}