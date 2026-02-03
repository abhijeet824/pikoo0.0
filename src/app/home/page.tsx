"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Plus, Gamepad2, Sparkles, ArrowRight, Zap, Shield, Share2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- FAQ DATA ---
const faqs = [
  {
    id: "01",
    question: "How does Pikoo create a game from text?",
    answer:
      "Pikoo uses a sophisticated AI game generator from a text model. When you describe your game, the AI processes the language, determines the genre, characters, and rules, and then instantly generates the game code and assets.",
  },
  {
    id: "02",
    question: "Do I need any coding or game experience?",
    answer:
      "Absolutely not! Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea. You can then edit and personalize the game with simple drag-and-drop tools.",
  },
  {
    id: "03",
    question: "Is this truly a free tool?",
    answer:
      "Yes! You can absolutely make your own game for free. We offer a powerful AI game generator for free so you can create and share games without cost.",
  },
  {
    id: "04",
    question: "Can I edit the game that Pikoo creates?",
    answer:
      "Yes. While the initial creation is done via our text to game tool, you have complete control to modify environments, characters, and game logic after generation. This ensures the AI generated game is precisely what you envisioned.",
  },
  {
    id: "05",
    question: "What kind of games can I make?",
    answer:
      "Our AI game generator from a text is a free tool that is also versatile. You can create adventure games, simple racers, platformers, and more. The possibilities are limited only by your imagination!",
  },
];

export default function Home() {
  const [openId, setOpenId] = useState<string | null>("01");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white text-black selection:bg-black selection:text-white font-sans antialiased">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen bg-white overflow-hidden flex flex-col justify-center">
        {/* Central Background Image - Forced Grayscale */}
        <div className="hidden lg:flex absolute inset-0 items-start justify-center pointer-events-none pt-32 opacity-20 grayscale transition-all duration-1000 hover:opacity-40">
          <Image
            src="/hero-image-tall.png"
            alt="Pikoo AI Decor"
            width={764}
            height={1028}
            className="w-[764px] h-auto"
            priority
          />
        </div>

        {/* Hero Content Grid */}
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 pt-32 pb-20 z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
            
            {/* Left: Huge Headline */}
            <div className="lg:col-span-8">
              <div className="space-y-2">
                <h1 className="text-black text-6xl sm:text-7xl lg:text-[110px] font-black leading-[0.85] tracking-tighter uppercase">
                  Your Ultimate
                  <br />
                  AI Game
                  <br />
                  Generator
                  <br />
                  From Text
                </h1>
              </div>

              <div className="mt-12 max-w-md">
                <p className="text-lg sm:text-xl text-black font-bold leading-relaxed border-l-4 border-black pl-6">
                  Turn your wild ideas into a playable AI generated game
                  instantly. Make Your Own Game for Free with Pikoo.
                </p>
                
                <div className="mt-10 flex gap-4">
                  <Link href="/ai-game-creator" className="bg-black text-white px-10 py-5 rounded-full font-black uppercase text-xs tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-3">
                    Start Creating Now <ArrowRight size={16} />
                  </Link>
                </div>
                
              </div>
            </div>

            {/* Right: Stats & Cards */}
            <div className="lg:col-span-4 flex flex-col space-y-12">
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-black tracking-tighter italic">20K+</span>
                  <span className="text-xs font-black uppercase tracking-widest text-gray-400">Creators</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest leading-loose text-gray-500">
                  Building the future of interactive <br /> entertainment with Pikoo Studio.
                </p>
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 bg-black rounded-[2rem] opacity-0 group-hover:opacity-5 transition duration-500"></div>
                <Image
                  src="/heroimg1.png"
                  width={400}
                  height={300}
                  alt="Interface Preview"
                  className="relative w-full h-auto rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl"
                />
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  Fast Game Creation
                </h2>
                <p className="text-sm text-gray-500 font-medium leading-relaxed text-justify">
                  The fastest way to turn a simple concept into a finished game. 
                  Leveraging cutting-edge gaming AI technology available for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="what-pikoo-can-do" className="py-32 lg:py-56 bg-white border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          
          <div className="mb-32">
            <h2 className="text-4xl lg:text-8xl font-black uppercase tracking-tighter text-black mb-10 leading-none">
              THE POWER OF <br /> TEXT TO GAME
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-sm max-w-2xl">
              Harnessing our cutting-edge AI engine to bring your vision to life in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-start">
            
            {/* Column 1 */}
            <div className="space-y-24">
              <div className="group">
                <div className="mb-8 overflow-hidden rounded-3xl bg-gray-50 p-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src="/feature1.png" width={230} height={268} alt="Describe" className="w-40 h-auto mx-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Describe Your Game</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Type any idea you can imagine. Our text to game AI engine immediately interprets your prompt and builds a complete, playable AI text game. 
                </p>
              </div>

              <div className="group">
                <div className="mb-8 overflow-hidden rounded-3xl bg-gray-50 p-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src="/feature3.png" width={230} height={268} alt="Friends" className="w-40 h-auto mx-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Add Friends</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Create a truly personalized experience. Upload photos, and our cutting-edge game AI converts them into heroic avatars.
                </p>
              </div>
            </div>

            {/* Column 2: Center Image */}
            <div className="flex justify-center pt-20 lg:pt-0">
              <div className="relative">
                <div className="absolute -inset-10 bg-gray-50 rounded-full blur-[80px] opacity-50"></div>
                <Image
                  src="/feature5.png"
                  alt="Retro Mascot"
                  width={527}
                  height={748}
                  className="relative z-10 w-full max-w-[450px] grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-24">
              <div className="group">
                <div className="mb-8 overflow-hidden rounded-3xl bg-gray-50 p-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src="/feature2.png" width={230} height={268} alt="Edit" className="w-40 h-auto mx-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Edit & Share</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  The resulting game is fully customizable. Tweak levels and add power-ups without writing a single line of code.
                </p>
              </div>

              <div className="group">
                <div className="mb-8 overflow-hidden rounded-3xl bg-gray-50 p-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src="/feature4.png" width={230} height={268} alt="Share" className="w-40 h-auto mx-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Global Reach</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Send your game to your group chat. More plays = more creator credits. Challenge your squad and see who scores highest.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- WHAT YOU CAN MAKE SECTION --- */}
      <section className="py-32 bg-black text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            <div>
              <h2 className="text-5xl lg:text-[100px] font-black uppercase tracking-tighter leading-none mb-12">
                WHAT YOU <br /> CAN <span className="text-gray-600 italic">MAKE</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 border border-gray-800 rounded-3xl hover:bg-white hover:text-black transition-all duration-500 group">
                  <Gamepad2 className="mb-4 text-gray-500 group-hover:text-black" size={32} />
                  <h4 className="text-xl font-black uppercase mb-2">Platformers</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Physics-based action.</p>
                </div>
                <div className="p-8 border border-gray-800 rounded-3xl hover:bg-white hover:text-black transition-all duration-500 group">
                  <Zap className="mb-4 text-gray-500 group-hover:text-black" size={32} />
                  <h4 className="text-xl font-black uppercase mb-2">Arcade</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Fast-paced reflexes.</p>
                </div>
                <div className="p-8 border border-gray-800 rounded-3xl hover:bg-white hover:text-black transition-all duration-500 group">
                  <Shield className="mb-4 text-gray-500 group-hover:text-black" size={32} />
                  <h4 className="text-xl font-black uppercase mb-2">RPG</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Story-driven worlds.</p>
                </div>
                <div className="p-8 border border-gray-800 rounded-3xl hover:bg-white hover:text-black transition-all duration-500 group">
                  <Share2 className="mb-4 text-gray-500 group-hover:text-black" size={32} />
                  <h4 className="text-xl font-black uppercase mb-2">Multiplayer</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Play with squad.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[120px] rounded-full"></div>
              <Image
                src="/fig4.png"
                width={500}
                height={700}
                alt="Game Preview"
                className="relative z-10 w-full h-auto rounded-[3rem] grayscale hover:grayscale-0 transition-all duration-1000 shadow-[0_0_100px_rgba(255,255,255,0.1)]"
              />
            </div>

          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faqs" className="py-32 lg:py-56 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          
          <div className="grid lg:grid-cols-12 gap-20">
            
            {/* FAQ Left Image */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="sticky top-40">
                <div className="bg-gray-50 rounded-[3rem] p-12 grayscale">
                  <Image src="/fig6.png" width={527} height={748} alt="FAQ Visual" className="w-full h-auto drop-shadow-2xl" />
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <div className="mb-16">
                <Image src="/fig5.png" width={120} height={120} alt="Mascot" className="mb-8 grayscale" />
                <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4">Frequently Asked Questions</h2>
                <div className="h-1 w-32 bg-black"></div>
              </div>

              <div className="divide-y divide-gray-100">
                {faqs.map((faq) => (
                  <div key={faq.id} className="group">
                    <button
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full py-8 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-8">
                        <span className="text-xs font-black text-gray-300 group-hover:text-black transition-colors">{faq.id}</span>
                        <h3 className="text-lg font-black uppercase tracking-widest group-hover:pl-4 transition-all duration-300">{faq.question}</h3>
                      </div>
                      <Plus className={`w-6 h-6 transition-transform duration-500 ${openId === faq.id ? "rotate-45" : ""}`} />
                    </button>

                    <div className={`overflow-hidden transition-all duration-700 ease-in-out ${openId === faq.id ? "max-h-96 pb-12" : "max-h-0"}`}>
                      <div className="pl-16 pr-12">
                        <p className="text-gray-500 font-medium text-lg leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

