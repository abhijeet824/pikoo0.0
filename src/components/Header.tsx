"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll blur/bg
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

  // Lock body scroll when mobile menu is open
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
    
    { label: "what Pikoo can do", href: "/#what-pikoo-can-do" },
    { label: "About us", href: "/about-us" },
    { label: "FAQs", href: "/#faqs" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <>
      {/* Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20 relative">
          {/* Left: Logo */}
          <Link href="/">
          <div className="shrink-0 flex items-center">
            {/* Desktop logo */}
            <img
              className="h-8 w-auto hidden md:block"
              src="/logo.png"
              alt="Logo"
            />
            {/* Mobile logo (slightly smaller if you want) */}
            <img
              className="h-7 w-auto md:hidden"
              src="/logo.png"
              alt="Logo"
            />
          </div>
          </Link>

          {/* Center: Nav (desktop only, perfectly centered) */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Download buttons (desktop) */}
          {/* <div className="hidden md:flex space-x-4">
            <button>
              <Image
                src="/downloadand.png"
                alt="Install Android"
                width={180}
                height={60}
                className="rounded-lg"
              />
            </button>

            <button>
              <Image
                src="/downloadios.png"
                alt="Install iOS"
                width={180}
                height={60}
                className="rounded-lg"
              />
            </button>
          </div> */}

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col space-y-1.5 z-50"
            onClick={() => setMobileMenuOpen((v) => !v)}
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
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center transition-all duration-500 ${
          mobileMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center space-y-8 text-2xl text-black">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="opacity-80 hover:opacity-100 transition"
            >
              {item.label}
            </Link>
          ))}

          {/* <div className="mt-8 text-lg">Download App</div>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button onClick={() => setMobileMenuOpen(false)}>
              <Image
                src="/downloadand.png"
                alt="Install Android"
                width={200}
                height={60}
                className="rounded-lg"
              />
            </button>
            <button onClick={() => setMobileMenuOpen(false)}>
              <Image
                src="/downloadios.png"
                alt="Install iOS"
                width={200}
                height={60}
                className="rounded-lg"
              />
            </button>
          </div> */}
        </nav>
      </div>
    </>
  );
};

export default Header;
