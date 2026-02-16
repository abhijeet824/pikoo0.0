// app/ai-explainer-maker/page.tsx
"use client";

import NewHeader from "@/components/AgentComponents/AgentHeader";
import Sidebar from "@/components/AgentComponents/Sidebar";
import GeneratorCenter from "./templates/ExplainerMaker";
import { useGameLogic } from "./logic/useExplainerLogic";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import AuthModal from "@/components/AuthModal";

export default function Home() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);


  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        setShowAuthModal(true);
      } else {
        setShowAuthModal(false); // ✅ Close modal when authenticated
      }
    }
  }, [authLoading, isAuthenticated]); // ✅ Watch both loading and auth state

  const {
    // sidebar
    sessions,
    filteredSessions,
    searchQuery,
    setSearchQuery,
    createNewSession,
    selectSession,
    activeSessionId,

    // generator ui
    input,
    setInput,
    handleSubmit,
    isLoading,
    isMounted,

    // chat UI
    hasStarted,
    messages,
    deployedUrl,
    copiedCode,
    setCopiedCode,
    textareaRef,
    chatTextareaRef,
    messagesEndRef,
  } = useGameLogic();

  // Show loading while checking auth or mounting
  if (!isMounted || authLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    console.log("SUBMIT", { input, isLoading, activeSessionId });
    handleSubmit(e);
  };

  return (
    <div className="min-h-screen bg-white">
      <NewHeader setMobileSidebarOpen={setMobileSidebarOpen} />

      <div className="flex">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          setMobileOpen={setMobileSidebarOpen}
          createNewSession={createNewSession}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredSessions={filteredSessions}
          activeSessionId={activeSessionId}
          selectSession={selectSession}
        />

        <GeneratorCenter
          input={input}
          setInput={setInput}
          handleSubmit={onSubmit}
          isLoading={isLoading}
          hasStarted={hasStarted}
          messages={messages}
          deployedUrl={deployedUrl}
          copiedCode={copiedCode}
          setCopiedCode={setCopiedCode}
          textareaRef={textareaRef}
          chatTextareaRef={chatTextareaRef}
          messagesEndRef={messagesEndRef}
        />
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => {
          // Only allow closing if authenticated
          if (isAuthenticated) {
            setShowAuthModal(false);
          }
        }} 
      />
    </div>
  );
}