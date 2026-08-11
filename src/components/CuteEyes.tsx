"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CuteEyes() {
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  const [leftPupil, setLeftPupil] = useState({ x: 0, y: 0 });
  const [rightPupil, setRightPupil] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const mX = e.clientX;
      const mY = e.clientY;

      const getPupilOffset = (eyeRef: React.RefObject<HTMLDivElement | null>) => {
        const eye = eyeRef.current;
        if (!eye) return { x: 0, y: 0 };

        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;

        const angle = Math.atan2(mY - eyeCenterY, mX - eyeCenterX);
        const maxOffset = 5; // Maximum displacement inside the eye socket

        // Distance from mouse to eye center
        const distance = Math.sqrt(Math.pow(mX - eyeCenterX, 2) + Math.pow(mY - eyeCenterY, 2));
        
        // Scale offset based on cursor proximity (so they don't look completely wall-eyed when cursor is far)
        const offset = Math.min(distance * 0.05, maxOffset);

        return {
          x: Math.cos(angle) * offset,
          y: Math.sin(angle) * offset,
        };
      };

      setLeftPupil(getPupilOffset(leftEyeRef));
      setRightPupil(getPupilOffset(rightEyeRef));
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Random blinking cycle
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.4) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 4000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div className="flex items-center gap-1.5 px-2 select-none pointer-events-none">
      {/* Left Eye */}
      <motion.div
        ref={leftEyeRef}
        animate={isBlinking ? { scaleY: 0.1 } : { scaleY: 1 }}
        transition={{ duration: 0.12 }}
        className="w-5 h-6 rounded-full bg-white dark:bg-zinc-200 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center relative overflow-hidden shadow-inner origin-center"
      >
        {/* Pupil */}
        <motion.div
          animate={{ x: leftPupil.x, y: leftPupil.y }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
          className="w-2.5 h-3 rounded-full bg-zinc-950 flex items-start justify-end p-0.5"
        >
          {/* Eye Spark / Glint */}
          <div className="w-0.7 h-0.7 rounded-full bg-white" />
        </motion.div>
      </motion.div>

      {/* Right Eye */}
      <motion.div
        ref={rightEyeRef}
        animate={isBlinking ? { scaleY: 0.1 } : { scaleY: 1 }}
        transition={{ duration: 0.12 }}
        className="w-5 h-6 rounded-full bg-white dark:bg-zinc-200 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center relative overflow-hidden shadow-inner origin-center"
      >
        {/* Pupil */}
        <motion.div
          animate={{ x: rightPupil.x, y: rightPupil.y }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
          className="w-2.5 h-3 rounded-full bg-zinc-950 flex items-start justify-end p-0.5"
        >
          {/* Eye Spark / Glint */}
          <div className="w-0.7 h-0.7 rounded-full bg-white" />
        </motion.div>
      </motion.div>
    </div>
  );
}
