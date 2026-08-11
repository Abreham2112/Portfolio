"use client";

import confetti from "canvas-confetti";
import { GraduationCap, Code2, Laptop } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function About() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
    });
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.8, y: 0.6 },
    });
  };

  // Mouse tilt variables for profile card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-150, 150], [10, -10]), { stiffness: 150, damping: 20 });
  const tiltY = useSpring(useTransform(mouseX, [-150, 150], [-10, 10]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const xVal = e.clientX - rect.left - width / 2;
    const yVal = e.clientY - rect.top - height / 2;
    mouseX.set(xVal);
    mouseY.set(yVal);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            About Me
          </h2>
          <div className="w-12 h-1.5 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Showcase Block with 3D Tilt Parallax */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              style={{
                perspective: 1000,
              }}
              className="relative w-full max-w-sm"
            >
              {/* Decorative Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-60 -z-10" />

              {/* Card Container */}
              <motion.div
                style={{
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative p-6 rounded-3xl glass border border-zinc-200/60 dark:border-zinc-800/40 glow-card shadow-2xl flex flex-col items-center text-center cursor-pointer select-none"
              >
                {/* 3D Floating Avatar Frame */}
                <div 
                  style={{ transform: "translateZ(30px)" }}
                  className="w-48 h-48 rounded-2xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800/40 shadow-lg mb-6 relative group"
                >
                  <img
                    src="/profile.jpg"
                    alt="Abreham Shewaye Profile"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent pointer-events-none" />
                </div>

                <div style={{ transform: "translateZ(20px)" }} className="space-y-1 mb-6">
                  <h3 className="text-2xl font-bold tracking-tight">Abreham Shewaye</h3>
                  <p className="text-xs text-indigo-500 dark:text-indigo-400 font-extrabold uppercase tracking-widest flex items-center justify-center gap-1.5">
                    <GraduationCap className="w-4 h-4" /> Class of 2025
                  </p>
                </div>
                
                {/* Confetti Trigger Button */}
                <button
                  onClick={triggerConfetti}
                  style={{ transform: "translateZ(25px)" }}
                  className="w-full py-3 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-bold rounded-2xl hover:bg-zinc-800 dark:hover:bg-zinc-100 flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-md cursor-pointer"
                >
                  <span>Celebrate Graduation! 🎓</span>
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Narrative Text Block */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Hey! I am a Full-Stack Developer.
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                I am a passionate software engineer and a 2025 Computer Science graduate. 
                My focus lies in building full-stack web architectures that run cleanly on the server 
                and look stunning in the browser. 
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                I love bridging backend performance (PHP/Laravel, Node.js/Express) with reactive, highly interactive 
                frontends (React, Inertia.js). For me, development isn&apos;t just about writing code; it&apos;s about designing 
                meaningful, robust user journeys and securing systems via standards like JWT.
              </p>
            </div>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* Stat 1 */}
              <div className="p-5 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 bg-white/50 dark:bg-zinc-900/30 flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-snug">Full-Stack</h4>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Laravel & React</p>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="p-5 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 bg-white/50 dark:bg-zinc-900/30 flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-pink-50 dark:bg-pink-950/30 text-pink-600 dark:text-pink-400 shrink-0">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-snug">API Architect</h4>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">JWT & RESTful APIs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
