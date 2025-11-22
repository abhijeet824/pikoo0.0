"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&display=swap"
        rel="stylesheet"
      />

      <main className="flex min-h-screen flex-col items-center justify-center bg-white text-black px-8 overflow-hidden">
        {/* Breathing soft glow – now warm and subtle */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle at 25% 75%, #FFE14C18 0%, transparent 60%)",
                "radial-gradient(circle at 75% 25%, #FF6B6B18 0%, transparent 60%)",
                "radial-gradient(circle at 25% 75%, #FFE14C18 0%, transparent 60%)",
              ],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0"
          />
          <motion.div
            animate={{
              opacity: [0.08, 0.15, 0.08],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-br from-[#FFE14C]/8 via-[#FFF4E0]/20 to-[#FF6B6B]/6"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="text-center"
        >
          {/* Brand – now with a soft black-to-deep-warm gradient */}
          <h1
            className="font-unbounded text-7xl md:text-9xl lg:text-[11rem] leading-none tracking-tighter"
            style={{
              background: "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #EF423B 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            pikoo.ai
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 2 }}
            className="mt-12 text-2xl md:text-4xl font-light tracking-widest text-black/60"
          >
            From thought → to Game.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 2 }}
            className="mt-20 text-lg md:text-xl tracking-wider text-black/40"
          >
            It’s already here.
          </motion.p>

          {/* Subtle footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.6, duration: 1.5 }}
            className="absolute bottom-10 text-black/25 text-xs tracking-widest"
          >
            © {new Date().getFullYear()} pikoo.ai
          </motion.p>
        </motion.div>
      </main>
    </>
  );
}