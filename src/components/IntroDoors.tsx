"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Shield } from "lucide-react";

export default function IntroDoors() {
  const [status, setStatus] = useState<"loading" | "ready" | "opening" | "done">("loading");
  const [progress, setProgress] = useState(0);

  // Fake system loading sequence
  useEffect(() => {
    if (status !== "loading") return;
    
    // Disable scrolling on body while doors are locked
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("ready");
          return 100;
        }
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 150);

    return () => clearInterval(interval);
  }, [status]);

  const playBootSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = new AudioCtx();
      
      // Sound 1: Sub-bass engine rumble
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(60, ctx.currentTime);
      osc1.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.8);
      
      gain1.gain.setValueAtTime(0.4, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
      
      osc1.start();
      osc1.stop(ctx.currentTime + 0.8);

      // Sound 2: High tech scanner beep
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(880, ctx.currentTime); // A5
      osc2.frequency.setValueAtTime(1760, ctx.currentTime + 0.15); // A6
      
      gain2.gain.setValueAtTime(0.15, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      
      osc2.start();
      osc2.stop(ctx.currentTime + 0.4);
    } catch (e) {
      console.warn("Audio Context blocked by browser auto-play policy or not supported", e);
    }
  };

  const handleOpen = () => {
    playBootSound();
    setStatus("opening");
    
    // Enable scrolling after doors have opened
    setTimeout(() => {
      document.body.style.overflow = "";
      setStatus("done");
    }, 1200); // Wait for the slide transition to complete
  };

  if (status === "done") return null;

  return (
    <AnimatePresence>
      {status !== "done" && (
        <div className="fixed inset-0 z-[99999] flex overflow-hidden select-none pointer-events-auto">
          
          {/* Left Door */}
          <motion.div
            initial={{ x: 0 }}
            animate={status === "opening" ? { x: "-100%" } : { x: 0 }}
            transition={{ duration: 1, ease: [0.85, 0, 0.15, 1] }}
            className="w-[50vw] h-screen bg-zinc-950 border-r border-indigo-500/20 flex flex-col justify-center items-end relative overflow-hidden shrink-0"
          >
            {/* Glowing lines */}
            <div className="absolute inset-y-0 right-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_15px_#6366f1]" />
            <div className="absolute inset-0 bg-grid-lines opacity-10" />
            
            {/* Left Decorative Text */}
            <div className="mr-8 md:mr-16 text-right space-y-2 opacity-30 select-none hidden sm:block">
              <p className="text-[10px] font-mono tracking-widest text-indigo-400">SECURE SHELL GATE v1.0</p>
              <p className="text-[10px] font-mono tracking-widest text-zinc-500">SYS.BOOT.INIT_SUCCESS</p>
            </div>
          </motion.div>

          {/* Right Door */}
          <motion.div
            initial={{ x: 0 }}
            animate={status === "opening" ? { x: "100%" } : { x: 0 }}
            transition={{ duration: 1, ease: [0.85, 0, 0.15, 1] }}
            className="w-[50vw] h-screen bg-zinc-950 border-l border-indigo-500/20 flex flex-col justify-center items-start relative overflow-hidden shrink-0"
          >
            {/* Glowing lines */}
            <div className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_15px_#6366f1]" />
            <div className="absolute inset-0 bg-grid-lines opacity-10" />

            {/* Right Decorative Text */}
            <div className="ml-8 md:ml-16 space-y-2 opacity-30 select-none hidden sm:block">
              <p className="text-[10px] font-mono tracking-widest text-indigo-400">CLASS OF 2025 PORTAL</p>
              <p className="text-[10px] font-mono tracking-widest text-zinc-500">ADDR.0x7F000001:3000</p>
            </div>
          </motion.div>

          {/* Core HUD Controller (Locks center elements together) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-[100000]">
            <AnimatePresence>
              {status !== "opening" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5, y: -50 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center text-center space-y-8 pointer-events-auto"
                >
                  
                  {/* Neon Core Ring */}
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* Ring 1 - Spinning Outer */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border border-dashed border-indigo-500/60 shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                    />
                    
                    {/* Ring 2 - Spinning Counter-Clockwise */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-2 rounded-full border border-double border-pink-500/40"
                    />

                    {/* Central Core Indicator */}
                    <div className="w-28 h-28 rounded-full bg-zinc-950 border-2 border-indigo-500 flex flex-col items-center justify-center shadow-[inset_0_0_20px_rgba(99,102,241,0.4),0_0_25px_rgba(99,102,241,0.3)]">
                      {status === "loading" ? (
                        <span className="text-xl font-black font-mono text-indigo-400">
                          {progress}%
                        </span>
                      ) : (
                        <Shield className="w-8 h-8 text-indigo-400 animate-pulse" />
                      )}
                    </div>
                  </div>

                  {/* System Messaging */}
                  <div className="space-y-2">
                    <h2 className="text-sm font-mono tracking-widest text-zinc-400 uppercase">
                      {status === "loading" ? "Initializing Kernel..." : "Decryption Completed"}
                    </h2>
                    <p className="text-xl font-bold tracking-tight text-white font-sans">
                      {status === "loading" ? "SECURE ENCRYPTED NODE" : "READY TO UNLOCK DATABASE"}
                    </p>
                  </div>

                  {/* Activation Button */}
                  {status === "ready" && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleOpen}
                      className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black tracking-widest text-xs font-mono uppercase rounded-xl shadow-[0_0_25px_rgba(99,102,241,0.4)] border border-indigo-400/40 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span>BOOT SYSTEM</span>
                    </motion.button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
