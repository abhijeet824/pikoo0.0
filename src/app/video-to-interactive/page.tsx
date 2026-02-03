"use client";

import React, { useState } from "react";
import { 
  Youtube, 
  ArrowRight, 
  BrainCircuit, 
  Gamepad2, 
  Sparkles, 
  PenTool, 
  Loader2,
  Lock,
  Copy,
  Hash,
  RefreshCcw,
  Check,
  Info,
  Type,
  AlertCircle
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- TYPES & INTERFACES ---

interface TranscriptResponse {
  transcript: string;
  language: string;
  language_code: string;
  source: string;
  video_id: string;
}

interface MetaSuggestion {
  style: string;
  title: string;
  description: string;
  tags: string[];
  hashtags: string[];
}

interface MetadataResponse {
  videoTopic: string;
  primaryKeywords: string[];
  suggestion: MetaSuggestion;
}

// --- MAIN COMPONENT ---

export default function VideoAgentPage() {
  const [url, setUrl] = useState<string>("");
  const [manualText, setManualText] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [hasVideo, setHasVideo] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [showManualHint, setShowManualHint] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // API State
  const [transcriptData, setTranscriptData] = useState<TranscriptResponse | null>(null);
  const [metadata, setMetadata] = useState<MetadataResponse | null>(null);

  // Step 1: Process Input (URL or Manual Text)
  const handleAnalyze = async () => {
    setShowManualHint(false);
    setShowResults(false);

    // Prioritize Manual Text if provided
    if (manualText.trim().length > 20) {
      setTranscriptData({
        transcript: manualText,
        language: "auto",
        language_code: "auto",
        source: "manual_input",
        video_id: "custom"
      });
      setHasVideo(true);
      return;
    }

    // Fallback to URL Analysis
    if (!url) return;
    
    setIsAnalyzing(true);
    setHasVideo(false);

    try {
      const response = await fetch('https://backend.pikoo.ai/youtube/transcript/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video: url }),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data: TranscriptResponse = await response.json();
      setTranscriptData(data);
      setHasVideo(true);
    } catch (error) {
      console.error("Analysis failed:", error);
      // Silent error: show hint instead of alert
      setShowManualHint(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Step 2: Meta Optimizer Call
  const handleGenerateMeta = async () => {
    if (!transcriptData) return;
    setIsGenerating(true);
    
    try {
      const response = await fetch('https://backend.pikoo.ai/seo/metadata/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transcriptData),
      });

      if (!response.ok) throw new Error("Metadata API error");

      const data: MetadataResponse = await response.json();
      setMetadata(data);
      setShowResults(true);

      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error(error);
      setShowManualHint(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-12 pt-32 pb-32">
        {/* --- HERO --- */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-gray-50/50 mb-8 animate-fade-in">
            <BrainCircuit size={14} className="text-black" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Neural Content Agent</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] mb-8">
            Video to <span className="text-gray-300">Action.</span>
          </h1>
          <p className="text-gray-400 font-medium text-sm max-w-md mx-auto">
            Input a link or paste a transcript to generate high-performance video metadata.
          </p>
        </div>

        {/* --- INPUT AREA --- */}
        <div className="max-w-3xl mx-auto mb-24 space-y-6">
          
          {/* YouTube Link Input */}
          {/* <div className="relative group">
            <div className={`absolute -inset-1 bg-gradient-to-r from-gray-100 to-gray-50 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 ${hasVideo && url ? 'from-green-400 to-blue-500 opacity-40' : ''}`}></div>
            <div className="relative flex flex-col md:flex-row items-center gap-4 bg-white border border-gray-100 p-3 rounded-[2rem] shadow-xl">
              <div className="flex-1 flex items-center gap-4 px-6 w-full">
                <Youtube className={url ? "text-red-600" : "text-gray-300"} size={24} />
                <input 
                  type="text" 
                  placeholder="Paste YouTube Video Link..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full py-4 text-sm font-bold bg-transparent outline-none placeholder:text-gray-300"
                />
              </div>
            </div>
          </div> */}

          {/* <div className="flex items-center gap-4 px-10">
            <div className="h-px flex-1 bg-gray-100"></div>
            <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">OR PROVIDE TEXT</span>
            <div className="h-px flex-1 bg-gray-100"></div>
          </div> */}

          {/* Manual Transcript Input */}
          <div className="relative group bg-white border border-gray-100 p-6 rounded-[2.5rem] shadow-sm focus-within:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Type size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Manual Narrative Context</span>
              </div>
              
              {/* Tooltip implementation */}
              <div className="relative group/tooltip">
                <Info size={16} className="text-gray-300 cursor-help hover:text-black transition-colors" />
                <div className="absolute bottom-full right-0 mb-3 w-64 p-4 bg-black text-white text-[11px] rounded-2xl opacity-0 translate-y-2 pointer-events-none group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 transition-all z-50 shadow-2xl font-medium leading-relaxed">
                  <span className="block font-black mb-1 uppercase text-gray-400">Pro Tip:</span>
                  If the link fails, open the video on YouTube, ask Gemini to "Give the detailed transcript of the video in paragraph form," and paste it here.
                </div>
              </div>
            </div>

            <textarea 
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Describe your video content in detail or paste a transcript..."
              className="w-full h-32 bg-transparent outline-none text-sm font-medium placeholder:text-gray-200 resize-none"
            />
          </div>

          {/* Action Button */}
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || (!url && !manualText)}
            className="w-full bg-black text-white py-6 rounded-3xl font-black uppercase text-[12px] tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-gray-900 transition-all disabled:opacity-20 shadow-lg"
          >
            {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : <>Initialize Analysis <ArrowRight size={18} /></>}
          </button>

          {/* Silent Hint UI (Replaces Alerts) */}
          {showManualHint && (
            <div className="bg-gray-50 border border-gray-100 p-5 rounded-[2rem] flex items-start gap-4 animate-in slide-in-from-top-2 duration-500">
              <div className="mt-1 text-amber-500">
                <AlertCircle size={20} />
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-wider mb-1">Analysis Optimization Needed</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                  Direct link fetching is currently restricted for this video. To proceed, please paste the video description or transcript into the <span className="text-black font-bold uppercase">Manual Context</span> box above.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* --- FEATURES GRID --- */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${hasVideo ? 'opacity-100' : 'opacity-40 grayscale pointer-events-none'}`}>
          <div className="relative group bg-gray-50 rounded-[3rem] p-10 border border-transparent overflow-hidden">
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                <Lock size={20} className="mb-2 text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Coming Soon</span>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-10 text-gray-300"><Sparkles size={24} /></div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-gray-300">Video to Quiz</h3>
            <p className="text-sm text-gray-300 font-medium">Generate a real-time competitive quiz.</p>
          </div>

          {/* Meta Optimizer Card */}
          <div className={`group relative bg-white rounded-[3rem] p-10 border-2 transition-all duration-500 shadow-2xl scale-105 ${showResults ? 'border-green-500' : 'border-black'} ${isGenerating ? 'animate-pulse' : ''}`}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className={`text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full transition-colors ${showResults ? 'bg-green-500 text-white' : 'bg-black text-white'}`}>
                {showResults ? "Agent Success" : "Active Agent"}
              </span>
            </div>
            <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center shadow-sm mb-10">
              <PenTool size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Meta Optimizer</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-10">
              Generate viral titles and SEO-optimized descriptions based on your provided content.
            </p>
            <button 
                onClick={handleGenerateMeta}
                disabled={isGenerating || !hasVideo}
                className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gray-800 transition-all disabled:bg-gray-400"
            >
              {isGenerating ? <RefreshCcw className="animate-spin" size={14} /> : <>Generate Meta <ArrowRight size={14} /></>}
            </button>
          </div>

          <div className="relative group bg-gray-50 rounded-[3rem] p-10 border border-transparent overflow-hidden">
             <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                <Lock size={20} className="mb-2 text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Coming Soon</span>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-10 text-gray-300"><Gamepad2 size={24} /></div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-gray-300">Interactive Game</h3>
            <p className="text-sm text-gray-300 font-medium">Turn video narrative into a playable engine.</p>
          </div>
        </div>

        {/* --- RESULTS SECTION --- */}
        {showResults && metadata && (
            <div id="results-section" className="mt-32 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-px flex-1 bg-gray-100"></div>
                    <h2 className="text-[12px] font-black uppercase tracking-[0.4em] text-gray-400">Forged Content</h2>
                    <div className="h-px flex-1 bg-gray-100"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Viral Title Card */}
                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 group transition-all hover:shadow-md">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Viral Title</span>
                                <button 
                                  onClick={() => copyToClipboard(metadata.suggestion.title, 'title')}
                                  className={`p-2 rounded-lg transition-all ${copiedId === 'title' ? 'bg-green-500 text-white' : 'hover:bg-black hover:text-white'}`}
                                >
                                  {copiedId === 'title' ? <Check size={14} /> : <Copy size={14}/>}
                                </button>
                            </div>
                            <h4 className="text-xl font-bold leading-tight">{metadata.suggestion.title}</h4>
                        </div>

                        {/* SEO Description Card */}
                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 transition-all hover:shadow-md">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">SEO Description</span>
                                <button 
                                  onClick={() => copyToClipboard(metadata.suggestion.description, 'desc')}
                                  className={`p-2 rounded-lg transition-all ${copiedId === 'desc' ? 'bg-green-500 text-white' : 'hover:bg-black hover:text-white'}`}
                                >
                                  {copiedId === 'desc' ? <Check size={14} /> : <Copy size={14}/>}
                                </button>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                                {metadata.suggestion.description}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Hashtags Card */}
                        <div className="bg-black text-white rounded-[2rem] p-8 shadow-xl hover:scale-[1.02] transition-transform duration-500">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6 block">Hashtags</span>
                            <div className="flex flex-wrap gap-2">
                                {metadata.suggestion.hashtags.map((tag: string) => (
                                    <span key={tag} className="text-[10px] font-bold px-3 py-1.5 bg-white/10 rounded-full flex items-center gap-1 hover:bg-white/20 cursor-pointer transition-all">
                                        <Hash size={10} /> {tag.replace('#','')}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Primary Keywords Card */}
                        <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 block">Primary Keywords</span>
                            <div className="space-y-3">
                                {metadata.primaryKeywords.map((kw: string) => (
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