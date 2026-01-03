"use client";

import {
  Plus,
  Send,
  Sparkles,
  Globe,
  MessageSquare,
  Loader2,
  Copy,
  Check,
  X,
  Menu,
  Share2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";
import Header from "@/components/Header";
import { useGameLogic } from "./logic/useGameLogic";
import SidebarContent from "./templates/Sidebar";
import { useAuth } from '@/contexts/AuthContext';

export default function App() {
  const {
    sessions,
    activeSessionId,
    activeSession,
    input,
    setInput,
    isLoading,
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
    deployedUrl,
    createNewSession,
    selectSession,
    handleSubmit,
    filteredSessions,
    searchQuery,
    setSearchQuery,
  } = useGameLogic();

  const { user } = useAuth();

  if (!isMounted) return <div className="flex h-screen bg-white" />;

  const sidebarProps = {
    createNewSession,
    searchQuery,
    setSearchQuery,
    filteredSessions,
    activeSessionId,
    selectSession,
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden">
      <svg width="0" height="0">
        <defs>
          <linearGradient
            id="brandGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2b7fff" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
      </svg>

      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed bottom-6 left-6 z-50 md:hidden w-12 h-12 bg-white border border-slate-200 rounded-full shadow-xl flex items-center justify-center text-slate-600 hover:text-blue-600 transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-slate-50 border-r border-slate-200">
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-64 bg-slate-50 h-full border-r border-slate-200 shadow-xl relative">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <div className="flex items-center gap-2 text-xl font-bold">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="url(#brandGradient)"
                  />
                </svg>
                <span>Pikoo</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-1">
                <X className="w-6 h-6 text-slate-600" />
              </button>
            </div>
            <SidebarContent {...sidebarProps} />
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      <main className="flex-1 relative flex flex-col overflow-hidden">
        {/* ... rest of your main UI (hasStarted ? ... : ...) ... */}
        {/* [Keep your existing <main> content here unchanged] */}
        <div className="absolute inset-0 -z-10 opacity-60">
          <div className="absolute top-0 left-10 w-[50vw] h-[50vh] rounded-full blur-3xl bg-blue-500/10"></div>
          <div className="absolute bottom-0 right-0 w-[60vw] h-[60vh] rounded-full blur-3xl bg-purple-500/10"></div>
        </div>
        <header className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-4 border-b border-slate-200 bg-white/80 backdrop-blur z-40">
          <Header />
        </header>

        {!hasStarted ? (
          <div className="flex-1 flex flex-col justify-center items-center px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl text-center space-y-8 pb-24"
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs">
                  New
                </span>
                Pikoo Game Engine 2.0 is live →
              </div>
              <h1 className="text-6xl md:text-6xl font-extrabold leading-tight">
                Build something{" "}
                <svg
                  viewBox="0 0 24 24"
                  className="inline-block w-14 h-14 mx-2 -mt-2 align-middle"
                >
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="url(#brandGradient)"
                  />
                </svg>{" "}
                Pikoo
              </h1>
              <p className="text-xl text-slate-600">
                Vibe coding gaming platform for everyone.
              </p>
              <form onSubmit={handleSubmit} className="w-full">
                <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200/80 hover:shadow-3xl transition-shadow text-left">
                  <div className="flex items-start gap-3 flex-1">
                    <textarea
                      ref={chatTextareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Alright, game time 🎮 what’s the idea?"
                      className="flex-1 bg-transparent text-lg resize-none outline-none min-h-12 max-h-32 overflow-y-auto placeholder:text-slate-400"
                      rows={1}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmit(e);
                        }
                      }}
                    />
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                    <div className="flex gap-2"></div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium flex items-center gap-2 transition"
                      >
                        <Globe className="w-4 h-4" /> Vibe
                      </button>
                      <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          input.trim() && !isLoading
                            ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                            : "bg-slate-200 text-slate-400"
                        }`}
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto pt-20 pb-40 px-4 md:px-8">
              <div className="max-w-3xl mx-auto space-y-6">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-2xl px-6 py-4 rounded-3xl ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-900 border border-slate-200"
                      }`}
                    >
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
                              className || ""
                            );
                            const codeString = String(children).replace(
                              /\n$/,
                              ""
                            );
                            if (!inline && match) {
                              return (
                                <div className="my-4 relative group rounded-lg overflow-hidden border border-slate-300 text-left">
                                  <button
                                    onClick={() => {
                                      navigator.clipboard.writeText(codeString);
                                      setCopiedCode(codeString);
                                      setTimeout(
                                        () => setCopiedCode(null),
                                        2000
                                      );
                                    }}
                                    className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1.5 z-10 shadow-lg"
                                  >
                                    {copiedCode === codeString ? (
                                      <>
                                        <Check className="w-3.5 h-3.5" />{" "}
                                        Copied!
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3.5 h-3.5" /> Copy
                                      </>
                                    )}
                                  </button>
                                  <SyntaxHighlighter
                                    language={match[1] || "text"}
                                    style={tomorrow}
                                    customStyle={{
                                      margin: 0,
                                      borderRadius: "8px",
                                      fontSize: "13px",
                                      padding: "12px",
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
                                className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-medium text-red-600"
                                {...props}
                              >
                                {children}
                              </code>
                            );
                          }) as Components["code"],
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start my-8">
                    <div className="bg-white border border-slate-200 px-6 py-4 rounded-3xl flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                      <span className="text-slate-600">Generating...</span>
                    </div>
                  </div>
                )}
                {generatedHtml && !isLoading && activeSession?.editMode && (
                  <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg max-w-fit mx-auto mb-4">
                    <Sparkles className="w-4 h-4" /> Edit Mode Active — Tell me
                    what to change!
                  </div>
                )}
                {generatedHtml && !isLoading && (
                  <div className="mt-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold text-slate-900">
                        Live Game Preview
                      </h2>
                      <button
                        onClick={() => {
                          const blob = new Blob([generatedHtml], {
                            type: "text/html",
                          });
                          const url = URL.createObjectURL(blob);
                          window.open(url, "_blank");
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                      >
                        Open Game
                      </button>
                    </div>
                    {/* Hidden on mobile, visible on desktop */}
                    <div className="hidden md:block border border-slate-300 rounded-xl overflow-hidden bg-white shadow-md">
                      <iframe
                        title="Generated Game Preview"
                        srcDoc={generatedHtml}
                        sandbox="allow-scripts allow-same-origin"
                        className="w-full h-[600px] bg-white"
                      />
                    </div>
                    {deployedUrl && (
                      <div className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg max-w-fit mx-auto">
                        <Globe className="w-4 h-4" /> Live at: {deployedUrl}
                        <button
                          onClick={async () => {
                            if (navigator.share) {
                              try {
                                await navigator.share({ url: deployedUrl });
                                // Success: Show brief feedback using your existing state
                                setCopiedCode(deployedUrl); // Repurposed as "shared" indicator
                                setTimeout(() => setCopiedCode(null), 2000);
                              } catch (err) {
                                // User cancelled or error: Silently fallback to copy
                                navigator.clipboard.writeText(deployedUrl);
                                setCopiedCode(deployedUrl);
                                setTimeout(() => setCopiedCode(null), 2000);
                              }
                            } else {
                              // Fallback for unsupported browsers: Just copy
                              navigator.clipboard.writeText(deployedUrl);
                              setCopiedCode(deployedUrl);
                              setTimeout(() => setCopiedCode(null), 2000);
                            }
                          }}
                          className="ml-2 p-1 rounded hover:bg-blue-100 transition-colors"
                          title="Share this game"
                        >
                          {copiedCode === deployedUrl ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Share2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur border-t border-slate-200 z-10 md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl md:px-8 md:rounded-3xl md:shadow-2xl md:border md:border-slate-200/80">
              <form onSubmit={handleSubmit} className="p-4 md:p-6">
                <div className="flex items-end gap-3">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe the game you want to build..."
                    className="w-full bg-transparent text-lg resize-none outline-none min-h-16 max-h-64"
                    rows={3}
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
                    className={`mb-1 w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      input.trim() && !isLoading
                        ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <Send className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
