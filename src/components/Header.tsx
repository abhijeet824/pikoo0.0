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
      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 relative">
        {/* Left: Logo */}
        <div className="shrink-0">
          <img className="h-8 w-auto" src="/logo.png" alt="Logo" />
        </div>

        {/* Center: Nav (perfectly centered on screen, not affected by logo/buttons) */}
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

        {/* Right: Buttons */}
        <div className="hidden md:flex space-x-4">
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
        </div>
      </div>
    </header>
  );
};

export default Header;
