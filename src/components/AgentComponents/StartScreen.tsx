// StartScreen.tsx
"use client";

import * as React from "react";
import { Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  input: string;
  setInput: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;

  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  placeholder?: string;

  ctaLabel?: string;
  children?: React.ReactNode;
};

export default function StartScreen({
  input,
  setInput,
  onSubmit,
  isLoading,

  title = "Game Generator",
  subtitle = (
    <>
      Write your idea of a simple, single player, 2D game. Answer a few simple
      questions. And your playable shareable game will be ready in minutes.
    </>
  ),
  placeholder = "What game do you want to make?",
  ctaLabel = "Generate",

  children,
}: Props) {
  const hasText = input.trim().length > 0;

  return (
    <section className="flex-1 min-h-[100svh] flex flex-col justify-center items-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-[900px] flex flex-col items-center gap-6 md:gap-4 -translate-y-6 md:translate-y-0"
      >
        {/* Title */}
        <h1 className="text-center text-black text-2xl sm:text-3xl md:text-5xl font-bold tracking-[0.4px] leading-tight">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-center text-[#525252] text-sm sm:text-base leading-6 max-w-[600px] md:max-w-[799px]">
          {subtitle}
        </p>

        {children ? (
          <div className="w-full max-w-[600px] md:max-w-[799px]">
            {children}
          </div>
        ) : null}

        {/* Input Form */}
        <form
          onSubmit={onSubmit}
          className="w-full max-w-[600px] md:max-w-[800px] rounded-2xl border border-[#E5E5E5] bg-white shadow-sm"
        >
          <div className="relative px-4 py-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = "0px";
                const linePx = 24;
                const max = 5 * linePx;
                el.style.height = Math.min(el.scrollHeight, max) + "px";
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  (e.currentTarget.form as HTMLFormElement | null)?.requestSubmit();
                }
              }}
              placeholder={placeholder}
              rows={1}
              className={[
                "w-full bg-transparent outline-none resize-none",
                "text-base text-black placeholder:text-[#737373]",
                "leading-6",
                "min-h-[52px]",
                "max-h-[120px] overflow-y-auto",
                "pr-14",
              ].join(" ")}
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!hasText || isLoading}
              className={[
                "absolute right-3 bottom-3",
                "w-10 h-10 rounded-xl flex items-center justify-center transition",
                hasText && !isLoading
                  ? "bg-black hover:bg-black/90"
                  : "bg-[#E5E5E5] cursor-not-allowed",
              ].join(" ")}
              aria-label={ctaLabel}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              ) : (
                <Send
                  className={[
                    "w-5 h-5 transition",
                    hasText && !isLoading
                      ? "text-white"
                      : "text-[#A1A1A1]",
                  ].join(" ")}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
