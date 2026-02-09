"use client";

import NewHeader from "@/components/NewHeader";
import Sidebar from "./templates/Sidebar";
import GameGeneratorCenter from "./templates/GameGenerator";
import { useGameLogic } from "./logic/useGameLogic";

export default function Home() {
  const {
    input,
    setInput,
    handleSubmit,
    isLoading,
    isMounted,
    activeSessionId,
  } = useGameLogic();

  // ✅ important: don’t render submit UI until session is loaded
  if (!isMounted) return <div className="min-h-screen bg-white" />;

  // ✅ wrapper: prints why submit might be blocked
  const onSubmit = (e: React.FormEvent) => {
    console.log("SUBMIT", { input, isLoading, activeSessionId });
    handleSubmit(e);
  };

  return (
    <div className="min-h-screen bg-white">
      <NewHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1">
          <GameGeneratorCenter
            input={input}
            setInput={setInput}
            handleSubmit={onSubmit}
            isLoading={isLoading}
          />
        </main>
      </div>
    </div>
  );
}
