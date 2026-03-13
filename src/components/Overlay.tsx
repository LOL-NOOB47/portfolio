"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll of the exact same 500vh container space
  // This overlay will sit on top of the sticky canvas.
  // We'll wrap it in a 500vh container so scroll matches.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: 0% to 20% fade out
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  // Section 2: 25% to 45% fade in/out
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.35, 0.5], [100, 0, -100]);

  // Section 3: 55% to 75% fade in/out
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [100, 0, -100]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full z-10 pointer-events-none" style={{ height: "500vh" }}>
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-auto"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            Muhammad Arbaz<br />Khan.
          </h1>
          <p className="text-xl md:text-3xl mt-6 text-emerald-400 font-light tracking-wide shadow-black drop-shadow-lg p-2 bg-black/40 inline-block rounded-lg backdrop-blur-sm border border-white/10">
            CS Educator & Fullstack Developer.
          </p>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute top-[150vh] w-full flex items-center justify-start px-12 md:px-32 pointer-events-auto"
      >
        <div className="max-w-3xl bg-black/50 p-12 md:p-16 rounded-3xl backdrop-blur-md border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-blue-500">
            Bridging code with physical application.
          </h2>
          <p className="mt-6 text-xl text-white/70 font-light leading-relaxed">
            From teaching computationally complex concepts to young minds using robotics, to building scalable MERN stack solutions.
          </p>
        </div>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute top-[300vh] w-full flex items-center justify-end px-12 md:px-32 pointer-events-auto"
      >
        <div className="max-w-3xl bg-black/50 p-12 md:p-16 rounded-3xl backdrop-blur-md border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] text-right relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-[50px] pointer-events-none rounded-full" />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-rose-400">
            Specializing in MERN, AI, & Robotics.
          </h2>
          <p className="mt-6 text-xl text-white/70 font-light leading-relaxed">
            Delivering robust system architectures and training next-generation AI models through advanced data analytics.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
