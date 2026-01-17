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
      <section className="relative min-h-screen bg-white overflow-hidden flex flex-col justify-center border-b border-gray-100">
        {/* Central Background Image - Opacity lowered to prevent clashing with H1 */}
        <div className="hidden lg:flex absolute inset-0 items-start justify-center pointer-events-none pt-32 opacity-[0.07] grayscale transition-all duration-1000">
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
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 pt-40 pb-24 z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left: Headline - Hierarchy: H1 is King */}
            <div className="lg:col-span-8">
              <div className="space-y-6">
                <p className="text-xs font-black uppercase tracking-[0.4em] text-gray-400">Pikoo Studio / AI Engine v1.0</p>
                <h1 className="text-black text-6xl sm:text-7xl lg:text-[120px] font-black leading-[0.82] tracking-tighter uppercase italic">
                  Your Ultimate<br />AI Game<br />Generator<br />
                  <span className="text-gray-200 not-italic">From Text</span>
                </h1>
              </div>

              <div className="mt-16 max-w-xl">
                {/* Body text weight reduced to font-medium for contrast */}
                <p className="text-xl sm:text-2xl text-gray-500 font-medium leading-relaxed border-l-8 border-black pl-8">
                  Turn your wild ideas into a playable AI generated game
                  instantly. <span className="text-black font-black italic">Make Your Own Game for Free with Pikoo.</span>
                </p>
                
                <div className="mt-12 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                  <Link href="/ai-game-creator" className="bg-black text-white px-12 py-6 rounded-full font-black uppercase text-sm tracking-[0.2em] hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center gap-4 group">
                    Start Creating Now <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                        {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-gray-200" />)}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Join 20K+ Creators</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Stats & Cards */}
            <div className="lg:col-span-4 flex flex-col space-y-16 lg:pt-20">
              <div className="relative group">
                <div className="absolute -inset-2 bg-black/5 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative border border-gray-100 rounded-[2.5rem] overflow-hidden bg-white p-2 shadow-xl">
                  <Image
                    src="/heroimg1.png"
                    width={400}
                    height={300}
                    alt="Interface Preview"
                    className="w-full h-auto rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px w-12 bg-black"></div>
                  <h2 className="text-xl font-black uppercase tracking-tight italic">Fast Execution</h2>
                </div>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">
                  The fastest way to turn a concept into a finished game. 
                  Leveraging cutting-edge gaming AI technology available for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="what-pikoo-can-do" className="py-32 lg:py-56 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          
          <div className="mb-32">
            <h2 className="text-5xl lg:text-[140px] font-black uppercase tracking-tighter text-black leading-[0.8] mb-12">
              THE POWER <br /> OF <span className="text-gray-200">AI TOOLS</span>
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs max-w-2xl leading-loose">
              01 — DESCRIBE YOUR VISION <br />
              02 — CUSTOMIZE WITH FRIENDS <br />
              03 — EDIT WITHOUT CODE <br />
              04 — GO VIRAL GLOBALLY
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-start">
            
            {/* Column 1 */}
            <div className="space-y-32">
              <div className="group">
                <div className="mb-10 overflow-hidden rounded-[3rem] bg-gray-50 aspect-square flex items-center justify-center p-12 grayscale group-hover:grayscale-0 transition-all duration-500 border border-transparent hover:border-gray-100">
                  <Image src="/feature1.png" width={230} height={268} alt="Describe" className="w-48 h-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">01. Describe</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Type any idea you can imagine. Our text to game AI engine immediately interprets your prompt and builds a complete, playable AI text game. 
                </p>
              </div>

              <div className="group">
                <div className="mb-10 overflow-hidden rounded-[3rem] bg-gray-50 aspect-square flex items-center justify-center p-12 grayscale group-hover:grayscale-0 transition-all duration-500 border border-transparent hover:border-gray-100">
                  <Image src="/feature3.png" width={230} height={268} alt="Friends" className="w-48 h-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">02. Add Friends</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Create a truly personalized experience. Upload photos, and our cutting-edge game AI converts them into heroic avatars.
                </p>
              </div>
            </div>

            {/* Column 2: Center Mascot (Higher Hierarchy Visual) */}
            <div className="flex justify-center pt-20 lg:pt-0 sticky top-32">
              <div className="relative">
                <div className="absolute -inset-20 bg-gray-50 rounded-full blur-[100px] opacity-60"></div>
                <Image
                  src="/feature5.png"
                  alt="Retro Mascot"
                  width={527}
                  height={748}
                  className="relative z-10 w-full max-w-[450px] grayscale hover:grayscale-0 transition-all duration-1000 rotate-2 hover:rotate-0"
                />
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-32">
              <div className="group">
                <div className="mb-10 overflow-hidden rounded-[3rem] bg-gray-50 aspect-square flex items-center justify-center p-12 grayscale group-hover:grayscale-0 transition-all duration-500 border border-transparent hover:border-gray-100">
                  <Image src="/feature2.png" width={230} height={268} alt="Edit" className="w-48 h-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">03. Edit</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  The resulting game is fully customizable. Tweak levels and add power-ups without writing a single line of code.
                </p>
              </div>

              <div className="group">
                <div className="mb-10 overflow-hidden rounded-[3rem] bg-gray-50 aspect-square flex items-center justify-center p-12 grayscale group-hover:grayscale-0 transition-all duration-500 border border-transparent hover:border-gray-100">
                  <Image src="/feature4.png" width={230} height={268} alt="Share" className="w-48 h-auto group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">04. Reach</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-justify">
                  Send your game to your group chat. More plays = more creator credits. Challenge your squad and see who scores highest.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- WHAT YOU CAN MAKE SECTION (Dark Mode Contrast) --- */}
      <section className="py-32 bg-black text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            
            <div className="space-y-16">
              <h2 className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none">
                WHAT YOU <br /> CAN <span className="text-gray-700 italic underline decoration-1">MAKE</span>
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-10 border border-neutral-800 rounded-[2.5rem] hover:bg-white hover:text-black transition-all duration-500 group">
                  <Gamepad2 className="mb-6 text-gray-600 group-hover:text-black transition-colors" size={40} />
                  <h4 className="text-2xl font-black uppercase mb-3 italic">Platformers</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Advanced Physics-based action worlds.</p>
                </div>
                <div className="p-10 border border-neutral-800 rounded-[2.5rem] hover:bg-white hover:text-black transition-all duration-500 group">
                  <Zap className="mb-6 text-gray-600 group-hover:text-black transition-colors" size={40} />
                  <h4 className="text-2xl font-black uppercase mb-3 italic">Arcade</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Fast-paced reflexes and high scores.</p>
                </div>
                <div className="p-10 border border-neutral-800 rounded-[2.5rem] hover:bg-white hover:text-black transition-all duration-500 group">
                  <Shield className="mb-6 text-gray-600 group-hover:text-black transition-colors" size={40} />
                  <h4 className="text-2xl font-black uppercase mb-3 italic">RPG</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Immersive, Story-driven AI worlds.</p>
                </div>
                <div className="p-10 border border-neutral-800 rounded-[2.5rem] hover:bg-white hover:text-black transition-all duration-500 group">
                  <Share2 className="mb-6 text-gray-600 group-hover:text-black transition-colors" size={40} />
                  <h4 className="text-2xl font-black uppercase mb-3 italic">Social</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Play with the squad in real time.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[120px] rounded-full"></div>
              <Image
                src="/fig4.png"
                width={600}
                height={800}
                alt="Game Preview"
                className="relative z-10 w-full h-auto rounded-[4rem] grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl border border-white/10"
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
                <div className="bg-gray-50 rounded-[4rem] p-12 grayscale hover:grayscale-0 transition-all duration-700 group border border-gray-100">
                  <Image src="/fig6.png" width={527} height={748} alt="FAQ Visual" className="w-full h-auto drop-shadow-2xl group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <div className="mb-20">
                <Image src="/fig5.png" width={100} height={100} alt="Mascot" className="mb-8 grayscale" />
                <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">Everything <br /> You Need <br /> To Know</h2>
                <div className="h-2 w-40 bg-black"></div>
              </div>

              <div className="border-t-2 border-black">
                {faqs.map((faq) => (
                  <div key={faq.id} className="group border-b border-gray-100">
                    <button
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full py-10 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-10">
                        <span className="text-xs font-black text-gray-300 group-hover:text-black transition-colors">{faq.id}</span>
                        <h3 className="text-xl lg:text-2xl font-black uppercase tracking-tight group-hover:italic transition-all duration-300">{faq.question}</h3>
                      </div>
                      <div className={`p-3 rounded-full transition-all duration-500 ${openId === faq.id ? "bg-black text-white rotate-45" : "bg-gray-100 text-black"}`}>
                        <Plus size={24} />
                      </div>
                    </button>

                    <div className={`overflow-hidden transition-all duration-700 ease-in-out ${openId === faq.id ? "max-h-96 pb-16" : "max-h-0"}`}>
                      <div className="pl-20 pr-12">
                        <p className="text-gray-500 font-medium text-xl leading-relaxed max-w-2xl">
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