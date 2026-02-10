// app/.../templates/GameGenerator.tsx (your existing file, updated to use StartScreen)
"use client";

import * as React from "react";
import { Plus, Loader2 } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { prism } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";

import DeployedPreviewCard from "./PreviewCard";
import StartScreen from "./StartScreen";

type Message = {
  role: "user" | "ai";
  content: string;
};

type Props = {
  // chat state
  input: string;
  setInput: (v: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;

  // from useGameLogic
  hasStarted: boolean;
  messages: Message[];
  deployedUrl: string | null;

  copiedCode: string | null;
  setCopiedCode: (v: string | null) => void;

  // refs
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  chatTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
};

export default function GameGeneratorCenter({
  input,
  setInput,
  handleSubmit,
  isLoading,

  hasStarted,
  messages,
  deployedUrl,

  copiedCode,
  setCopiedCode,

  textareaRef,
  chatTextareaRef,
  messagesEndRef,
}: Props) {
  return (
    <main className="flex-1 relative flex flex-col overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      {!hasStarted ? (

        <StartScreen
          input={input}
          setInput={setInput}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          title="Game Generator"
          subtitle="Write your idea of a simple, single player, 2D game. Answer a few simple
      questions. And your playable shareable game will be ready in minutes."
          placeholder="What game do you want to make?"
        />


      ) : (
        <>
          <div className="flex-1 overflow-y-auto pt-10 pb-10 px-4 md:px-8 scroll-smooth">
            <div className="mx-auto w-full max-w-3xl space-y-6">
              {messages.map((msg, i) => {
                const isUser = msg.role === "user";

                return (
                  <div
                    key={i}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {isUser ? (
                      // ✅ USER (black bubble)
                      <div
                        className={[
                          "w-fit",
                          "max-w-[85%] sm:max-w-[764px]",
                          "bg-black text-white",
                          "rounded-[6px] overflow-hidden",
                          "p-[10px]",
                        ].join(" ")}
                      >
                        <div className="flex items-start gap-[10px] text-white">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              code: (({ inline, className, children, ...props }: any) => {
                                const match = /language-(\w+)/.exec(className || "");
                                const codeString = String(children).replace(/\n$/, "");

                                if (!inline && match) {
                                  return (
                                    <div className="my-3 relative group rounded-md overflow-hidden border border-white/10 text-left">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          navigator.clipboard.writeText(codeString);
                                          setCopiedCode(codeString);
                                          setTimeout(() => setCopiedCode(null), 2000);
                                        }}
                                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition
                                         bg-white text-black text-[10px] px-2 py-1 rounded font-bold z-10"
                                      >
                                        {copiedCode === codeString ? "COPIED" : "COPY"}
                                      </button>

                                      <SyntaxHighlighter
                                        language={match[1] || "text"}
                                        style={prism}
                                        customStyle={{
                                          margin: 0,
                                          background: "rgba(255,255,255,0.06)",
                                          padding: "1rem",
                                          fontSize: "13px",
                                          color: "white",
                                        }}
                                      >
                                        {codeString}
                                      </SyntaxHighlighter>
                                    </div>
                                  );
                                }

                                return (
                                  <code
                                    className="bg-white/10 px-1.5 py-0.5 rounded text-[13px] font-mono font-bold text-white"
                                    {...props}
                                  >
                                    {children}
                                  </code>
                                );
                              }) as any,
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                    ) : (
                      // ✅ AI (left) — plain, forced black via wrapper
                      <div className="max-w-[85%] md:max-w-2xl text-black">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            code: (({ inline, className, children, ...props }: any) => {
                              const match = /language-(\w+)/.exec(className || "");
                              const codeString = String(children).replace(/\n$/, "");

                              if (!inline && match) {
                                return (
                                  <div className="my-4 relative group rounded-lg overflow-hidden border border-gray-100 text-left">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(codeString);
                                        setCopiedCode(codeString);
                                        setTimeout(() => setCopiedCode(null), 2000);
                                      }}
                                      className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-black text-white text-[10px] px-2 py-1 rounded font-bold z-10"
                                    >
                                      {copiedCode === codeString ? "COPIED" : "COPY"}
                                    </button>

                                    <SyntaxHighlighter
                                      language={match[1] || "text"}
                                      style={prism}
                                      customStyle={{
                                        margin: 0,
                                        background: "#f9fafb",
                                        padding: "1.5rem",
                                        fontSize: "13px",
                                      }}
                                    >
                                      {codeString}
                                    </SyntaxHighlighter>
                                  </div>
                                );
                              }

                              return (
                                <code
                                  className="bg-gray-100 px-1.5 py-0.5 rounded text-[13px] font-mono font-bold text-black"
                                  {...props}
                                >
                                  {children}
                                </code>
                              );
                            }) as any,
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="text-black text-[16px] leading-6">
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" />
                    </span>
                  </div>
                </div>
              )}

              <DeployedPreviewCard
                deployedUrl={deployedUrl}
                isLoading={isLoading}
                copiedCode={copiedCode}
                setCopiedCode={setCopiedCode}
              />

              <div ref={messagesEndRef} />
            </div>
          </div>



          {/* Bottom input */}
          <div className="w-full px-4 md:px-8 pb-8 mt-auto">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white border border-black rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                <form onSubmit={handleSubmit} className="p-4">
                  <div className="flex items-center gap-4">
                    <textarea
                      ref={textareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask for an adjustment..."
                      className="w-full bg-transparent text-base resize-none outline-none min-h-[24px] max-h-32 py-2 placeholder:text-gray-400 font-medium"
                      rows={1}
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
                      className="w-10 h-10 shrink-0 bg-black text-white rounded-full flex items-center justify-center hover:scale-105 transition-all disabled:bg-gray-100 disabled:text-gray-300 shadow-sm"
                      aria-label="Send"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
