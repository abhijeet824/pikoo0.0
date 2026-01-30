"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  Share2, 
  BrainCircuit, 
  MousePointer2,
  RefreshCcw,
  Image as ImageIcon,
  Check
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const INTERNAL_SIZE = 512;
const MIN_CELL = 4;
const MAX_DEPTH = Math.log2(INTERNAL_SIZE / MIN_CELL) | 0;
const SEG_STEP = 4;

export default function DotRevealPage() {
  const [isGameReady, setIsGameReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const treeRef = useRef<any>(null);
  const imgDataRef = useRef<ImageData | null>(null);
  const pointerDownRef = useRef(false);
  const prevPosRef = useRef<{x: number, y: number} | null>(null);
  const dirtyRef = useRef(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
    setTimeout(() => document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' }), 100);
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

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white">
      <Header />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-32">
        
        {/* HERO SECTION */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-6">
            <BrainCircuit size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Instant Game Generator</span>
          </div>
          <h1 className="text-7xl font-black tracking-tighter uppercase mb-4">Dot <span className="text-gray-200">Reveal.</span></h1>
          <p className="text-sm font-bold text-gray-400">UPLOAD A PHOTO. REVEAL THE MAGIC.</p>
        </div>

        {/* UPLOAD BOX */}
        {!isGameReady ? (
          <div className="relative group max-w-xl mx-auto">
            <label className="flex flex-col items-center justify-center border-4 border-dashed border-gray-100 rounded-[3rem] p-20 cursor-pointer hover:border-black transition-all group-hover:bg-gray-50">
              <Upload size={48} className="mb-4 text-gray-200 group-hover:text-black transition-colors" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Drop or click to upload</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>
          </div>
        ) : (
          <div id="game" className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
            <div className="relative p-3 bg-white border border-gray-100 shadow-2xl rounded-[3rem]">
              <canvas 
                ref={canvasRef} 
                width={INTERNAL_SIZE} height={INTERNAL_SIZE}
                onPointerDown={handlePointer} onPointerMove={handlePointer} onPointerUp={() => pointerDownRef.current = false}
                className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-[2.5rem] cursor-crosshair touch-none"
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4 mt-12">
              {/* <button 
                onClick={handleShare}
                className="flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-lg"
              >
                {copied ? <><Check size={14} /> Link Copied</> : <><Share2 size={14} /> Deploy</>}
              </button> */}
              
              <button 
                onClick={() => setIsGameReady(false)}
                className="flex items-center gap-2 px-8 py-4 bg-gray-100 text-black rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gray-200 transition-all"
              >
                <RefreshCcw size={14} /> New Image
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}