




"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight, Zap, Command, Box, Cpu, Share2, Activity, Globe } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const faqs = [
  { id: "01", question: "How does Pikoo create a game from text?", answer: "Pikoo uses a sophisticated AI game generator from a text model. When you describe your game, the AI processes the language, determines the genre, characters, and rules, and then instantly generates the game code and assets." },
  { id: "02", question: "Do I need any coding or game experience?", answer: "Absolutely not! Pikoo is designed to be a no-code tool. You only need to type your idea. You can then edit and personalize the game with simple drag-and-drop tools." },
  { id: "03", question: "Is this truly a free tool?", answer: "Yes! You can absolutely make your own game for free. We offer a powerful AI game generator for free so you can create and share games without cost." },
  { id: "04", question: "Can I edit the game that Pikoo creates?", answer: "Yes. While the initial creation is done via our text to game tool, you have complete control to modify environments, characters, and game logic after generation." },
  { id: "05", question: "What kind of games can I make?", answer: "Our AI game generator is versatile. You can create adventure games, simple racers, platformers, and more. The possibilities are limited only by your imagination!" },
];

export default function Home() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <div className="bg-white text-black selection:bg-black selection:text-white font-sans antialiased">
      <Header />

      {/* --- HERO: HIGH DENSITY BRUTALISM --- */}
      <section className="relative pt-32 border-b-2 border-black overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,black_20px,black_21px)]" />
        
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 relative">
          <div className="flex flex-col lg:flex-row border-x-2 border-black">
            
            <div className="flex-1 p-12 lg:p-20 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
              <div className="inline-block px-3 py-1 border-2 border-black text-[10px] font-black uppercase tracking-widest mb-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                AI Engine v2.0
              </div>
              <h1 className="text-6xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tighter mb-10">
                Text In.<br />
                Game Out.<br />
                <span className="italic outline-text" style={{ WebkitTextStroke: '1px black', color: 'transparent' }}>Instant.</span>
              </h1>
              <p className="text-lg font-bold max-w-md leading-tight mb-12">
                Turn your wild ideas into a playable AI generated game instantly. Make Your Own Game for Free with Pikoo.
              </p>
              <Link href="/ai-game-creator" className="inline-flex items-center gap-4 bg-black text-white px-10 py-5 font-black uppercase text-sm hover:translate-x-2 hover:-translate-y-2 transition-transform shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                Start Creating <ArrowRight size={20} />
              </Link>
            </div>

            <div className="w-full lg:w-[400px] flex flex-col divide-y-2 divide-black bg-black text-white">
              <div className="p-10 flex-1 flex flex-col justify-center">
                <Activity className="mb-6 animate-pulse" />
                <h3 className="text-2xl font-black uppercase mb-2 italic">20K+ Creators</h3>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Building the future of entertainment.</p>
              </div>
              <div className="p-10 flex-1 bg-white text-black group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <div className="relative z-10 group-hover:text-white transition-colors">
                  <h3 className="text-xl font-black uppercase mb-4 tracking-tighter">Fast Game Creation</h3>
                  <p className="text-sm font-bold leading-snug">Leveraging cutting-edge gaming AI technology available for everyone.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FEATURE GRID: ARCHITECTURAL COMPLEXITY --- */}
      <section className="py-24 max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Command />, title: "Describe", text: "Type any idea you can imagine. Our text-to-game AI engine interprets your prompt instantly." },
            { icon: <Box />, title: "Avatars", text: "Upload photos, and our cutting-edge game AI converts them into heroic avatars." },
            { icon: <Cpu />, title: "No-Code", text: "The resulting game is fully customizable. Tweak levels and add power-ups without code." },
            { icon: <Share2 />, title: "Squad", text: "Send your game to your group chat. Challenge your squad and see who scores highest." }
          ].map((item, i) => (
            <div key={i} className="border-2 border-black p-8 flex flex-col h-[300px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className="w-12 h-12 border-2 border-black flex items-center justify-center mb-auto group-hover:bg-black transition-colors">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-black uppercase tracking-tighter mb-2">{item.title}</h3>
                <p className="text-xs font-bold leading-relaxed text-gray-500">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- THEMES: THE "PRETTY" DARK SECTION --- */}
      <section className="bg-black text-white py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10 leading-none">
                Unlimited <br /><span className="text-gray-600">Possibilities</span>
              </h2>
              <div className="grid grid-cols-2 gap-px bg-gray-800 border border-gray-800">
                {["Platformers", "Arcade", "RPG", "Multiplayer"].map((type) => (
                  <div key={type} className="bg-black p-10 hover:bg-white hover:text-black transition-all group flex flex-col gap-4">
                    <Zap size={24} className="text-gray-600 group-hover:text-black" />
                    <span className="text-xl font-black uppercase">{type}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/3 aspect-[3/4] border-2 border-white p-4 relative">
               <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.1)_2px,rgba(255,255,255,0.1)_4px)]" />
               <div className="h-full w-full border border-white/20 flex flex-col items-center justify-center text-center p-8">
                  <Globe size={48} className="mb-6 opacity-20" />
                  <p className="text-[10px] uppercase tracking-[0.5em] font-black italic">Engine Visualization Active</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ: ACCORDION WITH CHARACTER --- */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-6 mb-16">
            <div className="h-[2px] flex-1 bg-black" />
            <h2 className="text-4xl font-black uppercase tracking-tighter">F.A.Q</h2>
            <div className="h-[2px] flex-1 bg-black" />
          </div>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.id} className="border-2 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full p-8 flex items-center justify-between text-left bg-white"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-black italic text-gray-300">{faq.id}</span>
                    <span className="text-lg font-black uppercase tracking-tighter">{faq.question}</span>
                  </div>
                  <Plus className={`transition-transform duration-500 ${openId === faq.id ? "rotate-45" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-500 bg-white ${openId === faq.id ? "max-h-96 border-t-2 border-black" : "max-h-0"}`}>
                  <p className="p-8 text-sm font-bold leading-relaxed text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="pb-24 px-6">
        <div className="max-w-[1440px] mx-auto bg-black text-white p-20 flex flex-col items-center text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-[2s]">
             <div className="grid grid-cols-12 h-full w-full">
                {[...Array(48)].map((_, i) => <div key={i} className="border border-white/20 h-20" />)}
             </div>
          </div>
          <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10 z-10">Make Your Own Game</h2>
          <Link href="/ai-game-creator" className="z-10 bg-white text-black px-16 py-6 font-black uppercase text-sm hover:scale-105 transition-transform active:scale-95">
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}