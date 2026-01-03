"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "./AuthModal";
import { usePathname } from "next/navigation";
// using standard <img> tags for logos as per your snippet, 
// but sticking to standard HTML/Tailwind to avoid dependency issues.

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, loading } = useAuth();
   const pathname = usePathname();
  
    const excludedRoutes = ["/ai-game-creator"];
    const isExcluded = excludedRoutes.includes(pathname);
  // Scroll logic

  if(!isExcluded)
  {
      useEffect(() => {

    if (!loading && !user) {
      const timer = setTimeout(() => {
        setShowAuthModal(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [user, loading]);
  }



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

  // Lock body scroll logic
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
    { label: "Try Pikoo", href: "/ai-game-creator" },
    { label: "About us", href: "/about-us" },
    { label: "FAQs", href: "/#faqs" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <>


      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      {/* HEADER CONTAINER 
        - Added a border-bottom that is colored when scrolled for a pop of color 
      */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-in-out ${scrolled
            ? "bg-white/80 backdrop-blur-md shadow-lg py-2"
            : "bg-transparent py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">

          {/* 1. LEFT: LOGO */}
          <Link href="/" className="z-50 relative group">
            <div className="shrink-0 flex items-center transition-transform duration-300 group-hover:scale-105">
              <img
                className="h-8 w-auto md:h-10 object-contain"
                src="/logo.png"
                alt="Pikoo Logo"
              />
            </div>
          </Link>

          {/* 2. CENTER: NAV (Desktop) */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 shadow-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative px-4 py-1 text-sm font-semibold text-gray-600 transition-colors duration-300 hover:text-[#155dfc] group"
              >
                {item.label}
                {/* Cool underline animation */}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#155dfc] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* 3. RIGHT: THE "HIGHLIGHT" BUTTON */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/ai-game-creator">
              <button className="relative group overflow-hidden rounded-full bg-[#155dfc] px-6 py-2.5 text-white shadow-[0_0_20px_-5px_#155dfc] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_-5px_#155dfc]">
                {/* Shine Effect */}
                <span className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/20 to-transparent z-10" />

                <div className="relative z-20 flex items-center gap-2 font-bold tracking-wide">
                  <span>Generate Game</span>
                  {/* Simple Sparkle SVG Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 animate-pulse"
                  >
                    <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM6.97 15.03a.75.75 0 10-1.06-1.06l-1.06 1.06a.75.75 0 001.06 1.06l1.06-1.06zm9.19-9.19a.75.75 0 10-1.06-1.06l-1.06 1.06a.75.75 0 001.06 1.06l1.06-1.06z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
            </Link>
          </div>

          {/* MOBILE HAMBURGER */}
          <div className="md:hidden flex items-center gap-4">
            {/* Small Generate Button for Mobile Header (Optional, keeps it visible) */}
            <Link href="/ai-game-creator" className="md:hidden">
              <div className="w-8 h-8 rounded-full bg-[#155dfc] flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M11.983 1.907a.75.75 0 00-1.292-.657l-8.5 9.5A.75.75 0 002.75 12h6.572l-1.289 6.093a.75.75 0 001.292.657l8.5-9.5A.75.75 0 0017.25 8h-6.572l1.305-6.093z" />
                </svg>
              </div>
            </Link>

            <button
              className="group relative z-50 w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-black rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2 bg-[#155dfc]" : ""
                  }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`block w-6 h-0.5 bg-black rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2 bg-[#155dfc]" : ""
                  }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL SCREEN MENU */}
      <div
        className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-500 ${mobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-5"
          }`}
      >
        {/* Decorative background blob for mobile */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#155dfc]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#155dfc]/10 rounded-full blur-3xl pointer-events-none" />

        <nav className="flex flex-col items-center space-y-8 z-50">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-bold text-gray-800 hover:text-[#155dfc] transition-colors duration-300"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {item.label}
            </Link>
          ))}

          <div className="h-px w-12 bg-gray-200 my-4" />

          {/* Huge Mobile CTA */}
          <Link href="/ai-game-creator" onClick={() => setMobileMenuOpen(false)}>
            <button className="bg-[#155dfc] text-white text-xl font-bold px-8 py-4 rounded-full shadow-xl shadow-blue-500/30 active:scale-95 transition-transform">
              Generate Game ⚡
            </button>
          </Link>
        </nav>
      </div>

      {/* Tailwind Custom Keyframes for Shimmer (Add this to your globals.css or keep it here if using JIT/inline styles) */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-150%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(150%); }
        }
      `}</style>
    </>
  );
};

export default Header;