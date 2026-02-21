"use client";

import * as React from "react";
import { Loader2, Send } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { prism } from "react-syntax-highlighter/dist/esm/styles/prism";
import StartScreen from "@/components/AgentComponents/StartScreen";
import TypingIndicator from "@/components/AgentComponents/TypingIndicator";
import { trackEvent } from "@/lib/mixpanel";
import { usePathname } from "next/navigation";

type Message = {
  role: "user" | "ai";
  content: string;
};

type Props = {
  input: string;
  setInput: (v: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  hasStarted: boolean;
  messages: Message[];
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
  textareaRef,
  chatTextareaRef,
  messagesEndRef,
}: Props) {
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);
  const pathname = usePathname();

  const handleTrackedSubmit = (e: React.FormEvent) => {
    if (input.trim()) {
      trackEvent("Prompt Sent", {
        prompt: input.trim(),
        from: getPageName(pathname),
      });
    }
    handleSubmit(e);
  };

  const getPageName = (path: string): string => {
    if (path === "/") return "home";
    return path.replace(/^\//, "").replace(/\//g, "-") || "home";
  };
  // ✅ Reusable Markdown Components
  const markdownComponents = (isUser: boolean) => ({
    ol: ({ children }: any) => (
      <ol
        className={`list-decimal ml-6 space-y-3 ${
          isUser ? "text-white" : "text-black"
        }`}
      >
        {children}
      </ol>
    ),
    ul: ({ children }: any) => (
      <ul
        className={`list-disc ml-6 space-y-2 ${
          isUser ? "text-white" : "text-black"
        }`}
      >
        {children}
      </ul>
    ),
    li: ({ children }: any) => <li className="pl-1 leading-7">{children}</li>,
    p: ({ children }: any) => <p className="mb-3 leading-7">{children}</p>,

    // ✅ Styled hyperlinks
    a: ({ href, children }: any) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`underline font-medium transition ${
          isUser
            ? "text-blue-300 hover:text-blue-200"
            : "text-blue-600 hover:text-blue-800"
        }`}
      >
        {children}
      </a>
    ),

    code: ({ inline, className, children, ...props }: any) => {
      const match = /language-(\w+)/.exec(className || "");
      const codeString = String(children).replace(/\n$/, "");

      if (!inline && match) {
        return (
          <div
            className={`my-4 relative group rounded-lg overflow-hidden border ${
              isUser ? "border-white/10" : "border-gray-100"
            } text-left`}
          >
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(codeString);
                setCopiedCode(codeString);
                setTimeout(() => setCopiedCode(null), 2000);
              }}
              className={`absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition text-[10px] px-2 py-1 rounded font-bold z-10 ${
                isUser ? "bg-white text-black" : "bg-black text-white"
              }`}
            >
              {copiedCode === codeString ? "COPIED" : "COPY"}
            </button>

            <SyntaxHighlighter
              language={match[1] || "text"}
              style={prism}
              customStyle={{
                margin: 0,
                background: isUser ? "rgba(255,255,255,0.06)" : "#f9fafb",
                padding: "1.5rem",
                fontSize: "13px",
                color: isUser ? "white" : "black",
              }}
            >
              {codeString}
            </SyntaxHighlighter>
          </div>
        );
      }

      return (
        <code
          className={`px-1.5 py-0.5 rounded text-[13px] font-mono font-bold ${
            isUser ? "bg-white/10 text-white" : "bg-gray-100 text-black"
          }`}
          {...props}
        >
          {children}
        </code>
      );
    },
  });

  return (
    <main className="flex-1 relative flex flex-col overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      {!hasStarted ? (
        <StartScreen
          input={input}
          setInput={setInput}
          onSubmit={handleTrackedSubmit}
          isLoading={isLoading}
          title="Hooks Finder"
          subtitle="Write your script or idea of an Instagram Reel, TikTok, or a YouTube Short. Pikoo’s Hooks Finder will find 5 great hooks that you can use and with examples of videos that got millions of views using those hooks."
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
                    className={`flex ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {isUser ? (
                      <div className="w-fit max-w-[85%] sm:max-w-[764px] bg-black text-white rounded-[6px] overflow-hidden p-[10px]">
                        <div className="flex items-start gap-[10px] text-white">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={markdownComponents(true)}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                    ) : (
                      <div className="max-w-[85%] md:max-w-2xl text-black">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={markdownComponents(false)}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && <TypingIndicator />}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Bottom Input */}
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
                      el.style.height = "0px";
                      const max = 120;
                      el.style.height = Math.min(el.scrollHeight, max) + "px";
                    }}
                    onFocus={() => {
                      trackEvent("Prompt Box Clicked", {
                        from: getPageName(pathname),
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleTrackedSubmit(e);
                      }
                    }}
                    className="w-full bg-transparent outline-none resize-none text-base text-black placeholder:text-[#737373] leading-6 min-h-[48px] py-[12px] max-h-[120px] overflow-y-auto pr-14"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className={`absolute right-3 bottom-3 w-9 h-9 rounded-xl flex items-center justify-center transition ${
                      input.trim() && !isLoading
                        ? "bg-[#404040] hover:bg-[#404040]/90"
                        : "bg-[#E5E5E5] cursor-not-allowed"
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                    ) : (
                      <Send
                        className={`w-5 h-5 ${
                          input.trim() && !isLoading
                            ? "text-white"
                            : "text-[#A1A1A1]"
                        }`}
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
