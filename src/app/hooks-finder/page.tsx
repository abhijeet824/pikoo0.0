"use client";

import { Menu, X, Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import Header from "@/components/Header";
import SidebarContent from "./templates/Sidebar";
import { useHooksLogic } from "./logic/useHooksLogic";   // ← updated import

export default function HooksApp() {
  const {
    sessions,
    activeSessionId,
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
  } = useHooksLogic();

  if (!isMounted) return <div className="flex h-screen bg-white" />;

  const sidebarProps = {
    createNewSession,
    activeSessionId,
    selectSession,
    sessions, // pass sessions if SidebarContent needs to list them
  };

  return (
    <div className="flex h-screen bg-white text-black overflow-hidden selection:bg-black selection:text-white">
      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 5px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>

      {/* Mobile menu toggle */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed bottom-6 left-6 z-50 md:hidden w-12 h-12 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-white border-r border-gray-100 shrink-0">
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-64 bg-white h-full border-r border-gray-100 shadow-2xl relative">
            <div className="flex items-center justify-between p-4 border-b border-gray-50">
              <div className="flex items-center gap-2 text-xl font-black uppercase tracking-tighter">
                <div className="w-6 h-6 bg-black rounded-sm" />
                <span>Pikoo Hooks</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-1">
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <SidebarContent {...sidebarProps} />
          </div>

          <div
            className="flex-1 bg-black/20 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      <main className="flex-1 relative flex flex-col overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

        <header className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-4 border-b border-gray-100 bg-white/80 backdrop-blur-md z-40">
          <Header />
        </header>

        {/* Welcome / start screen */}
        {!hasStarted ? (
          <div className="flex-1 flex flex-col justify-center items-center px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl text-center space-y-8 pb-24"
            >
              <div className="inline-flex items-center gap-2 bg-gray-100 text-black px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                Hooks Finder
              </div>

              <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] text-black">
                PIKOO<span className="text-gray-200">.</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">
                Turn your video idea into scroll-stopping hooks — fast.
              </p>

              <p className="text-lg text-gray-400 mt-4">
                Describe your TikTok idea, niche, vibe or paste a draft script.
              </p>

              <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mt-10">
                <div className="bg-white rounded-2xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 hover:border-black/10 transition-all text-left">
                  <div className="flex items-start gap-3 flex-1">
                    <textarea
                      ref={chatTextareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="e.g. motivational gym video, GRWM student morning routine, funny skit about adulting..."
                      className="flex-1 bg-transparent text-xl resize-none outline-none min-h-12 max-h-32 overflow-y-auto placeholder:text-gray-300 font-medium"
                      rows={1}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmit(e);
                        }
                      }}
                    />
                  </div>

                  <div className="flex justify-end items-center mt-6 pt-4 border-t border-gray-50">
                    <button
                      type="submit"
                      disabled={!input.trim() || isLoading}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        input.trim() && !isLoading
                          ? "bg-black text-white shadow-xl hover:scale-105"
                          : "bg-gray-100 text-gray-300"
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        ) : (
          <>
            {/* Chat messages */}
            <div className="flex-1 overflow-y-auto pt-24 pb-24 px-4 md:px-8 scroll-smooth">
              <div className="max-w-3xl mx-auto space-y-10">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] md:max-w-2xl px-6 py-4 rounded-2xl prose prose-neutral max-w-none ${
                        msg.role === "user"
                          ? "bg-black text-white prose-invert"
                          : "bg-white text-black border border-gray-100 shadow-sm"
                      }`}
                    >
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-100 px-6 py-4 rounded-2xl flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Finding best hooks...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom input bar */}
            <div className="w-full px-4 md:px-8 pb-8 mt-auto">
              <div className="max-w-3xl mx-auto">
                <div className="bg-white border border-black/10 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all">
                  <form onSubmit={handleSubmit} className="p-4">
                    <div className="flex items-center gap-4">
                      <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={
                          messages.some(m => m.role === "ai" && m.content.includes("Here are"))
                            ? "Want different style? Ask for more..."
                            : "Tell me more about your video..."
                        }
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
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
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
    </div>
  );
}