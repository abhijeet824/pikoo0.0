

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Plus, Gamepad2, Sparkles, ArrowRight, 
  Zap, Shield, Share2, Play, Trophy, Terminal, Cpu
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface GameTemplate {
  id: string;
  title: string;
  thumbnail_url: string;
  game_url: string;
  description: string;
  game_name: string;
}

const faqs = [
  { id: "01", question: "How does Pikoo create a game from text?", answer: "Pikoo uses a sophisticated AI game generator from a text model. When you describe your game, the AI processes the language, determines the genre, characters, and rules, and then instantly generates the game code and assets." },
  { id: "02", question: "Do I need any coding or game experience?", answer: "Absolutely not! Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea. You can then edit and personalize the game with simple drag-and-drop tools." },
  { id: "03", question: "Is this truly a free tool?", answer: "Yes! You can absolutely make your own game for free. We offer a powerful AI game generator for free so you can create and share games without cost." },
  { id: "04", question: "Can I edit the game that Pikoo creates?", answer: "Yes. While the initial creation is done via our text to game tool, you have complete control to modify environments, characters, and game logic after generation." },
  { id: "05", question: "What kind of games can I make?", answer: "Our AI game generator from a text is a free tool that is also versatile. You can create adventure games, simple racers, platformers, and more." },
];

export default function Home() {
  const [openId, setOpenId] = useState<string | null>("01");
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
    <div className="bg-white text-black selection:bg-black selection:text-white font-sans antialiased">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-black text-[10px] font-black uppercase tracking-[0.2em]">
                <Cpu size={14} className="animate-pulse" /> AI Game Engine Live
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter uppercase">
                Create Games <br />
                Faster Than <br />
                You Can Play.
              </h1>
              <p className="text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
                Turn your wild ideas into a playable AI generated game instantly. 
                <span className="text-black font-bold underline decoration-2 underline-offset-4"> Make Your Own Game for Free</span> with Pikoo.
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <Link href="/ai-game-creator" className="bg-black text-white px-10 py-5 rounded-2xl font-bold uppercase text-xs tracking-widest hover:scale-105 hover:bg-gray-900 transition-all shadow-xl shadow-gray-200">
                  Start Building
                </Link>
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-2">
                     {[1,2,3].map(i => (
                       <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100" />
                     ))}
                   </div>
                   <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">20k+ Users</span>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gray-100/50 rounded-[3rem] blur-2xl group-hover:bg-gray-200/50 transition-colors" />
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
                {templates[0] ? (
                  <Link href={templates[0].game_url} target="_blank">
                    <Image src={templates[0].thumbnail_url} fill alt="" className="object-cover" />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <div className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] flex items-center gap-2 shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                        <Play size={14} fill="black" /> Play Featured
                      </div>
                    </div>
                  </Link>
                ) : <div className="w-full h-full bg-gray-50 animate-pulse" />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CLICKABLE COLOR DECK --- */}
      <div className="py-12 border-y border-gray-100 bg-gray-50/30 overflow-hidden">
        <div className="flex gap-8 animate-infinite-scroll hover:pause">
          {[...templates, ...templates].map((t, i) => (
            <Link 
              key={`${t?.id}-${i}`} 
              href={t?.game_url || "#"} 
              target="_blank"
              className="group relative flex-shrink-0 w-80 aspect-[16/10] rounded-3xl overflow-hidden border-2 border-white shadow-md hover:shadow-xl transition-all"
            >
              <Image src={t?.thumbnail_url || ""} fill alt="" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center text-white p-6">
                 <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-2 shadow-lg">
                    <Play size={20} fill="black" className="ml-1 text-black" />
                 </div>
                 <span className="text-[10px] font-black uppercase tracking-widest">Play Engine</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* --- WHAT YOU CAN MAKE --- */}
      <section className="py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="flex justify-between items-end mb-16">
             <h2 className="text-4xl font-black uppercase tracking-tight">The Pikoo Arcade</h2>
             <Link href="/game-templates" className="text-xs font-bold uppercase border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">Explore All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {templates.slice(1, 7).map((game) => (
              <div key={game.id} className="group">
                <Link href={game.game_url} target="_blank" className="relative block aspect-[3/2] rounded-[2.5rem] overflow-hidden bg-gray-50 mb-6 border border-gray-100 shadow-sm transition-transform duration-500 group-hover:-translate-y-2">
                  <Image src={game.thumbnail_url} fill alt="" className="object-cover transition-all duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                     <div className="bg-white text-black px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-xl">
                        <Play size={12} fill="black" /> Play Now
                     </div>
                  </div>
                </Link>
                <div className="px-2">
                  <h3 className="text-lg font-black uppercase tracking-tight group-hover:text-gray-500 transition-colors">{game.title}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{game.game_name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PRETTY FAQ SECTION --- */}
      <section id="faqs" className="py-32 lg:py-56 bg-gray-50/50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Clickable Visual Column */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="sticky top-40 bg-white border border-gray-100 p-4 rounded-[3.5rem] shadow-2xl group overflow-hidden">
                {templates[4] ? (
                  <Link href={templates[4].game_url} target="_blank" className="relative block aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                    <Image src={templates[4].thumbnail_url} fill alt="Play Engine" className="object-cover transition-all duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                       <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-2xl">
                          <Play size={24} fill="black" className="ml-1" />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 pointer-events-none" />
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-4">
                          <Sparkles size={14} className="text-white" />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Community Favorite</span>
                        </div>
                        <h4 className="text-white text-3xl font-black uppercase leading-tight tracking-tighter">Click to Play <br /> This Engine.</h4>
                    </div>
                  </Link>
                ) : <div className="aspect-[4/5] bg-gray-200 animate-pulse rounded-[2.5rem]" />}
              </div>
            </div>

            {/* Questions Column */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Knowledge Base</span>
                <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter">Got Questions? <br /> We have answers.</h2>
              </div>

              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className={`group border rounded-[2rem] transition-all duration-500 overflow-hidden ${openId === faq.id ? 'bg-white border-black shadow-xl scale-[1.01]' : 'bg-transparent border-gray-200 hover:border-gray-400'}`}
                  >
                    <button
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full p-8 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-6">
                        <span className={`text-[10px] font-black transition-colors ${openId === faq.id ? 'text-black' : 'text-gray-300'}`}>{faq.id}</span>
                        <h3 className="text-lg font-black uppercase tracking-tight leading-tight">{faq.question}</h3>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openId === faq.id ? 'bg-black text-white rotate-45' : 'bg-gray-100 text-black group-hover:bg-black group-hover:text-white'}`}>
                        <Plus className="w-5 h-5" />
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-700 ease-in-out ${openId === faq.id ? "max-h-60 opacity-100 pb-10 px-8 ml-10" : "max-h-0 opacity-0"}`}>
                      <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-xl border-l-2 border-black/5 pl-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          display: flex;
          width: max-content;
          animation: infinite-scroll 50s linear infinite;
        }
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}