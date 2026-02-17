"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import Footer from "@/components/AgentComponents/Footer";
import Header from "@/components/AgentComponents/Header";

interface GameTemplate {
  id: string;
  title: string;
  thumbnail_url: string;
  game_url: string;
  description: string;
  game_name: string;
}

export default function GameTemplatesPage() {
  const [templates, setTemplates] = useState<GameTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://backend.pikoo.ai/default-game-detailed-prompts/")
      .then((res) => res.json())
      .then((data) => {
        setTemplates(data.results);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching templates:", err));
  }, []);

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
      <Header />

      <main className="max-w-[1300px] mx-auto px-4 sm:px-6 pt-6 pb-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="aspect-[3/2] bg-neutral-200 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {templates.map((game) => (
              <div key={game.id} className="group cursor-pointer">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-neutral-200">
                  {/* Thumbnail */}
                  <Image
                    src={game.thumbnail_url}
                    alt={game.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex flex-col items-center justify-center gap-3">

                    {/* Game Title (only on hover) */}
                    <h3 className="text-white text-sm font-semibold tracking-wide opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 text-center px-4">
                      {game.title}
                    </h3>

                    {/* Play Button */}
                    <Link
                      href={game.game_url}
                      target="_blank"
                      className="opacity-0 group-hover:opacity-100 transition duration-300 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md hover:scale-110"
                    >
                      <Play size={18} />
                    </Link>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
