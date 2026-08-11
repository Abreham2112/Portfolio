"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const roles = [
  "Full-Stack Developer",
  "2025 Computer Science Graduate",
  "Laravel & React Expert",
  "API & System Architect",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse tilt movement variables
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for fluid 3D tilting
  const tiltX = useSpring(useTransform(mouseY, [-200, 200], [15, -15]), { stiffness: 150, damping: 20 });
  const tiltY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), { stiffness: 150, damping: 20 });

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

  useEffect(() => {
    const currentFullText = roles[roleIndex];
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText((prev) => currentFullText.substring(0, prev.length + 1));
        if (displayText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
        } else {
          timer = setTimeout(handleTyping, 80);
        }
      } else {
        setDisplayText((prev) => currentFullText.substring(0, prev.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          timer = setTimeout(handleTyping, 500);
        } else {
          timer = setTimeout(handleTyping, 40);
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Scroll parallax mapping
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 200]);
  const opacityFade = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden px-6">
      <motion.div
        style={{ y: yParallax, opacity: opacityFade }}
        className="max-w-6xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Column - Content */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6 order-2 lg:order-1">
          {/* Intro Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 glass text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400 mb-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for Opportunities
          </motion.div>

          {/* Big Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-7xl font-black tracking-tight leading-[1.1] font-sans"
          >
            Hi, I am <br />
            <span className="text-gradient">Abreham Shewaye</span>
          </motion.h1>

          {/* Animated Typing Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl font-bold tracking-tight text-zinc-700 dark:text-zinc-300 min-h-[35px] flex items-center justify-center lg:justify-start gap-1"
          >
            <span>I am a</span>
            <span className="text-indigo-600 dark:text-indigo-400 border-r-2 border-indigo-600 dark:border-indigo-400 pr-1 animate-pulse">
              {displayText}
            </span>
          </motion.div>

          {/* Narrative Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed"
          >
            A highly motivated computer science graduate from the class of 2025. I construct scalable 
            backend architectures (Laravel/Node) and pair them with fluid, responsive user interfaces (React).
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 dark:bg-indigo-500 text-white dark:text-zinc-950 hover:bg-indigo-700 dark:hover:bg-indigo-400 font-semibold rounded-xl flex items-center justify-center gap-2 group shadow-lg shadow-indigo-500/10 dark:shadow-indigo-400/5 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto px-6 py-3.5 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get in Touch
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Social Icons Link Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center justify-center lg:justify-start gap-6 text-zinc-400 dark:text-zinc-500 pt-4"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column - 3D Parallax Image Card */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              perspective: 1000,
            }}
            className="relative"
          >
            {/* Outer glowing frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-purple-500/10 to-pink-500/20 rounded-3xl blur-2xl opacity-70 -z-10" />

            {/* Tilt Card Container */}
            <motion.div
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px] rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 glass overflow-hidden relative glow-card shadow-2xl flex items-center justify-center cursor-pointer select-none"
            >
              {/* Parallax Image itself */}
              <motion.img
                src="/hero_hud.jpg"
                alt="Futuristic Gaming HUD Portal"
                className="w-full h-full object-cover pointer-events-none"
                style={{
                  transform: "translateZ(-10px) scale(1.05)",
                }}
              />

              {/* 3D Floating elements */}
              <div 
                style={{ transform: "translateZ(40px)" }} 
                className="absolute inset-4 rounded-2xl border border-white/20 dark:border-white/10 pointer-events-none flex flex-col justify-end p-6 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent"
              >
                <span className="text-[10px] font-bold font-mono tracking-widest text-indigo-400 uppercase mb-1">Decrypted Portal</span>
                <h4 className="text-white font-extrabold text-lg sm:text-xl tracking-tight leading-none">ABREHAM.DEV</h4>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Animated Scroll Down Badge */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="w-5 h-8 rounded-full border-2 border-zinc-400 flex justify-center pt-1"
        >
          <span className="w-1 h-2 rounded-full bg-zinc-400" />
        </motion.div>
      </div>
    </section>
  );
}
