"use client";

import GameTemplatesPage from "@/components/ExploreComponents/GameTemplates";
import Footer from "@/components/SharedComponents/Footer";
import Header from "@/components/SharedComponents/Header";




export default function ExplorePage() {


  return (
    <>
      <div className="bg-neutral-50 min-h-screen flex flex-col text-neutral-900 font-sans">
        <Header />

        <main className="flex-1">
          <GameTemplatesPage />
        </main>

        <Footer />
      </div>
      );

    </>

  );
}
