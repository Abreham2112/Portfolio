"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundAuroras() {
  const { scrollY } = useScroll();

  // Map the raw scroll Y-axis displacement to slower parallax speeds
  // Aurora 1 scrolls at 15% speed (displaces 150px per 1000px scrolled)
  const y1 = useTransform(scrollY, [0, 3000], [0, 450]);
  
  // Aurora 2 scrolls in the opposite direction at 10% speed
  const y2 = useTransform(scrollY, [0, 3000], [0, -300]);
  
  // Aurora 3 scrolls at 8% speed
  const y3 = useTransform(scrollY, [0, 3000], [0, 240]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Aurora 1 */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full opacity-[var(--aurora-opacity)] aurora-blur-1 transition-opacity duration-500"
      />
      
      {/* Aurora 2 */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full opacity-[var(--aurora-opacity)] aurora-blur-2 transition-opacity duration-500"
      />
      
      {/* Aurora 3 */}
      <motion.div
        style={{ y: y3 }}
        className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full opacity-[var(--aurora-opacity)] aurora-blur-3 transition-opacity duration-500"
      />
      
      {/* Subtle Overlay Grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
    </div>
  );
}
