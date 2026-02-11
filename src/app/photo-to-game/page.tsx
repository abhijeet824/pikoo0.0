"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  Share2, 
  BrainCircuit, 
  RefreshCcw,
  Check,
  Loader2,
  ExternalLink,
  Copy,
  X,
  Send,
  AlertCircle
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { uploadToS3Action } from "./upload";
import NewHeader from "@/components/AgentComponents/NewHeader";

const INTERNAL_SIZE = 512;
const MIN_CELL = 2; 
const MAX_DEPTH = Math.log2(INTERNAL_SIZE / MIN_CELL) | 0;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

export default function DotRevealPage() {
  const [isGameReady, setIsGameReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const treeRef = useRef<any>(null);
  const imgDataRef = useRef<ImageData | null>(null);
  const pointerDownRef = useRef(false);
  const dirtyRef = useRef(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMessage("Only JPG or PNG files are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("File is too large. Keep it under 5MB.");
      return;
    }

    setSourceFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => setupGame(img);
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const setupGame = (image: HTMLImageElement) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = INTERNAL_SIZE;
    offscreen.height = INTERNAL_SIZE;
    const oCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!oCtx) return;

    const s = Math.min(image.width, image.height);
    oCtx.drawImage(image, (image.width - s) / 2, (image.height - s) / 2, s, s, 0, 0, INTERNAL_SIZE, INTERNAL_SIZE);
    imgDataRef.current = oCtx.getImageData(0, 0, INTERNAL_SIZE, INTERNAL_SIZE);

    const makeNode = (x: number, y: number, size: number, depth: number): any => {
      const px = Math.max(0, Math.min(INTERNAL_SIZE - 1, (x + size / 2) | 0));
      const py = Math.max(0, Math.min(INTERNAL_SIZE - 1, (y + size / 2) | 0));
      const i = (py * INTERNAL_SIZE + px) * 4;
      const d = imgDataRef.current!.data;
      return {
        x, y, size, depth, color: [d[i], d[i + 1], d[i + 2]],
        children: null,
        spawnAt: performance.now(),
        isSplitable() { return this.depth < MAX_DEPTH && !this.children; },
        split() {
          const half = this.size / 2;
          this.children = [
            makeNode(this.x, this.y, half, this.depth + 1),
            makeNode(this.x + half, this.y, half, this.depth + 1),
            makeNode(this.x, this.y + half, half, this.depth + 1),
            makeNode(this.x + half, this.y + half, half, this.depth + 1)
          ];
        }
      };
    };

    treeRef.current = makeNode(0, 0, INTERNAL_SIZE, 0);
    setIsGameReady(true);
    dirtyRef.current = true;
  };

  useEffect(() => {
    if (!isGameReady || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d", { alpha: false })!;
    let frame: number;
    const render = () => {
      if (dirtyRef.current) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, INTERNAL_SIZE, INTERNAL_SIZE);
        const draw = (node: any) => {
          if (node.children) node.children.forEach(draw);
          else {
            const t = Math.min(1, (performance.now() - node.spawnAt) / 150);
            const r = (node.size / 2) * 1.05 * (1 - Math.pow(1 - t, 3));
            ctx.beginPath();
            ctx.arc(node.x + node.size / 2, node.y + node.size / 2, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgb(${node.color[0]},${node.color[1]},${node.color[2]})`;
            ctx.fill();
          }
        };
        draw(treeRef.current);
        dirtyRef.current = false;
      }
      frame = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(frame);
  }, [isGameReady]);

  const handlePointer = (e: React.PointerEvent) => {
    if (!isGameReady || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * INTERNAL_SIZE;
    const y = ((e.clientY - rect.top) / rect.height) * INTERNAL_SIZE;
    if (e.type === "pointerdown") pointerDownRef.current = true;
    if (e.pointerType === "mouse" || pointerDownRef.current) {
      const leafAt = (node: any, px: number, py: number): any => {
        if (!node.children) return node;
        const h = node.size / 2;
        return leafAt(node.children[(py < node.y + h ? 0 : 2) + (px < node.x + h ? 0 : 1)], px, py);
      };
      const node = leafAt(treeRef.current, x, y);
      if (node?.isSplitable()) { node.split(); dirtyRef.current = true; }
    }
  };

  const handleShare = async () => {
    if (!sourceFile) return;
    setIsDeploying(true);
    setErrorMessage(null);

    try {
      const htmlRes = await fetch('/index.html');
      const htmlText = await htmlRes.text();
      const arrayBuffer = await sourceFile.arrayBuffer();
      const result = await uploadToS3Action(arrayBuffer, sourceFile.type, htmlText);

      if (result?.error) throw new Error(result.error);

      const indexFile = result.files.find((f: any) => f.original_name === "index.html");
      const url = indexFile?.url;
      
      if (url) {
        setDeployedUrl(url);
        
        // Native Share (Clean URL only)
        if (navigator.share) {
          try {
            await navigator.share({
              url: url, // Only share the link, no extra text
            });
          } catch (err) {
            setIsModalOpen(true);
          }
        } else {
          setIsModalOpen(true);
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Upload failed. Please try again.");
    } finally {
      setIsDeploying(false);
    }
  };

  const copyToClipboard = () => {
    if (deployedUrl) {
      navigator.clipboard.writeText(deployedUrl.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white flex flex-col">
      <NewHeader />
      <main className="flex-grow max-w-4xl mx-auto px-6 pt-24 pb-12 w-full flex flex-col items-center">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-4">
            <BrainCircuit size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Instant Game Generator</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-2">
            Dot <span className="text-gray-200">Reveal.</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Upload a photo. Reveal the magic.</p>
        </div>

        {!isGameReady ? (
          <div className="w-full max-w-xl">
            {errorMessage && (
              <div className="mb-4 flex items-center gap-2 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-in slide-in-from-top-2">
                <AlertCircle size={14} />
                {errorMessage}
              </div>
            )}
            <label className="flex flex-col items-center justify-center border-4 border-dashed border-gray-100 rounded-[3rem] p-12 md:p-20 cursor-pointer hover:border-black transition-all group-hover:bg-gray-50">
              <Upload size={48} className="mb-4 text-gray-200 group-hover:text-black transition-colors" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Upload(Max 5MB)</span>
              <input type="file" className="hidden" accept=".jpg,.jpeg,.png" onChange={handleFileUpload} />
            </label>
          </div>
        ) : (
          <div id="game" className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
            {errorMessage && (
              <div className="mb-4 flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-[9px] font-black uppercase">
                <AlertCircle size={12} /> {errorMessage}
              </div>
            )}
            <div className="relative p-2 md:p-3 bg-white border border-gray-100 shadow-2xl rounded-[2.5rem] md:rounded-[3rem] w-full max-w-[500px] aspect-square">
              <canvas 
                ref={canvasRef} 
                width={INTERNAL_SIZE} height={INTERNAL_SIZE}
                onPointerDown={handlePointer} 
                onPointerMove={handlePointer} 
                onPointerUp={() => pointerDownRef.current = false}
                className="w-full h-full rounded-[2rem] md:rounded-[2.5rem] cursor-crosshair touch-none"
              />
            </div>

            <div className="flex flex-col items-center gap-6 mt-8 w-full">
              <div className="flex gap-4">
                <button 
                  onClick={handleShare}
                  disabled={isDeploying}
                  className="min-w-[160px] flex items-center justify-center gap-2 px-6 py-4 bg-black text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-lg disabled:opacity-50"
                >
                  {isDeploying ? <Loader2 size={14} className="animate-spin" /> : <><Share2 size={14} /> Deploy & Share</>}
                </button>
                <button 
                  onClick={() => { setIsGameReady(false); setDeployedUrl(null); setErrorMessage(null); }}
                  className="flex items-center gap-2 px-6 py-4 bg-gray-100 text-black rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gray-200 transition-all"
                >
                  <RefreshCcw size={14} /> New Image
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* SHARE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white border-4 border-black p-8 rounded-[3rem] shadow-[12px_12px_0_0_#000] w-full max-w-md animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6">Share Link</h3>
            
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
              <input 
                readOnly 
                value={deployedUrl || ""} 
                className="bg-transparent flex-1 text-xs font-bold px-2 outline-none truncate"
              />
              <button 
                onClick={copyToClipboard}
                className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      )}

     
    </div>
  );
}