"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Gamepad2 } from "lucide-react";
import Link from "next/link";

const FloatingGenerateButton = () => {
  
  const pathname = usePathname();

const excludedRoutes = [
  "/ai-game-creator",
  "/login",
  "/creators/physixacad",
  "/video-to-interactive",
  "/gamedesigner",
  "/photo-to-game",
  "/hooks-finder",
  "/valentines"
];

const isExcluded =
  excludedRoutes.includes(pathname) ||
  pathname === "/g" ||
  pathname.startsWith("/g/");


  return (
    <AnimatePresence>
      {!isExcluded && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-90 w-full max-w-fit px-4 pointer-events-none">
          <motion.div
            className="pointer-events-auto"
            initial={{ y: 100, opacity: 0 }}
            animate={{ 
              y: 0, 
              opacity: 1,
              // Minimalist scale pulse
              scale: [1, 1.03, 1],
              // Subtle black shadow pulse
              boxShadow: [
                "0 20px 40px rgba(0,0,0,0.1)",
                "0 20px 50px rgba(0,0,0,0.2)",
                "0 20px 40px rgba(0,0,0,0.1)"
              ]
            }}
            exit={{ y: 100, opacity: 0 }}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 25px 60px rgba(0,0,0,0.25)" 
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ 
              y: { type: "spring", stiffness: 260, damping: 20 },
              opacity: { duration: 0.2 },
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              },
              boxShadow: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <Link href="/ai-game-creator">
              <button className="relative group flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full border border-white/10 overflow-hidden">
                {/* Minimalist Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                
                {/* Icon Container - High Contrast */}
                <div className="flex items-center justify-center w-8 h-8 bg-white/10 rounded-xl group-hover:bg-white/20 transition-colors">
                  <Gamepad2 size={18} className="group-hover:rotate-[-10deg] transition-transform text-white" />
                </div>
                
                {/* Button Text - Modern Bold Style */}
                <span className="text-sm font-black uppercase tracking-[0.2em] whitespace-nowrap">
                  Generate Game
                </span>
                
                {/* Sparkle Icon */}
                <Sparkles size={16} className="text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                
                {/* Subtle Gloss Overlay for Premium Look */}
                <div className="absolute top-0 left-0 w-full h-[40%] bg-white/5 pointer-events-none" />
              </button>
            </Link>
          </motion.div>

          <style jsx>{`
            @keyframes shimmer {
              100% {
                transform: translateX(100%);
              }
            }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FloatingGenerateButton;