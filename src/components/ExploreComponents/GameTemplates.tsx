"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import Footer from "@/components/SharedComponents/Footer";
import Header from "@/components/SharedComponents/Header";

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
      .catch((err) => {
        console.error("Error fetching templates:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
  

      <main className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-6 lg:px-10 pt-10 pb-20">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 lg:gap-6">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] lg:aspect-[3/2] bg-neutral-200 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 lg:gap-6">
            {templates.map((game) => (
              <div key={game.id} className="group cursor-pointer">
                <div className="relative aspect-[4/3] lg:aspect-[3/2] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-sm hover:shadow-xl transition-all duration-300">

                  {/* Thumbnail */}
                  <Image
                    src={game.thumbnail_url}
                    alt={game.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="
                      (max-width: 768px) 50vw,
                      (max-width: 1024px) 33vw,
                      (max-width: 1280px) 25vw,
                      (max-width: 1536px) 20vw,
                      16vw
                    "
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex flex-col items-center justify-center gap-4">

                    {/* Title */}
                    <h3 className="text-white text-base font-semibold tracking-wide opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-center px-6">
                      {game.title}
                    </h3>

                    {/* Play Button */}
                    <Link
                      href={game.game_url}
                      target="_blank"
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:scale-110"
                    >
                      <Play size={20} />
                    </Link>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

    
    </div>
  );
}
