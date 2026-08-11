"use client";

import React, { useEffect, useRef } from "react";

export default function PixelBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const TILE_SIZE = 25; // Minimized tile size from 40px to 25px for a more refined pixel density
    
    // Glowing electric/lightning colors (subtle translucent variations)
    const lightningColors = [
      "rgba(0, 240, 255, ",  // Cyan
      "rgba(189, 0, 255, ",  // Violet
      "rgba(255, 0, 124, ",  // Hot Pink
      "rgba(0, 255, 102, ",  // Green
      "rgba(255, 184, 0, ",  // Yellow
    ];

    interface GlitchedCell {
      col: number;
      row: number;
      color: string;
      offsetX: number;
      offsetY: number;
      life: number;
      maxLife: number;
    }

    let glitchedCells: Record<string, GlitchedCell> = {};

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;

      const mX = e.clientX;
      const mY = e.clientY;
      
      const cols = Math.ceil(width / TILE_SIZE);
      const rows = Math.ceil(height / TILE_SIZE);

      const centerCol = Math.floor(mX / TILE_SIZE);
      const centerRow = Math.floor(mY / TILE_SIZE);

      // Decreased radius of influence from 2 to 1 for a tighter, more subtle trail
      const radius = 1;
      const maxDistance = 45; // Max radius in pixels for hover reaction

      for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
          const col = centerCol + dx;
          const row = centerRow + dy;

          if (col < 0 || col >= cols || row < 0 || row >= rows) continue;

          const cellCenterX = col * TILE_SIZE + TILE_SIZE / 2;
          const cellCenterY = row * TILE_SIZE + TILE_SIZE / 2;
          const distX = cellCenterX - mX;
          const distY = cellCenterY - mY;
          const distance = Math.sqrt(distX * distX + distY * distY);

          if (distance > maxDistance) continue;

          const key = `${col}-${row}`;
          const isCenter = dx === 0 && dy === 0;

          if (!glitchedCells[key] || glitchedCells[key].life < 8) {
            const color = lightningColors[Math.floor(Math.random() * lightningColors.length)];
            const maxLife = isCenter ? 25 : Math.floor(Math.random() * 10) + 10; // Fades faster
            
            const angle = Math.atan2(distY, distX);
            const force = ((maxDistance - distance) / maxDistance) * 8; // Smaller displacement force (8px max)

            glitchedCells[key] = {
              col,
              row,
              color,
              offsetX: Math.cos(angle) * force,
              offsetY: Math.sin(angle) * force,
              life: maxLife,
              maxLife,
            };
          } else {
            const angle = Math.atan2(distY, distX);
            const force = ((maxDistance - distance) / maxDistance) * 8;
            glitchedCells[key].offsetX = Math.cos(angle) * force;
            glitchedCells[key].offsetY = Math.sin(angle) * force;
            glitchedCells[key].life = glitchedCells[key].maxLife;
          }
        }
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.fillStyle = "#030303";
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / TILE_SIZE);
      const rows = Math.ceil(height / TILE_SIZE);

      // Draw base grid panels with extremely subtle lines
      ctx.strokeStyle = "rgba(63, 63, 70, 0.05)"; // Damped grid line opacity from 0.12 to 0.05
      ctx.lineWidth = 0.5;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * TILE_SIZE;
          const y = r * TILE_SIZE;

          ctx.fillStyle = "#060608"; // Baseline tile color
          ctx.fillRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
          ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
        }
      }

      // Draw active lightning panels
      Object.keys(glitchedCells).forEach((key) => {
        const cell = glitchedCells[key];

        const cellCenterX = cell.col * TILE_SIZE + TILE_SIZE / 2;
        const cellCenterY = cell.row * TILE_SIZE + TILE_SIZE / 2;
        const distX = cellCenterX - mouseRef.current.x;
        const distY = cellCenterY - mouseRef.current.y;
        const distance = Math.sqrt(distX * distX + distY * distY);

        const isMouseHovering = mouseRef.current.active && distance <= 45;

        if (!isMouseHovering) {
          cell.life -= 1;
        }

        if (cell.life <= 0) {
          delete glitchedCells[key];
          return;
        }

        const opacity = cell.life / cell.maxLife;
        const x = cell.col * TILE_SIZE + cell.offsetX * opacity;
        const y = cell.row * TILE_SIZE + cell.offsetY * opacity;

        // Draw lightning block with transparency matching its lifetime
        ctx.fillStyle = cell.color + (opacity * 0.7) + ")"; // Translucent colors (capped at 0.7 alpha)
        ctx.fillRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);

        ctx.strokeStyle = cell.color + opacity + ")";
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
      });

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-transparent"
    />
  );
}
