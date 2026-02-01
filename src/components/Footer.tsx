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
    <footer className="relative pt-32 pb-12 bg-[#0a0a0a] text-white overflow-hidden border-t border-white/5">
      
      {/* Subtle Ambient Light */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Branding & CTA */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-medium leading-[0.85] tracking-tighter">
              Let the <br />
              <span className="text-neutral-600 italic font-light">creativity</span> begin
            </h2>
            <p className="mt-10 text-lg text-neutral-400 max-w-md mx-auto lg:mx-0 leading-relaxed font-light">
              Elevate your learning and creation with the world&apos;s most intuitive AI generator. 
            </p>

            <div className="mt-12 flex justify-center lg:justify-start">
               <Link href="/ai-game-creator">
                <button className="group relative overflow-hidden bg-white text-black font-bold text-[11px] uppercase tracking-[0.2em] px-12 py-5 rounded-full transition-all duration-500 hover:pr-16 shadow-2xl">
                  <span className="relative z-10">Generate Now</span>
                  <span className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">→</span>
                </button>
               </Link>
            </div>
          </div>

          {/* Right: Floating Visual */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative animate-[float_8s_ease-in-out_infinite]">
              {/* Soft Depth Shadow under phone */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-10 bg-blue-500/10 blur-[50px] rounded-full" />
              <Image
                src="/fig7.png"
                width={450}
                height={600}
                alt="Mobile illustration"
                className="relative z-10 w-full max-w-[280px] sm:max-w-[340px] h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-40 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
          
          <Link href="/" className="transition-opacity hover:opacity-50">
            <Image
              src="/logowhite.png"
              width={90}
              height={36}
              alt="Pikoo logo"
              className="w-20 h-auto"
            />
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {[
              { label: "Features", href: "/#features" },
              { label: "Capabilities", href: "/#what-pikoo-can-do" },
              { label: "FAQs", href: "/#faqs" },
              { label: "Blog", href: "/blog" },
              { label: "AI game generator", href: "/ai-game-generator" },
              { label: "AI video game generator", href: "/ai-video-game-generator" },
              { label: "Blog: Game Creator Apps", href: "/blog/game-creator-apps" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Ghost Style Socials */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ Icon, url }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/5 text-neutral-500 hover:border-white hover:text-white transition-all duration-500"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
        
        {/* Footer Credits */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-white/5 text-[9px] uppercase tracking-[0.2em] text-neutral-700 font-bold">
           <div>© {new Date().getFullYear()} Pikoo Studio</div>
           <div className="mt-4 md:mt-0 opacity-50">Crafted for the future of interactive media</div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1.5deg); }
        }
      `}</style>
    </footer>
  );
};

export default Footer;