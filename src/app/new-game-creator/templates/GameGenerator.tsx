"use client";

import * as React from "react";
import { Send } from "lucide-react";

type Props = {
  input: string;
  setInput: (v: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
};

export default function GameGeneratorCenter({
  input,
  setInput,
  handleSubmit,
  isLoading,
}: Props) {
  const hasText = input.trim().length > 0;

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

        {/* UI SAME: input + send button */}
        <form
          onSubmit={handleSubmit}
          className="w-full p-[9px] rounded-2xl border border-[#E5E5E5] flex items-center justify-between gap-3 bg-white"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                // Let the form submit (works consistently)
                e.preventDefault();
                (e.currentTarget.form as HTMLFormElement | null)?.requestSubmit();
              }
            }}
            placeholder="What game do you want to make?"
            className="w-full h-12 px-2 text-base text-black placeholder:text-[#737373] outline-none bg-transparent"
          />

          <button
            type="submit"
            disabled={!hasText || isLoading}
            className={[
              "w-9 h-9 rounded-[10px] flex items-center justify-center transition",
              hasText && !isLoading
                ? "bg-black hover:bg-black/90"
                : "bg-[#E5E5E5] hover:bg-[#dcdcdc] cursor-not-allowed",
            ].join(" ")}
            aria-label="Generate"
          >
            <Send
              className={[
                "w-5 h-5 transition",
                hasText && !isLoading ? "text-white" : "text-[#A1A1A1]",
              ].join(" ")}
              aria-hidden="true"
            />
          </button>
        </form>
      </div>
    </section>
  );
}
