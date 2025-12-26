"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Gamepad2 } from "lucide-react";
import Link from "next/link";

const FloatingGenerateButton = () => {
  const pathname = usePathname();

  // Add any routes here where the button should be HIDDEN
  const excludedRoutes = [
    "/ai-game-creator"
  ];

  // Check if the current pathname is in the excluded list
  // .includes(pathname) works for exact matches
  const isExcluded = excludedRoutes.includes(pathname);

  return (
    <AnimatePresence>
      {!isExcluded && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-90 w-full max-w-fit px-4">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
          >
            <Link href="/ai-game-creator">
              <button className="relative group flex items-center gap-3 bg-[#155dfc] text-white px-8 py-4 rounded-4xl shadow-[0_20px_50px_rgba(21,93,252,0.3)] hover:shadow-[0_20px_60px_rgba(21,93,252,0.5)] transition-all duration-300 border border-white/20 overflow-hidden">
                {/* Shimmer Effect Layer */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                
                {/* Icon Container */}
                <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-xl">
                  <Gamepad2 size={20} className="group-hover:rotate-12 transition-transform" />
                </div>
                
                {/* Button Text */}
                <span className="text-lg font-black tracking-tight whitespace-nowrap">
                  Generate Game
                </span>
                
                {/* Sparkle Icon */}
                <Sparkles size={18} className="text-blue-200 group-hover:scale-125 transition-transform" />
                
                {/* Top Gloss Overlay */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10" />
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