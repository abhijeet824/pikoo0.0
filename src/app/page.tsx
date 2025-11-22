"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&display=swap"
        rel="stylesheet"
      />

      <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white px-8 overflow-hidden">
        {/* Breathing red glow */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle at 25% 75%, #EF423B22 0%, transparent 60%)",
                "radial-gradient(circle at 75% 25%, #EF423B22 0%, transparent 60%)",
                "radial-gradient(circle at 25% 75%, #EF423B22 0%, transparent 60%)",
              ],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0"
          />
          {/* Optional extra layer for a deeper pulse */}
          <motion.div
            animate={{
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-br from-[#EF423B]/10 via-transparent to-[#FFE14C]/5"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="text-center"
        >
          {/* Brand */}
          <h1
            className="font-unbounded text-7xl md:text-9xl lg:text-[11rem] leading-none tracking-tighter"
            style={{
              background: "linear-gradient(135deg, #FFE14C 0%, #EF423B 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            pikoo.ai
          </h1>

          {/* The only message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 2 }}
            className="mt-12 text-2xl md:text-4xl font-light tracking-widest text-white/50"
          >
            From thought → to Game.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 2 }}
            className="mt-20 text-lg md:text-xl tracking-wider text-white/30"
          >
            It’s already here.
          </motion.p>

          {/* Silent footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.6, duration: 1.5 }}
            className="absolute bottom-10 text-white/15 text-xs tracking-widest"
          >
            © {new Date().getFullYear()} pikoo.ai
          </motion.p>
        </motion.div>
      </main>
    </>
  );
}
