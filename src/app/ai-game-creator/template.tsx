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
  FileCode, // Added for file icons
  File,     // Added for file icons
  Terminal,
  Download, // Added for flavor
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { prism } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";
import Header from "@/components/Header";
import { useGameLogic } from "./logic/useGameLogic";
import SidebarContent from "./templates/Sidebar";
import { useAuth } from '@/contexts/AuthContext';
import { useFileActions } from "./logic/useFileActions";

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

  const {
    handleHtmlClick,
    handleConfigClick,
    handleShare,
    handleDownloadAll
  } = useFileActions({ deployedUrl });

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

      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed bottom-6 left-6 z-50 md:hidden w-12 h-12 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-white border-r border-gray-100">
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-64 bg-white h-full border-r border-gray-100 shadow-2xl relative">
            <div className="flex items-center justify-between p-4 border-b border-gray-50">
              <div className="flex items-center gap-2 text-xl font-black uppercase tracking-tighter">
                <div className="w-6 h-6 bg-black rounded-sm" />
                <span>Pikoo</span>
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
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>

        <header className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-4 border-b border-gray-100 bg-white/80 backdrop-blur-md z-40">
          <Header />
        </header>

        {!hasStarted ? (
          <div className="flex-1 flex flex-col justify-center items-center px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl text-center space-y-8 pb-24"
            >
              <div className="inline-flex items-center gap-2 bg-gray-100 text-black px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                Engine 2.0
              </div>
              <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] text-black">
                PIKOO<span className="text-gray-200">.</span>
              </h1>
              <p className="text-lg text-gray-400 font-medium">
                Vibe coding for the creativists.
              </p>

              <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 hover:border-black/10 transition-all text-left">
                  <div className="flex items-start gap-3 flex-1">
                    <textarea
                      ref={chatTextareaRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="What are we building today?"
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
                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-50">
                    <div className="flex gap-2">
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Studio Edition</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${input.trim() && !isLoading
                          ? "bg-black text-white shadow-xl hover:scale-105"
                          : "bg-gray-100 text-gray-300"
                          }`}
                      >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto pt-24 pb-40 px-4 md:px-8">
              <div className="max-w-3xl mx-auto space-y-10">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                  >
                    <div
                      className={`max-w-2xl px-6 py-4 rounded-2xl ${msg.role === "user"
                        ? "bg-black text-white shadow-lg"
                        : "bg-white text-black border border-gray-100 shadow-sm"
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
                            const match = /language-(\w+)/.exec(className || "");
                            const codeString = String(children).replace(/\n$/, "");
                            if (!inline && match) {
                              return (
                                <div className="my-4 relative group rounded-lg overflow-hidden border border-gray-100 text-left">
                                  <button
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
                                      background: '#f9fafb',
                                      padding: '1.5rem',
                                      fontSize: '13px'
                                    }}
                                  >
                                    {codeString}
                                  </SyntaxHighlighter>
                                </div>
                              );
                            }
                            return (
                              <code className="bg-gray-100 px-1.5 py-0.5 rounded text-[13px] font-mono font-bold text-black" {...props}>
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
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-100 px-6 py-4 rounded-2xl flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce"></span>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Processing</span>
                    </div>
                  </div>
                )}

                {deployedUrl && !isLoading && (
                  <div className="mt-12 space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-3 h-3 text-black" />
                          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                            Bundle Export
                          </h3>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">

                        {/* Button 1: HTML Icon */}
                        <div onClick={handleHtmlClick} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-black/10 transition-all cursor-pointer group">
                          <div className="p-2 bg-orange-50 rounded-lg"><FileCode className="w-5 h-5 text-orange-600" /></div>
                          <div><p className="text-xs font-bold text-black">index.html</p><p className="text-[10px] text-gray-400 uppercase">Launcher</p></div>
                        </div>

                        {/* Button 2: Config Icon */}
                        {/* <div onClick={handleConfigClick} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-black/10 transition-all cursor-pointer group">
                          <div className="p-2 bg-blue-50 rounded-lg"><File className="w-5 h-5 text-blue-600" /></div>
                          <div><p className="text-xs font-bold text-black">config.json</p><p className="text-[10px] text-gray-400 uppercase">Metadata</p></div>
                        </div> */}

                        {/* Button 3: Download All */}
                        {/* <button onClick={handleDownloadAll} className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-black bg-white hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                          <Download className="w-5 h-5" />
                          <div className="text-left"><p className="text-xs font-black uppercase">Download All</p></div>
                        </button> */}

                     
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-b border-black pb-2 pt-4">
                      <h2 className="text-xs font-black uppercase tracking-[0.2em] text-black">
                        Live Preview
                      </h2>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(deployedUrl);
                            setCopiedCode(deployedUrl);
                            setTimeout(() => setCopiedCode(null), 2000);
                          }}
                          className="text-[10px] font-black uppercase tracking-widest border border-black px-3 py-1 rounded-sm hover:bg-gray-50 transition flex items-center gap-2"
                        >
                          {copiedCode === deployedUrl ? <Check className="w-3 h-3" /> : <Share2 className="w-3 h-3" />}
                          Share Link
                        </button>
                        <button
                          onClick={() => window.open(deployedUrl, "_blank")}
                          className="text-[10px] font-black uppercase tracking-widest bg-black text-white px-3 py-1 rounded-sm hover:bg-gray-800 transition"
                        >
                          Launch Game ↗
                        </button>
                      </div>
                    </div>

                    <div className="hidden md:block border border-black rounded-xl overflow-hidden bg-white shadow-[10px_10px_0px_0px_rgba(0,0,0,0.03)]">
                      <iframe
                        title="Game Preview"
                        src={deployedUrl}
                        className="w-full h-[600px] bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-center gap-3 py-4">
                      <div className="h-px bg-gray-100 flex-1"></div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(deployedUrl);
                          setCopiedCode(deployedUrl);
                          setTimeout(() => setCopiedCode(null), 2000);
                        }}
                        className="text-[10px] font-bold text-gray-400 hover:text-black transition uppercase tracking-widest flex items-center gap-2"
                      >
                        {copiedCode === deployedUrl ? <Check className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                        {deployedUrl}
                      </button>
                      <div className="h-px bg-gray-100 flex-1"></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom Input Field */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-10 md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl md:rounded-2xl md:shadow-[0_20px_50px_rgba(0,0,0,0.1)] md:border md:border-black/5">
              <form onSubmit={handleSubmit} className="p-4">
                <div className="flex items-center gap-4">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask for an adjustment..."
                    className="w-full bg-transparent text-base resize-none outline-none min-h-[24px] max-h-32 py-2"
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
                    className="w-10 h-10 shrink-0 bg-black text-white rounded-full flex items-center justify-center hover:scale-105 transition-all disabled:bg-gray-100 disabled:text-gray-300"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-5 h-5" />}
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