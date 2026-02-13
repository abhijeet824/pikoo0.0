//components/Header.tsx

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import AuthModal from "./AuthModal";
import { usePathname } from "next/navigation";
import { Gamepad2, Sparkles, ArrowUpRight } from "lucide-react";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, loading } = useAuth();
  const pathname = usePathname();
  
  const excludedRoutes = ["/ai-game-creator"];
  const isExcluded = excludedRoutes.includes(pathname);

  // 1. Auth Modal Logic
  useEffect(() => {
    if (!isExcluded) {
      if (!loading && !user) {
        const timer = setTimeout(() => {
          setShowAuthModal(true);
        }, 120000);

        return () => clearTimeout(timer);
      }
    }
  }, [user, loading, isExcluded]);

  // 2. Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  // 3. Lock body scroll logic
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const NAV_ITEMS = [
    // { label: "Game Builder", href: "/ai-game-creator" },
    { label : "Game Designer" , href : "/game-designer"},
    {label : "Hooks Finder" , href : "/hooks-finder"},
    {label : "Dot Reveal" , href : "/photo-to-game"},
      {label : "Idea to Meta-Data" , href : "/video-to-interactive"}
    // { label: "About us", href: "/about-us" },

  ];

  return (
    <>
      {/* <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      /> */}

      {/* HEADER CONTAINER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-gray-100 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">

          {/* LEFT: LOGO */}
          <Link href="/" className="z-50 relative group">
            <div className="shrink-0 flex items-center transition-transform duration-300 group-hover:scale-105">
              <img
                className="h-8 w-auto md:h-9 object-contain brightness-0"
                src="/logo.png"
                alt="Pikoo Logo"
              />
            </div>
          </Link>

          {/* CENTER: NAV (Desktop) */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center bg-gray-50/50 border border-gray-100 px-4 py-1.5 rounded-full">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative px-4 py-1 text-[11px] font-black uppercase tracking-[0.15em] text-gray-500 transition-colors duration-300 hover:text-black group"
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-black transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* RIGHT: PREMIUM CTA BUTTON (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/ai-game-creator">
              <button className="relative group flex items-center gap-3 bg-black text-white px-6 py-2.5 rounded-full border border-white/10 overflow-hidden transition-all duration-300 active:scale-95 shadow-xl">
                
                {/* Minimalist Shimmer Effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                
                {/* Icon Container - Matches Floating Button */}
                <div className="flex items-center justify-center w-6 h-6 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                  <Gamepad2 size={14} className="group-hover:rotate-[-10deg] transition-transform text-white" />
                </div>
                
                {/* Button Text */}
                <span className="text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
                  Generate Game
                </span>
                
                {/* Sparkle Icon */}
                <Sparkles size={14} className="text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                
                {/* Subtle Gloss Overlay */}
                <div className="absolute top-0 left-0 w-full h-[40%] bg-white/5 pointer-events-none" />
              </button>
            </Link>
          </div>

          {/* MOBILE ELEMENTS */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Icon Button */}
            <Link href="/ai-game-creator" className="md:hidden">
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform">
                <Gamepad2 size={18} />
              </div>
            </Link>

            {/* HAMBURGER TOGGLE */}
            <button
              className="group relative z-50 w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-black transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL SCREEN MENU OVERLAY */}
      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-10"
        }`}
      >
        <nav className="flex flex-col items-center space-y-8 z-50">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-4xl font-black uppercase tracking-tighter text-black hover:text-gray-400 transition-colors duration-300"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {item.label}
            </Link>
          ))}

          <div className="h-px w-16 bg-gray-100 my-4" />

          {/* Mobile Full-Style Button */}
          <Link href="/ai-game-creator" onClick={() => setMobileMenuOpen(false)}>
            <button className="relative bg-black text-white text-sm font-black uppercase tracking-[0.2em] px-10 py-5 rounded-full shadow-2xl active:scale-95 transition-transform flex items-center gap-3">
              <Gamepad2 size={20} />
              Generate Game 
              <Sparkles size={18} className="text-gray-400" />
            </button>
          </Link>
        </nav>
        
        <div className="absolute bottom-10 text-[10px] font-bold tracking-[0.3em] text-gray-300 uppercase">
          Pikoo Engine v2.0
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </>
  );
};

export default Header;