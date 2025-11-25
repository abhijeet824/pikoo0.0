import React, { useState, useEffect } from "react";
import Image from "next/image";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 py-5 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Far Left */}
          <div className="shrink-0">
            <img
              className="h-8 w-auto"
              src="/logo.png" // Replace with your logo
              alt="Logo"
            />
          </div>

          {/* Centered Navigation */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-10">
            {["Features", "what Pikoo can do", "FAQs"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Install Button - Far Right */}
          <div className="hidden md:flex space-x-4">
            <button>
              <Image
                src="/downloadand.png"
                alt="Install"
                width={226}
                height={60}
                className="rounded-xl"
              />
            </button>
            <button>
              <Image
                src="/downloadios.png"
                alt="Install"
                width={226}
                height={60}
                className="rounded-xl"
              />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-gray-900">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
