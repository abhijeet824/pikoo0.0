"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type MenuItem = { label: string; href: string };

const SIDEBAR_WIDTH = 205; // matches Sidebar width
const SIDEBAR_OUTER_PX = 8; // px-2 => 8px
const SIDEBAR_ITEM_PX = 10; // px-[10px] => 10px
const ALIGN_LEFT = SIDEBAR_OUTER_PX + SIDEBAR_ITEM_PX; // icon start x
const ALIGN_RIGHT = ALIGN_LEFT;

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
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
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
        <div className="w-[280px] px-2 py-3 bg-[#F5F5F5] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] rounded-[10px] outline  outline-[#404040] flex flex-col gap-2">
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

function UserMenu() {
  const { user, isAuthenticated, signOutUser } = useAuth();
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
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={closeSoon}
    >
      <button
        className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <User size={18} className="text-gray-700" />
        <span className="text-sm font-medium text-gray-700 max-w-[150px] truncate">
          {user?.displayName || user?.email || "User"}
        </span>
      </button>

      <div
        className={`absolute right-0 top-full z-50 pt-2 ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="w-[200px] px-2 py-3 bg-[#F5F5F5] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] rounded-[10px] outline  outline-[#404040] flex flex-col gap-2">
          <div className="px-3 py-2 text-xs text-gray-500 border-b border-gray-300">
            {user?.email}
          </div>
          <button
            onClick={() => {
              signOutUser();
              setOpen(false);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-[#404040] hover:bg-white/70 transition text-left"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PikooNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, signOutUser } = useAuth();

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ESC to close on mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white">

   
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
                 { label: "Quiz Generator", href: "/ai-quiz-generator" },
                { label: "Hooks Finder", href: "/ai-hooks-finder" },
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

            {/* User Menu with Sign Up / User Info */}
            <UserMenu />
          </nav>
        </div>
      </div>

      {/* Mobile / Tablet */}
      <div className="lg:hidden">
        {/* Top bar: left hamburger (always), center Pikoo, right profile */}
        <div className="h-14 px-3 flex items-center bg-white relative z-70">
          {/* Left */}
          <button
            type="button"
            className="p-2 rounded-md hover:bg-gray-100 transition"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="pikoo-mobile-drawer"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Menu size={22} className="text-black" />
          </button>

          {/* Center */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="text-black text-xl font-bold">
              Pikoo
            </Link>
          </div>

          {/* Right - User Icon */}
          {isAuthenticated ? (
            <button
              className="p-2 rounded-md bg-black"
              aria-label="User menu"
              onClick={() => {/* Could open a mobile user menu */}}
            >
              <User size={22} className="text-white" />
            </button>
          ) : (
            <Link
              href="/login"
              className="p-2 rounded-md bg-black"
              aria-label="Sign in"
            >
              <User size={22} className="text-white" />
            </Link>
          )}
        </div>

        {/* Drawer overlay */}
        <div
          className={`fixed inset-0 z-60 lg:hidden ${
            mobileOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={!mobileOpen}
        >
          {/* Backdrop (starts below the header) */}
          <div
            className={`absolute left-0 right-0 bottom-0 top-14 bg-black/25 transition-opacity duration-200 ${
              mobileOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeMobile}
          />

          {/* Sliding panel (starts below header) */}
          <aside
            id="pikoo-mobile-drawer"
            role="dialog"
            aria-modal="true"
            className={`absolute left-0 top-14 bg-[#F5F5F5] shadow-xl transition-transform duration-200
              w-[78vw] max-w-[320px]
              h-[calc(100vh-56px)]
              ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
            `}
          >
            {/* Full height flex column */}
            <nav className="h-full px-4 py-4 flex flex-col min-h-0">
              {/* Scrollable main section */}
              <div className="flex-1 overflow-y-auto flex flex-col gap-2 min-h-0">
                <Link
                  href="/"
                  className="py-2 text-gray-900 font-semibold"
                  onClick={closeMobile}
                >
                  New Chat
                </Link>

                <div className="pt-3 pb-1 font-semibold text-gray-900">
                  For Creators
                </div>
                <Link
                  className="py-2 text-gray-700"
                  href="/video-to-interactive"
                  onClick={closeMobile}
                >
                  Description Generator
                </Link>
                <Link
                  className="py-2 text-gray-700"
                  href="/hooks-finder"
                  onClick={closeMobile}
                >
                  Hooks Generator
                </Link>

                <div className="pt-4 pb-1 font-semibold text-gray-900">
                  For Game Devs
                </div>
                <Link
                  className="py-2 text-gray-700"
                  href="/ai-game-creator"
                  onClick={closeMobile}
                >
                  Game Generator
                </Link>
                <Link
                  className="py-2 text-gray-700"
                  href="/photo-to-game"
                  onClick={closeMobile}
                >
                  Dots to Image Make
                </Link>
                <Link
                  className="py-2 text-gray-700"
                  href="/game-designer"
                  onClick={closeMobile}
                >
                  Design Doc Generator
                </Link>

                <div className="pt-5 pb-1 font-semibold text-gray-900">
                  Chat History
                </div>
                <Link
                  className="py-2 text-gray-700"
                  href="/history"
                  onClick={closeMobile}
                >
                  View History
                </Link>
              </div>

              {/* Bottom pinned section */}
              <div className="mt-auto pt-4 flex flex-col gap-2">
                {/* User Info if authenticated */}
                {isAuthenticated && user && (
                  <div className="px-3 py-2 bg-white/50 rounded-lg mb-2">
                    <div className="text-xs text-gray-500">Signed in as</div>
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {user.email}
                    </div>
                  </div>
                )}

                <Link
                  className="pt-5 pb-1 font-semibold text-gray-900"
                  href="/book"
                  onClick={closeMobile}
                >
                  Book a call
                </Link>
                <Link
                  className="pt-5 pb-1 font-semibold text-gray-900"
                  href="/explore"
                  onClick={closeMobile}
                >
                  Explore
                </Link>

                {/* Sign Out button if authenticated */}
                {isAuthenticated ? (
                  <button
                    onClick={() => {
                      signOutUser();
                      closeMobile();
                    }}
                    className="mt-2 bg-gray-200 text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition inline-flex items-center justify-center gap-2"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeMobile}
                    className="mt-2 bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900 transition inline-flex justify-center"
                  >
                    Sign Up
                  </Link>
                )}
              </div>
            </nav>
          </aside>
        </div>
      </div>
    </header>
  );
}