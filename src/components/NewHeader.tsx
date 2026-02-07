"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

type MenuItem = { label: string; href: string };

const SIDEBAR_WIDTH = 205; // matches Sidebar width
const SIDEBAR_OUTER_PX = 8; // px-2 => 8px
const SIDEBAR_ITEM_PX = 10; // px-[10px] => 10px
const ALIGN_LEFT = SIDEBAR_OUTER_PX + SIDEBAR_ITEM_PX; // icon start x
const ALIGN_RIGHT = ALIGN_LEFT; // same right padding requested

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
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={closeSoon}
    >
      <button
        className="flex items-center gap-1 text-gray-700 font-medium hover:text-black transition py-3"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)} // helps on touch devices
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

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
              onClick={() => setOpen(false)}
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
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="bg-white  relative z-50">
      {/* Desktop (lg+) layout aligns with Sidebar column */}
      <div
        className="hidden lg:grid items-center"
        style={{ gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr` }}
      >
        {/* Left: Logo aligned to Sidebar icon start */}
        <div className="h-14 flex items-center">
          <div style={{ paddingLeft: ALIGN_LEFT }}>
            <Link href="/" className="text-black text-2xl font-bold">
              Pikoo
            </Link>
          </div>
        </div>

        {/* Right: Nav with matching right padding */}
        <div className="h-14 flex items-center justify-end">
          <nav
            className="flex items-center gap-6"
            style={{ paddingRight: ALIGN_RIGHT }}
          >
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
      </div>

      {/* Mobile / Tablet */}
      <div className="lg:hidden">
        <div className="h-14 px-4 flex items-center justify-between">
          <Link href="/" className="text-black text-xl font-bold">
            Pikoo
          </Link>

          <button
            type="button"
            className="p-2 rounded-md hover:bg-gray-100 transition"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-gray-200 px-4 py-3">
            <div className="flex flex-col gap-2">
              <div className="py-2 font-semibold text-gray-900">For Creators</div>
              <Link className="py-2 text-gray-700" href="/video-to-interactive">
                Description Generator
              </Link>
              <Link className="py-2 text-gray-700" href="/hooks-finder">
                Hooks Generator
              </Link>

              <div className="pt-3 pb-2 font-semibold text-gray-900">
                For Game Developers
              </div>
              <Link className="py-2 text-gray-700" href="/ai-game-creator">
                Game Generator
              </Link>
              <Link className="py-2 text-gray-700" href="/photo-to-game">
                Dots to Image Make
              </Link>
              <Link className="py-2 text-gray-700" href="/game-designer">
                Game Design Document Maker
              </Link>

              <Link
                href="/login"
                className="mt-3 bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900 transition inline-flex justify-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
