"use client";

import NewHeader from "@/components/AgentComponents/NewHeader";
import Sidebar from "@/components/AgentComponents/Sidebar";
import GeneratorCenter from "./templates/GameGenerator";
import { useGameLogic } from "./logic/useGameLogic";

export default function Home() {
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

  if (!isMounted) return <div className="min-h-screen bg-white" />;

  const onSubmit = (e: React.FormEvent) => {
    console.log("SUBMIT", { input, isLoading, activeSessionId });
    handleSubmit(e);
  };

  return (
    <div className="min-h-screen bg-white">
      <NewHeader />

      <div className="flex">
        <Sidebar
          createNewSession={createNewSession}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sessions={sessions}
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
    </div>
  );
}
