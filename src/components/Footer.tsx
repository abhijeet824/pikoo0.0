"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
  const SOCIAL_LINKS = [
    { Icon: FaInstagram, url: "https://www.instagram.com/pikoo.ai" },
    { Icon: FaTwitter, url: "https://x.com/PikooAi" },
    { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
    { Icon: FaTiktok, url: "https://www.tiktok.com/@pikooai?lang=en" },
    { Icon: FaFacebookF, url: "https://www.facebook.com/pikooai" },
  ];

  return (
    <footer className="relative pt-16 lg:pt-24 pb-10 bg-[#155dfc] text-white overflow-hidden">
      
      {/* 1. BACKGROUND DECORATION 
         Subtle glowing blobs to give the solid blue depth and a 'modern' feel 
      */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[80px] mix-blend-overlay" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-0">
          
          {/* 2. LEFT: BIG TEXT & CTA */}
          <div className="text-center lg:text-left max-w-2xl">
            <h2 className="text-4xl sm:text-6xl lg:text-8xl font-black leading-none tracking-tight">
              Let the <br />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white">
                creativity
              </span>{" "}
              begin!
            </h2>
            <p className="mt-6 text-lg sm:text-xl text-blue-100 max-w-lg mx-auto lg:mx-0 font-medium opacity-90">
              Get the app and start building your AI game generator masterpiece today.
            </p>

            {/* Added CTA Button here too for better conversion */}
            <div className="mt-8 flex justify-center lg:justify-start">
               <Link href="/ai-game-creator">
                <button className="bg-white text-[#155dfc] font-bold text-lg px-8 py-3.5 rounded-full shadow-lg shadow-blue-900/20 hover:scale-105 hover:shadow-xl hover:shadow-white/20 transition-all duration-300 active:scale-95">
                  Generate Game 🚀
                </button>
               </Link>
            </div>
          </div>

          {/* 3. RIGHT: IMAGE WITH FLOAT ANIMATION */}
          <div className="relative flex justify-center w-full lg:w-auto">
            {/* Glow behind the phone */}
            <div className="absolute inset-0 bg-white/30 blur-3xl rounded-full scale-75 animate-pulse" />
            
            {/* The Image */}
            <div className="animate-[float_6s_ease-in-out_infinite] hover:pause">
              <Image
                src="/fig7.png"
                width={527}
                height={748}
                alt="Mobile man"
                className="relative z-10 w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[500px] h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <hr className="mt-16 border-white/20" />

        {/* 4. BOTTOM: NAV & SOCIALS */}
        <div className="flex flex-col lg:flex-row items-center justify-between w-full mt-10 gap-8 lg:gap-0">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/logowhite.png"
              width={100}
              height={40}
              alt="Pikoo logo white"
              className="w-24 h-auto opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex flex-wrap justify-center gap-8">
            {[
              { label: "Features", href: "/#features" },
              { label: "What Pikoo can do", href: "/#what-pikoo-can-do" },
              { label: "FAQs", href: "/#faqs" },
              { label: "Blog", href: "/blog" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-blue-100 hover:text-white font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Social Icons (Cool circular style) */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ Icon, url }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-[#155dfc] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Social Link"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        
        {/* Copyright */}
        <div className="text-center mt-12 text-blue-200/60 text-xs">
           © {new Date().getFullYear()} Pikoo. All rights reserved.
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .hover\:pause:hover {
            animation-play-state: paused;
        }
      `}</style>
    </footer>
  );
};

export default Footer;