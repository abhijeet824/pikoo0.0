"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Menu, User, LogOut, X } from "lucide-react";

import UserMenu from "./UserMenu";

type MenuItem = { label: string; href: string };

const SIDEBAR_WIDTH = 205;
const SIDEBAR_OUTER_PX = 8;
const SIDEBAR_ITEM_PX = 10;
const ALIGN_LEFT = SIDEBAR_OUTER_PX + SIDEBAR_ITEM_PX;
const ALIGN_RIGHT = ALIGN_LEFT;

/* ---------------- Desktop Dropdown ---------------- */
function HoverDropdown({ label, items }: { label: string; items: MenuItem[] }) {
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
        className="flex items-center gap-1 text-neutral-700 font-medium hover:text-neutral-900 transition-colors py-3"
        type="button"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute right-0 top-full z-50 pt-2 ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="w-[280px] px-2 py-3 bg-white border border-neutral-200 shadow-xl rounded-xl flex flex-col gap-2">
          {items.map((it) => (
            <Link
              key={it.label}
              href={it.href}
              className="px-3 py-2 rounded-lg text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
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



/* ---------------- MAIN NAVBAR ---------------- */
export default function PikooNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      {/* Desktop */}
      <div
        className="hidden lg:grid items-center"
        style={{ gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr` }}
      >
        <div className="h-14 flex items-center">
          <div style={{ paddingLeft: ALIGN_LEFT }}>
            <Link href="/" className="text-neutral-900 text-2xl font-bold">
              Pikoo
            </Link>
          </div>
        </div>

        <div className="h-14 flex items-center justify-end">
          <nav
            className="flex items-center gap-6"
            style={{ paddingRight: ALIGN_RIGHT }}
          >
            <HoverDropdown
              label="For Creators"
              items={[
                { label: "Quiz Generator", href: "/ai-quiz-generator" },
                { label: "Hooks Finder", href: "/ai-hooks-finder" },
                { label: "Explainer Maker", href: "/ai-explainer-maker" },
              ]}
            />

            <HoverDropdown
              label="For Game Developers"
              items={[
                { label: "Game Generator", href: "/ai-game-creator" },
                { label: "Dots to Image Make", href: "/photo-to-game" },
                { label: "Game Design Document Maker", href: "/ai-game-designer" },
              ]}
            />

            <UserMenu />
          </nav>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <div className="h-14 px-3 flex items-center bg-white">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-md hover:bg-neutral-100 transition-colors"
          >
            <Menu size={22} className="text-neutral-900" />
          </button>

          <div className="flex-1 flex justify-center">
            <Link href="/" className="text-neutral-900 text-xl font-bold">
              Pikoo
            </Link>
          </div>
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 bg-black/30 z-50">
            <div className="bg-white w-[85%] max-w-[320px] h-full p-5 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold text-neutral-900">
                  Menu
                </span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={22} className="text-neutral-800" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
