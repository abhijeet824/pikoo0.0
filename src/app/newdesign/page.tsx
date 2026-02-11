import GameGenerator from "@/components/GameGenerator";
import NewHeader from "@/components/AgentComponents/NewHeader";
import NewSideBar from "@/components/NewSideBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <NewHeader />

      {/* Body: sidebar + content */}
      <div className="flex">
        <NewSideBar />

        <main className="flex-1">
          <GameGenerator />
        </main>
      </div>
    </div>
  );
}
