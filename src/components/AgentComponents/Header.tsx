"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Menu, User, LogOut, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type MenuItem = { label: string; href: string };

const SIDEBAR_WIDTH = 205;
const SIDEBAR_OUTER_PX = 8;
const SIDEBAR_ITEM_PX = 10;
const ALIGN_LEFT = SIDEBAR_OUTER_PX + SIDEBAR_ITEM_PX;
const ALIGN_RIGHT = ALIGN_LEFT;

/* ---------------- Desktop Dropdown (UNCHANGED) ---------------- */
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
        className="flex items-center gap-1 text-gray-700 font-medium hover:text-black transition py-3"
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
        <div className="w-[280px] px-2 py-3 bg-[#F5F5F5] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] rounded-[10px] outline outline-[#404040] flex flex-col gap-2">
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

/* ---------------- Mobile Accordion ---------------- */
function MobileDropdown({
  label,
  items,
}: {
  label: string;
  items: MenuItem[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-3 text-left font-medium text-gray-800"
      >
        {label}
        <ChevronDown
          size={18}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="pl-4 pb-3 flex flex-col gap-2">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-gray-600 hover:text-black transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- User Menu (Desktop Only Unchanged) ---------------- */
function UserMenu() {
  const { user, isAuthenticated, signOutUser } = useAuth();
  const [open, setOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <Link
        href="/login"
        className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900 transition"
      >
        Sign Up
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition"
        onClick={() => setOpen(!open)}
      >
        <User size={18} />
        <span className="text-sm font-medium">
          {user?.displayName || user?.email}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-[200px] px-2 py-3 bg-[#F5F5F5] shadow-lg rounded-[10px] outline outline-[#404040]">
          <button
            onClick={signOutUser}
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/70 transition w-full text-left"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- MAIN NAVBAR ---------------- */
export default function PikooNavbar() {
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* ---------------- Desktop (UNCHANGED) ---------------- */}
      <div
        className="hidden lg:grid items-center"
        style={{ gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr` }}
      >
        <div className="h-14 flex items-center">
          <div style={{ paddingLeft: ALIGN_LEFT }}>
            <Link href="/" className="text-black text-2xl font-bold">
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

      {/* ---------------- Mobile ---------------- */}
      <div className="lg:hidden">
        <div className="h-14 px-3 flex items-center bg-white">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-md hover:bg-gray-100 transition"
          >
            <Menu size={22} className="text-black" />
          </button>

          <div className="flex-1 flex justify-center">
            <Link href="/" className="text-black text-xl font-bold">
              Pikoo
            </Link>
          </div>

          {/* <div className="p-2 rounded-md bg-black">
            <User size={22} className="text-white" />
          </div> */}
        </div>

        {/* Mobile Slide Panel */}
        {mobileOpen && (
          <div className="fixed inset-0 bg-black/30 z-50">
            <div className="bg-white w-[85%] max-w-[320px] h-full p-5 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold">Menu</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              <MobileDropdown
                label="For Creators"
                items={[
                  { label: "Quiz Generator", href: "/ai-quiz-generator" },
                  { label: "Hooks Finder", href: "/ai-hooks-finder" },
                   { label: "Explainer Maker", href: "/ai-explainer-maker" },
                ]}
              />

              <MobileDropdown
                label="For Game Developers"
                items={[
                  { label: "Game Generator", href: "/ai-game-creator" },
                  { label: "Dots to Image Make", href: "/photo-to-game" },
                  { label: "Game Design Document Maker", href: "/ai-game-designer" },
                ]}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
