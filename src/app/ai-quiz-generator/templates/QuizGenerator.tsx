// app/.../templates/GameGenerator.tsx (your existing file, updated to use StartScreen)
"use client";

import * as React from "react";
import { Plus, Loader2, Send } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { prism } from "react-syntax-highlighter/dist/esm/styles/prism";
import { trackEvent } from "@/lib/mixpanel";
import { usePathname } from "next/navigation";

import DeployedPreviewCard from "./PreviewCard";
import StartScreen from "@/components/AgentComponents/StartScreen";
import TypingIndicator from "@/components/AgentComponents/TypingIndicator";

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

export default function GeneratorCenter({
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
  const pathname = usePathname();

  const getPageName = (path: string): string => {
    if (path === "/") return "home";
    return path.replace(/^\//, "").replace(/\//g, "-") || "home";
  };
  const handleTrackedSubmit = (e: React.FormEvent) => {
    if (input.trim()) {
      trackEvent("Prompt Sent", {
        prompt: input.trim(),
        from: getPageName(pathname),
      });
    }
    handleSubmit(e);
  };
  return (
    <main className="flex-1 relative flex flex-col overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      {!hasStarted ? (
        <StartScreen
          input={input}
          setInput={setInput}
          onSubmit={handleTrackedSubmit}
          isLoading={isLoading}
          title="Quiz Maker"
          subtitle="Write your blog, script, story, idea or content of a video. Pikoo’s Quiz Maker will create a simple quiz that will complement your content very well."
          placeholder="What video are you planning?"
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
                              code: (({
                                inline,
                                className,
                                children,
                                ...props
                              }: any) => {
                                const match = /language-(\w+)/.exec(
                                  className || "",
                                );
                                const codeString = String(children).replace(
                                  /\n$/,
                                  "",
                                );

                                if (!inline && match) {
                                  return (
                                    <div className="my-3 relative group rounded-md overflow-hidden border border-white/10 text-left">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          navigator.clipboard.writeText(
                                            codeString,
                                          );
                                          setCopiedCode(codeString);
                                          setTimeout(
                                            () => setCopiedCode(null),
                                            2000,
                                          );
                                        }}
                                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition
                                         bg-white text-black text-[10px] px-2 py-1 rounded font-bold z-10"
                                      >
                                        {copiedCode === codeString
                                          ? "COPIED"
                                          : "COPY"}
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
                      <div className="max-w-[85%] md:max-w-2xl text-black">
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
                                className || "",
                              );
                              const codeString = String(children).replace(
                                /\n$/,
                                "",
                              );

                              if (!inline && match) {
                                return (
                                  <div className="my-4 relative group rounded-lg overflow-hidden border border-gray-100 text-left">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(
                                          codeString,
                                        );
                                        setCopiedCode(codeString);
                                        setTimeout(
                                          () => setCopiedCode(null),
                                          2000,
                                        );
                                      }}
                                      className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-black text-white text-[10px] px-2 py-1 rounded font-bold z-10"
                                    >
                                      {copiedCode === codeString
                                        ? "COPIED"
                                        : "COPY"}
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

              {isLoading && <TypingIndicator />}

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
              <form
                onSubmit={handleTrackedSubmit}
                className="w-full rounded-2xl border border-[#E5E5E5] bg-white"
              >
                <div className="relative px-3 py-2">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask for an adjustment..."
                    rows={1}
                    onInput={(e) => {
                      const el = e.currentTarget;

                      // auto-grow up to 5 lines, then scroll
                      el.style.height = "0px";
                      const linePx = 24;
                      const max = 5 * linePx;
                      el.style.height = Math.min(el.scrollHeight, max) + "px";
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleTrackedSubmit(e);
                      }
                    }}
                    onFocus={() => {
                      trackEvent("Prompt Box Clicked", {
                        from: getPageName(pathname),
                      });
                    }}
                    className={[
                      "w-full bg-transparent outline-none resize-none",
                      "text-base text-black placeholder:text-[#737373]",
                      "leading-6",
                      "min-h-[48px] py-[12px]",
                      "max-h-[120px] overflow-y-auto",
                      "pr-14",
                      "[scrollbar-width:thin]",
                    ].join(" ")}
                  />

                  {/* Send button pinned bottom-right */}
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className={[
                      "absolute right-3 bottom-3",
                      "w-9 h-9 rounded-xl flex items-center justify-center transition",
                      input.trim() && !isLoading
                        ? "bg-[#404040] hover:bg-[#404040]/90"
                        : "bg-[#E5E5E5] hover:bg-[#dcdcdc] cursor-not-allowed",
                    ].join(" ")}
                    aria-label="Send"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                    ) : (
                      <Send
                        className={[
                          "w-5 h-5 transition",
                          input.trim() && !isLoading
                            ? "text-white"
                            : "text-[#A1A1A1]",
                        ].join(" ")}
                      />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
