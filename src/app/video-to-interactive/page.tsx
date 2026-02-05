"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  BrainCircuit, Sparkles, PenTool, Loader2, Lock, Copy, RefreshCcw, Check, 
  Type, Info, ExternalLink, Eye, X, Share2, Send, AlertCircle 
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { uploadToS3Action } from "./upload";

interface MetadataResponse {
  videoTopic: string;
  primaryKeywords: string[];
  suggestion: {
    title: string;
    description: string;
    hashtags: string[];
  };
}

export default function VideoAgentPage() {
  const [manualText, setManualText] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  
  // Generation Status
  const [isMetaGenerated, setIsMetaGenerated] = useState(false);
  const [isQuizGenerated, setIsQuizGenerated] = useState(false);
  const [isVisualGenerated, setIsVisualGenerated] = useState(false);

  // Visibility
  const [showMetaResults, setShowMetaResults] = useState<boolean>(false);
  const [showQuizPreview, setShowQuizPreview] = useState<boolean>(false);
  
  // Deployment States
  const [isDeploying, setIsDeploying] = useState(false);
  const [quizDeployedUrl, setQuizDeployedUrl] = useState<string | null>(null);
  const [visualDeployedUrl, setVisualDeployedUrl] = useState<string | null>(null);
  const [activeShareUrl, setActiveShareUrl] = useState<string | null>(null);
  const [activeShareType, setActiveShareType] = useState<'Quiz' | 'Visual' | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [metadata, setMetadata] = useState<MetadataResponse | null>(null);
  const [visualHtml, setVisualHtml] = useState<string | null>(null);

  const quizRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showQuizPreview && quizRef.current) {
      quizRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showQuizPreview]);

  useEffect(() => {
    if (showMetaResults && metaRef.current) {
      metaRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showMetaResults]);

  useEffect(() => {
    if (visualHtml && visualRef.current) {
      visualRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [visualHtml]);

  const handleGenerateMeta = async () => {
    if (!manualText.trim() || manualText.length < 10 || isMetaGenerated) return;
    setIsGenerating('meta');
    try {
      const response = await fetch('https://backend.pikoo.ai/seo/metadata/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: manualText, source: "manual_input" }),
      });
      if (!response.ok) throw new Error("Metadata API error");
      const data: MetadataResponse = await response.json();
      setMetadata(data);
      setShowMetaResults(true);
      setIsMetaGenerated(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!manualText.trim() || manualText.length < 10 || isQuizGenerated) return;
    setIsGenerating('quiz');
    try {
      const response = await fetch('https://backend.pikoo.ai/api/quiz/from-transcript/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input_as_text: manualText }),
      });
      if (!response.ok) throw new Error("Quiz API error");
      const quizData = await response.json();
      sessionStorage.setItem('quizConfig', JSON.stringify(quizData));
      setShowQuizPreview(true);
      setIsQuizGenerated(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleGenerateVisual = async () => {
    if (!manualText.trim() || manualText.length < 10 || isVisualGenerated) return;
    setIsGenerating('visual');
    try {
      const response = await fetch('https://backend.pikoo.ai/api/interactive/from-transcript/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input_as_text: manualText }),
      });
      if (!response.ok) throw new Error("Visual API error");
      const data = await response.json();
      setVisualHtml(data.html_content);
      setIsVisualGenerated(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleDeployContent = async (type: 'quiz' | 'visual') => {
    // Check if already deployed for this specific type
    const existingUrl = type === 'quiz' ? quizDeployedUrl : visualDeployedUrl;
    if (existingUrl) {
      setActiveShareUrl(existingUrl);
      setActiveShareType(type === 'quiz' ? 'Quiz' : 'Visual');
      setIsModalOpen(true);
      return;
    }

    setIsDeploying(true);
    setErrorMessage(null);

    try {
      let finalHtml = "";
      let configBuffer = new ArrayBuffer(0);

      if (type === 'visual' && visualHtml) {
        finalHtml = visualHtml;
      } else {
        const quizConfig = sessionStorage.getItem('quizConfig');
        if (!quizConfig) throw new Error("No quiz data found");
        const htmlRes = await fetch('/transcriptquiz/index.html');
        finalHtml = await htmlRes.text();
        const configBlob = new Blob([quizConfig], { type: 'application/json' });
        configBuffer = await configBlob.arrayBuffer();
      }

      const result = await uploadToS3Action(configBuffer, "application/json", finalHtml);
      if (result?.error) throw new Error(result.error);

      const indexFile = result.files.find((f: any) => f.original_name === "index.html");
      if (indexFile?.url) {
        if (type === 'quiz') setQuizDeployedUrl(indexFile.url);
        else setVisualDeployedUrl(indexFile.url);
        
        setActiveShareUrl(indexFile.url);
        setActiveShareType(type === 'quiz' ? 'Quiz' : 'Visual');
        setIsModalOpen(true);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Deployment failed.");
    } finally {
      setIsDeploying(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans flex flex-col scroll-smooth selection:bg-black selection:text-white">
      <Header />

      <main className="flex-grow max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 pb-12 w-full">
        
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 gap-4 border-b border-gray-100 pb-6">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
            Script <span className="text-gray-200">Agent.</span>
          </h1>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500">
            <BrainCircuit size={14} className="text-black" />
            AI Script Intelligence
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <div className="h-full bg-white border border-gray-200 rounded-[2rem] shadow-sm overflow-hidden focus-within:border-black transition-all flex flex-col">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-50 bg-gray-50/50">
                <Type size={14} className="text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Input Script</span>
              </div>
              <textarea 
                value={manualText}
                onChange={(e) => {
                  setManualText(e.target.value);
                  setIsMetaGenerated(false);
                  setIsQuizGenerated(false);
                  setIsVisualGenerated(false);
                }}
                placeholder="Paste your video script here..."
                className="w-full flex-grow bg-transparent outline-none text-base font-medium p-8 placeholder:text-gray-200 resize-none leading-relaxed min-h-[300px]"
              />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* AGENT 1: Meta */}
            <div className={`flex-1 p-6 rounded-[2rem] border-2 transition-all duration-300 ${isMetaGenerated ? 'border-green-500 bg-green-50/20' : 'border-gray-100 bg-white hover:border-black'}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-black text-white rounded-2xl flex items-center justify-center"><PenTool size={20} /></div>
                <h3 className="text-sm font-black uppercase tracking-tight">Meta Optimizer</h3>
              </div>
              <button 
                onClick={handleGenerateMeta}
                disabled={!!isGenerating || manualText.length < 10 || isMetaGenerated}
                className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:opacity-80 disabled:opacity-20 transition-all"
              >
                {isGenerating === 'meta' ? <Loader2 className="animate-spin" size={16} /> : isMetaGenerated ? "Meta Optimized" : "Optimize Meta"}
              </button>
            </div>

            {/* AGENT 2: Quiz */}
            <div className={`flex-1 p-6 rounded-[2rem] border-2 transition-all duration-300 ${isQuizGenerated ? 'border-blue-500 bg-blue-50/20' : 'border-gray-100 bg-white hover:border-black'}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-gray-100 text-black rounded-2xl flex items-center justify-center"><Sparkles size={20} /></div>
                <h3 className="text-sm font-black uppercase tracking-tight">Quiz Maker</h3>
              </div>
              <button 
                onClick={handleGenerateQuiz}
                disabled={!!isGenerating || manualText.length < 10 || isQuizGenerated}
                className="w-full py-4 border-2 border-black text-black rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-black hover:text-white disabled:opacity-20 transition-all"
              >
                {isGenerating === 'quiz' ? <Loader2 className="animate-spin" size={16} /> : isQuizGenerated ? "Quiz Generated" : "Generate Quiz"}
              </button>
            </div>

            {/* AGENT 3: Visual */}
            <div className={`flex-1 p-6 rounded-[2rem] border-2 transition-all duration-300 ${isVisualGenerated ? 'border-purple-500 bg-purple-50/20' : 'border-gray-100 bg-white hover:border-black'}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-gray-100 text-black rounded-2xl flex items-center justify-center"><Sparkles size={20} /></div>
                <h3 className="text-sm font-black uppercase tracking-tight">Interactive Visual</h3>
              </div>
              <button 
                onClick={handleGenerateVisual}
                disabled={!!isGenerating || manualText.length < 10 || isVisualGenerated}
                className="w-full py-4 border-2 border-black text-black rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-black hover:text-white disabled:opacity-20 transition-all"
              >
                {isGenerating === 'visual' ? <Loader2 className="animate-spin" size={16} /> : isVisualGenerated ? "Visual Generated" : "Generate Visual"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-24">
          
          {/* QUIZ PREVIEW */}
          {showQuizPreview && (
            <div ref={quizRef} className="animate-in fade-in slide-in-from-top-6 duration-700 pt-12">
              <div className="flex items-center justify-between mb-4 px-4">
                <div className="flex items-center gap-2 text-blue-600">
                  <Eye size={18} />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em]">Quiz Preview</span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleDeployContent('quiz')}
                    disabled={isDeploying}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full font-black uppercase text-[10px] tracking-widest transition-all ${quizDeployedUrl ? 'bg-green-600 text-white' : 'bg-black text-white hover:scale-105'}`}
                  >
                    {isDeploying ? <Loader2 size={14} className="animate-spin" /> : quizDeployedUrl ? <><Share2 size={14}/> Share Quiz</> : <><Share2 size={14} /> Deploy & Share</>}
                  </button>
                  <button onClick={() => { setShowQuizPreview(false); setIsQuizGenerated(false); }} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><X size={20} /></button>
                </div>
              </div>
              <div className="w-full h-[600px] border-4 border-black rounded-[3rem] overflow-hidden bg-white shadow-2xl">
                <iframe src="/transcriptquiz/index.html" className="w-full h-full border-none" title="Quiz" />
              </div>
            </div>
          )}

          {/* VISUAL PREVIEW */}
          {visualHtml && (
            <div ref={visualRef} className="animate-in fade-in slide-in-from-top-6 duration-700 pt-12">
              <div className="flex items-center justify-between mb-4 px-4">
                <div className="flex items-center gap-2 text-purple-600">
                  <Eye size={18} />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em]">Visual Preview</span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleDeployContent('visual')}
                    disabled={isDeploying}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full font-black uppercase text-[10px] tracking-widest transition-all ${visualDeployedUrl ? 'bg-green-600 text-white' : 'bg-black text-white hover:scale-105'}`}
                  >
                    {isDeploying ? <Loader2 size={14} className="animate-spin" /> : visualDeployedUrl ? <><Share2 size={14}/> Share Visual</> : <><Share2 size={14} /> Deploy & Share</>}
                  </button>
                  <button onClick={() => { setVisualHtml(null); setIsVisualGenerated(false); }} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><X size={20} /></button>
                </div>
              </div>
              <div className="w-full h-[600px] border-4 border-black rounded-[3rem] overflow-hidden bg-white shadow-2xl">
                <iframe srcDoc={visualHtml} className="w-full h-full border-none" title="Interactive Visual" />
              </div>
            </div>
          )}

          {/* META RESULTS */}
          {showMetaResults && metadata && (
            <div ref={metaRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pt-12 border-t border-gray-100">
              <div className="lg:col-span-12 mb-2">
                <div className="flex items-center gap-2 text-green-600">
                  <PenTool size={18} />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em]">Optimization Results</span>
                </div>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 relative group">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Viral Title</span>
                    <button onClick={() => copyToClipboard(metadata.suggestion.title, 't')} className="p-2 hover:bg-white rounded-xl transition-all">
                      {copiedId === 't' ? <Check size={16} className="text-green-500" /> : <Copy size={16}/>}
                    </button>
                  </div>
                  <h4 className="text-2xl font-black leading-tight tracking-tight">{metadata.suggestion.title}</h4>
                </div>
                <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 relative group">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">SEO Description</span>
                    <button onClick={() => copyToClipboard(metadata.suggestion.description, 'd')} className="p-2 hover:bg-white rounded-xl transition-all">
                      {copiedId === 'd' ? <Check size={16} className="text-green-500" /> : <Copy size={16}/>}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{metadata.suggestion.description}</p>
                </div>
              </div>
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100">
                  <span className="text-[9px] font-black uppercase text-gray-400 mb-6 block tracking-widest">Keywords</span>
                  <div className="flex flex-wrap gap-2">
                    {metadata.primaryKeywords?.map((kw) => (
                      <span key={kw} className="text-[10px] font-black px-4 py-2 bg-white border border-gray-100 rounded-xl uppercase transition-all hover:bg-black hover:text-white cursor-default">{kw}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-black text-white rounded-[2rem] p-8 shadow-xl">
                  <span className="text-[9px] font-black uppercase text-gray-500 mb-6 block tracking-widest">Hashtags</span>
                  <div className="flex flex-wrap gap-2">
                    {metadata.suggestion.hashtags.map((tag) => (
                      <span key={tag} className="text-[10px] font-black px-3 py-1 bg-white/10 rounded-lg hover:bg-white/20 transition-all cursor-default">#{tag.replace('#','')}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* --- RE-IMPLEMENTED SHARE MODAL --- */}
      {isModalOpen && activeShareUrl && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white border-4 border-black p-8 rounded-[3rem] shadow-[12px_12px_0_0_#000] w-full max-w-md animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6">Share {activeShareType}</h3>
            
            <div className="grid grid-cols-4 gap-4 mb-8">
              <a 
                href={`https://wa.me/?text=${encodeURIComponent("Check out this interactive " + activeShareType + "! " + activeShareUrl)}`}
                target="_blank" rel="noreferrer"
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 bg-[#25D366] border-2 border-black rounded-2xl flex items-center justify-center text-white shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                  <Send size={24} />
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">WhatsApp</span>
              </a>

              <a 
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(activeShareUrl)}&text=${encodeURIComponent("Check this " + activeShareType + " out!")}`}
                target="_blank" rel="noreferrer"
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 bg-black border-2 border-black rounded-2xl flex items-center justify-center text-white shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                  <span className="font-black text-xl">X</span>
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">Twitter</span>
              </a>

              <a 
                href={`mailto:?subject=Interactive ${activeShareType}&body=${encodeURIComponent("View here: " + activeShareUrl)}`}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 bg-yellow-400 border-2 border-black rounded-2xl flex items-center justify-center text-black shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                  <ExternalLink size={24} />
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">Email</span>
              </a>

              <button 
                onClick={() => copyToClipboard(activeShareUrl, "modal")}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 bg-gray-100 border-2 border-black rounded-2xl flex items-center justify-center text-black shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                  {copiedId === "modal" ? <Check size={24} className="text-green-600" /> : <Copy size={24} />}
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">{copiedId === "modal" ? "Done" : "Copy"}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 p-4 bg-gray-50 border-2 border-black rounded-2xl">
              <input 
                readOnly 
                value={activeShareUrl} 
                className="bg-transparent flex-1 text-xs font-bold px-2 outline-none truncate"
              />
              <button 
                onClick={() => copyToClipboard(activeShareUrl, "modal")}
                className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                {copiedId === "modal" ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}