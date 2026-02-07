"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type MenuItem = { label: string; href: string };

function HoverDropdown({
  label,
  items,
}: {
  label: string;
  items: MenuItem[];
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const openNow = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      {/* Trigger */}
      <button
        className="flex items-center gap-1 text-gray-700 font-medium hover:text-black transition py-3"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
      >
        <span>{label}</span>

        {/* Lucide icon instead of SVG */}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Panel */}
      <div
        className={`absolute right-0 top-full z-50 pt-2 ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="w-[280px] px-2 py-3 bg-[#F5F5F5] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] rounded-[10px] outline outline-[0.04px] outline-[#404040] flex flex-col gap-2">
          {items.map((it) => (
            <Link
              key={it.label}
              href={it.href}
              className="px-3 py-2 rounded-md text-[#404040] hover:bg-white/70 transition"
            >
              {it.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PikooNavbar() {
  return (
    <header className="bg-white border-b border-gray-200 relative z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="py-3">
          <Link href="/" className="text-black text-2xl font-bold">
            Pikoo
          </Link>
        </div>

        {/* Right side */}
        <nav className="flex items-center gap-6">
          <HoverDropdown
            label="For Creators"
            items={[
              { label: "Description Generator", href: "/video-to-interactive" },
              { label: "Hooks Generator", href: "/hooks-finder" },
            ]}
          />

          <HoverDropdown
            label="For Game Developers"
            items={[
              { label: "Game Generator", href: "/ai-game-creator" },
              { label: "Dots to Image Make", href: "/photo-to-game" },
              { label: "Game Design Document Maker", href: "/game-designer" },
            ]}
          />

          <Link
            href="/login"
            className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900 transition"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
