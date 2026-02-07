// app/components/GameGeneratorCenter.tsx (or components/GameGeneratorCenter.tsx)
"use client";

import { Send, Sparkles } from "lucide-react";

type Props = {
  value?: string;
  onChange?: (v: string) => void;
  onSubmit?: () => void;
};

export default function GameGeneratorCenter({
  value = "",
  onChange,
  onSubmit,
}: Props) {
  return (
    <section className="flex flex-col items-center justify-center w-full min-h-[calc(100vh-64px)] px-4">
      <div className="w-full max-w-[800px] flex flex-col items-center gap-4">
        <h1 className="text-center text-black text-4xl md:text-5xl font-bold tracking-[0.4px] leading-tight">
          Game Generator
        </h1>

        <p className="text-center text-[#525252] text-base leading-6 max-w-[799px]">
          Write your idea of a simple, single player, 2D game. Answer a few simple
          questions. And your playable shareable game will be ready in minutes.
        </p>

        {/* Input row */}
        <div className="w-full p-[9px] rounded-2xl border border-[#E5E5E5] flex items-center justify-between gap-3 bg-white">
          <input
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder="What game do you want to make?"
            className="w-full h-12 px-2 text-base text-black placeholder:text-[#737373] outline-none bg-transparent"
          />

          <button
            type="button"
            onClick={onSubmit}
            className="w-9 h-9 rounded-[10px] bg-[#E5E5E5] flex items-center justify-center hover:bg-[#dcdcdc] transition"
            aria-label="Generate"
          >
            <Send className="w-5 h-5 text-[#A1A1A1]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
