"use client";

import React, { useState } from "react";
import { 
  Youtube, 
  ArrowRight, 
  BrainCircuit, 
  Gamepad2, 
  Sparkles, 
  PenTool, 
  Play, 
  Loader2,
  Lock,
  Copy,
  Hash,
  RefreshCcw
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const MOCK_DATA = {
    "videoTopic": "Basics of motion: 1D, 2D, 3D and distance",
    "primaryKeywords": ["motion in one dimension", "1d 2d 3d motion", "rest and motion", "frame of reference", "distance and displacement", "scalar and vector"],
    "suggestions": [
        {
            "style": "search_optimized",
            "title": "1D vs 2D vs 3D Motion (Kinematics) | Rest, Motion, Distance & Displacement",
            "description": "In this class, we start Kinematics (Motion in 1D) from the basics and clear the difference between 1D, 2D and 3D motion using Cartesian axes (x, y, z).\n\nYou will learn how straight-line motion is always 1D, motion in a plane is 2D (including projectile motion examples), and how real-life cases like a swinging cricket ball or a curving football can be 3D.\n\nWe also cover the idea of rest and motion as relative terms (frame of reference/observer), and finish with distance vs displacement: definitions, units, scalar vs vector nature, and when displacement can be positive, negative, or zero.",
            "tags": ["kinematics", "motion in 1d", "physics", "science", "education"],
            "hashtags": ["#Kinematics", "#Motion", "#Physics", "#ScienceFacts"]
        }
    ]
};

export default function VideoAgentPage() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false); // Top input loading
  const [isGenerating, setIsGenerating] = useState(false); // Button inside card loading
  const [hasVideo, setHasVideo] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Step 1: Analyze the URL
  const handleAnalyze = () => {
    if (!url) return;
    setIsAnalyzing(true);
    setHasVideo(false);
    setShowResults(false);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasVideo(true);
    }, 1500);
  };

  // Step 2: Generate specifically from the Meta Optimizer card
  const handleGenerateMeta = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
      // Smooth scroll to results after a short delay
      setTimeout(() => {
        const element = document.getElementById('results-section');
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 1800);
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-12 pt-32 pb-32">
        {/* --- HERO --- */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-gray-50/50 mb-8 animate-fade-in">
            <BrainCircuit size={14} className="text-black" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Neural Video Agent</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] mb-8">
            Video to <span className="text-gray-300">Action.</span>
          </h1>
        </div>

        {/* --- INPUT AREA --- */}
        <div className="max-w-3xl mx-auto mb-24">
          <div className="relative group">
            <div className={`absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 ${hasVideo ? 'from-green-400 to-blue-500 opacity-40' : ''}`}></div>
            <div className="relative flex flex-col md:flex-row items-center gap-4 bg-white border border-gray-100 p-3 rounded-[2rem] shadow-xl">
              <div className="flex-1 flex items-center gap-4 px-6 w-full">
                <Youtube className={hasVideo ? "text-red-600" : "text-gray-300"} size={24} />
                <input 
                  type="text" 
                  placeholder="Paste YouTube Video Link..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full py-4 text-sm font-bold bg-transparent outline-none placeholder:text-gray-300"
                />
              </div>
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full md:w-auto bg-black text-white px-10 py-4 rounded-2xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-3 hover:bg-gray-800 transition-all disabled:opacity-50"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" size={18} /> : <>Analyze <ArrowRight size={16} /></>}
              </button>
            </div>
          </div>
        </div>

        {/* --- FEATURES GRID --- */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${hasVideo ? 'opacity-100' : 'opacity-40 grayscale pointer-events-none'}`}>
          
          {/* Feature 1: Quiz (COMING SOON) */}
          <div className="relative group bg-gray-50 rounded-[3rem] p-10 border border-transparent overflow-hidden">
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                <Lock size={20} className="mb-2 text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Coming Soon</span>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-10 text-gray-300">
              <Sparkles size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-gray-300">Video to Quiz</h3>
            <p className="text-sm text-gray-300 font-medium">Generate a real-time competitive quiz.</p>
          </div>

          {/* Feature 2: Meta Optimizer (ACTIVE) */}
          <div className={`group relative bg-white rounded-[3rem] p-10 border-2 transition-all duration-500 shadow-2xl scale-105 ${showResults ? 'border-green-500' : 'border-black'}`}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="text-[9px] font-black uppercase tracking-widest px-4 py-1.5 bg-black text-white rounded-full">Active Agent</span>
            </div>
            <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center shadow-sm mb-10">
              <PenTool size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Meta Optimizer</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-10">
              Generate viral titles and SEO-optimized descriptions based on video transcript.
            </p>
            <button 
                onClick={handleGenerateMeta}
                disabled={isGenerating}
                className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gray-800 transition-all disabled:bg-gray-400"
            >
              {isGenerating ? <RefreshCcw className="animate-spin" size={14} /> : <>Generate Meta <ArrowRight size={14} /></>}
            </button>
          </div>

          {/* Feature 3: Game (COMING SOON) */}
          <div className="relative group bg-gray-50 rounded-[3rem] p-10 border border-transparent overflow-hidden">
             <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                <Lock size={20} className="mb-2 text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Coming Soon</span>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-10 text-gray-300">
              <Gamepad2 size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-gray-300">Interactive Game</h3>
            <p className="text-sm text-gray-300 font-medium">Turn video narrative into a playable engine.</p>
          </div>
        </div>

        {/* --- RESULTS SECTION --- */}
        {showResults && (
            <div id="results-section" className="mt-32 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-px flex-1 bg-gray-100"></div>
                    <h2 className="text-[12px] font-black uppercase tracking-[0.4em] text-gray-400">Forged Content</h2>
                    <div className="h-px flex-1 bg-gray-100"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Viral Title</span>
                                <button className="p-2 hover:bg-black hover:text-white rounded-lg transition-all"><Copy size={14}/></button>
                            </div>
                            <h4 className="text-xl font-bold leading-tight">{MOCK_DATA.suggestions[0].title}</h4>
                        </div>

                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">SEO Description</span>
                                <button className="p-2 hover:bg-black hover:text-white rounded-lg transition-all"><Copy size={14}/></button>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                                {MOCK_DATA.suggestions[0].description}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-black text-white rounded-[2rem] p-8 shadow-xl">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6 block">Hashtags</span>
                            <div className="flex flex-wrap gap-2">
                                {MOCK_DATA.suggestions[0].hashtags.map(tag => (
                                    <span key={tag} className="text-[10px] font-bold px-3 py-1.5 bg-white/10 rounded-full flex items-center gap-1 hover:bg-white/20 cursor-pointer transition-all">
                                        <Hash size={10} /> {tag.replace('#','')}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 block">Primary Keywords</span>
                            <div className="space-y-3">
                                {MOCK_DATA.primaryKeywords.map(kw => (
                                    <div key={kw} className="flex items-center gap-3 group cursor-default">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 group-hover:scale-150 transition-transform"></div>
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700">{kw}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </main>
      <Footer />
    </div>
  );
}