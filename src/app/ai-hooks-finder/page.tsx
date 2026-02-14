"use client";

import NewHeader from "@/components/AgentComponents/AgentHeader";

import GeneratorCenter from "./templates/HooksFinder";
import { useHooksLogic } from "./logic/useHooksLogic";
import Sidebar from "@/components/AgentComponents/Sidebar";
import { useState } from "react";

export default function Home() {

      const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  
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
    textareaRef,
    chatTextareaRef,
    messagesEndRef,
  } = useHooksLogic();

  if (!isMounted) return <div className="min-h-screen bg-white" />;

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
          textareaRef={textareaRef}
          chatTextareaRef={chatTextareaRef}
          messagesEndRef={messagesEndRef}
        />
      </div>
    </div>
  );
}
