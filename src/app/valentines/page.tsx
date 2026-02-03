"use client";

import React, { useState, useEffect, useRef } from "react";
import { Heart, Upload, Share2, User, Sparkles, Smartphone, Music, Loader2, X, Send, ExternalLink, Check, Copy, AlertCircle } from "lucide-react";
import { uploadToS3Action } from "./upload";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ValentineGenerator() {
  const [girlName, setGirlName] = useState("");
  const [customMsg, setCustomMsg] = useState("Will you be my Valentine?");
  const [bgMusic, setBgMusic] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  
  // Deployment States
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Helper: Generates the HTML with injected config
  const getFinalHtml = async (forDeployment = false) => {
    const res = await fetch('/valentine/index.html');
    const html = await res.text();

    const config = {
      girlName: girlName || 'Princess',
      mainQuestion: customMsg,
      yesMessage: "I knew you'd say Yes! ❤️",
      subMessage: "You've made me the happiest person alive.",
      // If deploying, we assume the image will be named 'image.jpg' in the same folder
      couplePhoto: forDeployment ? "image.jpg" : (imagePreview || ''),
      bgMusic: bgMusic,
      heartColor: "#ff0044",
      celebrationColor: "#FFD700"
    };

    const injection = `
      <script>
        window.previewConfig = ${JSON.stringify(config)};
      </script>
    `;

    return html.replace('<script type="module">', injection + '<script type="module">');
  };

  const updatePreview = async () => {
    try {
      const finalHtml = await getFinalHtml(false);
      if (iframeRef.current) {
        iframeRef.current.srcdoc = finalHtml;
      }
    } catch (e) {
      console.error("Preview failed", e);
    }
  };

  useEffect(() => {
    const timer = setTimeout(updatePreview, 600);
    return () => clearTimeout(timer);
  }, [girlName, customMsg, bgMusic, imagePreview]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSourceFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDeploy = async () => {
    if (!sourceFile) {
      setErrorMessage("Please upload a photo first!");
      return;
    }
    
    setIsDeploying(true);
    setErrorMessage(null);

    try {
      // 1. Prepare the "baked" HTML for S3
      const finalHtml = await getFinalHtml(true);
      
      // 2. Convert image to ArrayBuffer
      const arrayBuffer = await sourceFile.arrayBuffer();
      
      // 3. Upload (Using your existing Server Action)
      // Note: We change the path to 'valentine-cards' to keep it organized
      const result = await uploadToS3Action(arrayBuffer, sourceFile.type, finalHtml);

      if (result?.error) throw new Error(result.error);

      // 4. Find the index.html URL from response
      const indexFile = result.files.find((f: any) => f.original_name === "index.html");
      if (indexFile?.url) {
        setDeployedUrl(indexFile.url);
        setIsModalOpen(true);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to create your link.");
    } finally {
      setIsDeploying(false);
    }
  };

  const copyToClipboard = () => {
    if (deployedUrl) {
      navigator.clipboard.writeText(deployedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans p-4 md:p-8">
       <Header />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 pt-10">
        
        {/* SETTINGS */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Valentine <span className="text-pink-500">Card.</span></h1>
          
          {errorMessage && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-[10px] font-black uppercase">
              <AlertCircle size={14} /> {errorMessage}
            </div>
          )}

          <div className="space-y-4">
            <div className="relative border-2 border-black rounded-2xl p-4 shadow-[5px_5px_0_0_#000]">
              <span className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-black uppercase">Valentine's Name</span>
              <div className="flex items-center gap-3"><User size={18} /><input value={girlName} onChange={(e) => setGirlName(e.target.value)} placeholder="Princess" className="w-full outline-none font-bold" /></div>
            </div>

            <div className="relative border-2 border-black rounded-2xl p-4 shadow-[5px_5px_0_0_#000]">
              <span className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-black uppercase">The Big Question</span>
              <div className="flex items-center gap-3"><Sparkles size={18} /><input value={customMsg} onChange={(e) => setCustomMsg(e.target.value)} placeholder="Will you be my Valentine?" className="w-full outline-none font-bold" /></div>
            </div>

            <div className="relative border-2 border-black rounded-2xl p-4 shadow-[5px_5px_0_0_#000]">
              <span className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-black uppercase">YouTube Link</span>
              <div className="flex items-center gap-3"><Music size={18} /><input value={bgMusic} onChange={(e) => setBgMusic(e.target.value)} placeholder="Paste link here..." className="w-full outline-none font-bold text-xs" /></div>
            </div>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-black rounded-2xl p-8 cursor-pointer hover:bg-pink-50 transition-all group">
              {imagePreview ? <img src={imagePreview} className="w-20 h-20 object-cover rounded-xl border-2 border-black mb-2 shadow-[3px_3px_0_0_#000]" /> : <Upload size={32} className="mb-2 text-gray-300 group-hover:text-black" />}
              <span className="text-[10px] font-black uppercase tracking-widest">Upload Photo</span>
              <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
            </label>

            <button 
              onClick={handleDeploy}
              disabled={isDeploying}
              className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest hover:bg-pink-600 hover:shadow-[7px_7px_0_0_#000] active:translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isDeploying ? <Loader2 className="animate-spin" /> : <><Share2 size={18} /> Create & Deploy</>}
            </button>
          </div>
        </div>

        {/* PREVIEW */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center bg-gray-50 rounded-[3rem] p-6 border-2 border-dashed border-gray-200">
          <div className="relative w-full max-w-[300px] aspect-[9/19] bg-black rounded-[2.8rem] border-[10px] border-black shadow-2xl overflow-hidden ring-4 ring-white">
            <iframe ref={iframeRef} className="w-full h-full border-none" sandbox="allow-scripts allow-same-origin allow-forms allow-presentation" allow="autoplay; encrypted-media" />
            <div className="absolute top-0 inset-x-0 h-6 flex justify-center"><div className="w-20 h-4 bg-black rounded-b-xl" /></div>
          </div>
        </div>
      </div>

      {/* SHARE MODAL (Pasted from your Dot Reveal code) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white border-4 border-black p-8 rounded-[3rem] shadow-[12px_12px_0_0_#000] w-full max-w-md animate-in zoom-in-95 duration-200">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 text-pink-500">Card is Live!</h3>
              <div className="grid grid-cols-4 gap-4 mb-8">
                          <a 
                            href={`https://wa.me/?text=${encodeURIComponent(deployedUrl || "")}`}
                            target="_blank" rel="noreferrer"
                            className="flex flex-col items-center gap-2 group"
                          >
                            <div className="w-14 h-14 bg-[#25D366] border-2 border-black rounded-2xl flex items-center justify-center text-white shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                              <Send size={24} />
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-tighter">WhatsApp</span>
                          </a>
            
                          <a 
                            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(deployedUrl || "")}`}
                            target="_blank" rel="noreferrer"
                            className="flex flex-col items-center gap-2 group"
                          >
                            <div className="w-14 h-14 bg-black border-2 border-black rounded-2xl flex items-center justify-center text-white shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                              <span className="font-black text-xl">X</span>
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-tighter">Twitter</span>
                          </a>
            
                          <a 
                            href={`mailto:?body=${encodeURIComponent(deployedUrl || "")}`}
                            className="flex flex-col items-center gap-2 group"
                          >
                            <div className="w-14 h-14 bg-yellow-400 border-2 border-black rounded-2xl flex items-center justify-center text-black shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                              <ExternalLink size={24} />
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-tighter">Email</span>
                          </a>
            
                          <button 
                            onClick={copyToClipboard}
                            className="flex flex-col items-center gap-2 group"
                          >
                            <div className="w-14 h-14 bg-gray-100 border-2 border-black rounded-2xl flex items-center justify-center text-black shadow-[4px_4px_0_0_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                              {copied ? <Check size={24} className="text-green-600" /> : <Copy size={24} />}
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-tighter">{copied ? "Done" : "Copy"}</span>
                          </button>
                        </div>
            <div className="flex items-center gap-2 p-4 bg-gray-50 border-2 border-black rounded-2xl">
              <input readOnly value={deployedUrl || ""} className="bg-transparent flex-1 text-xs font-bold px-2 outline-none truncate" />
              <button onClick={copyToClipboard} className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-gray-800">{copied ? "Copied!" : "Copy"}</button>
            </div>
          </div>
        </div>
      )}

    
 
    </div>
    
  );
}