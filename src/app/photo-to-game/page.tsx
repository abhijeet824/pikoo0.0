"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  Share2, 
  BrainCircuit, 
  RefreshCcw,
  Check,
  Loader2,
  ExternalLink
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// import { uploadToS3Action } from "./upload"; // Keep your existing import

const INTERNAL_SIZE = 512;
const MIN_CELL = 4;
const MAX_DEPTH = Math.log2(INTERNAL_SIZE / MIN_CELL) | 0;

export default function DotRevealPage() {
  const [isGameReady, setIsGameReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const treeRef = useRef<any>(null);
  const imgDataRef = useRef<ImageData | null>(null);
  const pointerDownRef = useRef(false);
  const dirtyRef = useRef(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
    // REMOVED: scrollIntoView line to prevent unwanted jumping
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
            const r = (node.size / 2) * 0.96 * (1 - Math.pow(1 - t, 3));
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
    // ... rest of your existing handleShare logic ...
    setIsDeploying(false);
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white flex flex-col">
      <Header />
      
      {/* Reduced padding-top from pt-32 to pt-24 to keep things higher on the screen */}
      <main className="flex-grow max-w-5xl mx-auto px-4 pt-24 pb-12 w-full flex flex-col items-center">
        
        {/* Header section remains simple and compact */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-4">
            <BrainCircuit size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Instant Game Generator</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-2">
            Dot <span className="text-gray-200">Reveal.</span>
          </h1>
        </div>

        {!isGameReady ? (
          <div className="w-full max-w-xl">
            <label className="flex flex-col items-center justify-center border-4 border-dashed border-gray-100 rounded-[3rem] p-12 md:p-20 cursor-pointer hover:border-black transition-all group-hover:bg-gray-50">
              <Upload size={48} className="mb-4 text-gray-200 group-hover:text-black transition-colors" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Drop or click to upload</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>
          </div>
        ) : (
          <div id="game" className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
            {/* The Wrapper: 
                - Uses max-h-[70vh] to ensure it never exceeds most of the screen height.
                - Uses aspect-square to keep the canvas perfectly round/square.
            */}
            <div className="relative p-2 md:p-4 bg-white border border-gray-100 shadow-2xl rounded-[2rem] md:rounded-[3rem] w-full max-w-[min(90vw,600px)] aspect-square overflow-hidden">
              <canvas 
                ref={canvasRef} 
                width={INTERNAL_SIZE} height={INTERNAL_SIZE}
                onPointerDown={handlePointer} 
                onPointerMove={handlePointer} 
                onPointerUp={() => pointerDownRef.current = false}
                className="w-full h-full rounded-[1.5rem] md:rounded-[2.5rem] cursor-crosshair touch-none"
              />
            </div>

            {/* Controls Section */}
            <div className="flex flex-col items-center gap-4 mt-8 w-full">
              <div className="flex flex-wrap justify-center gap-3">
                {/* <button 
                  onClick={handleShare}
                  disabled={isDeploying}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-black text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-lg disabled:opacity-50"
                >
                  {isDeploying ? <Loader2 size={14} className="animate-spin" /> : copied ? <><Check size={14} /> Copied</> : <><Share2 size={14} /> Share</>}
                </button> */}
                
                <button 
                  onClick={() => { setIsGameReady(false); setDeployedUrl(null); }}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-black rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gray-200 transition-all"
                >
                  <RefreshCcw size={14} /> New
                </button>
              </div>

              {deployedUrl && (
                <div className="mt-2 p-4 bg-green-50 rounded-2xl border border-green-100 text-center">
                   <a href={deployedUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold text-black hover:underline">
                    View Live <ExternalLink size={12} />
                   </a>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}