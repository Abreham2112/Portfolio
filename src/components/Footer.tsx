import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/50 dark:border-zinc-800/40 bg-white/40 dark:bg-zinc-950/20 py-8 px-6 text-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo/Name */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-gradient font-sans">
            AS
          </span>
          <span className="text-xs font-semibold text-zinc-400">
            .dev
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          &copy; {currentYear} Abreham Shewaye. All rights reserved.
        </p>

        {/* Technical stack indicator */}
        <p className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase">
          Next.js • Tailwind CSS • Framer Motion
        </p>
      </div>
    </footer>
  );
}
