"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  velocity: number;
}

export default function HeartBurst() {
  const [particles, setParticles] = useState<Particle[]>([]);

  // Extracted logic to spawn hearts at a specific (x, y)
  const spawnHearts = useCallback((x: number, y: number, count = 8) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Math.random() + Date.now(),
        x: x,
        y: y,
        angle: (i * (360 / count)) + (Math.random() * 20),
        velocity: Math.random() * 150 + 100, // Faster for the win!
      });
    }
    setParticles((prev) => [...prev, ...newParticles]);
  }, []);

  useEffect(() => {
    // 1. Listen for clicks (manual bursts)
    const handleClick = (e: MouseEvent) => spawnHearts(e.clientX, e.clientY);
    
    // 2. Listen for the custom "winning" event
    const handleCustomBurst = (e: any) => {
      const { x, y } = e.detail;
      // Fire 3 quick bursts for a "firework" effect
      spawnHearts(x, y, 12);
      setTimeout(() => spawnHearts(x - 50, y - 50, 8), 100);
      setTimeout(() => spawnHearts(x + 50, y - 50, 8), 200);
    };

    window.addEventListener("click", handleClick);
    window.addEventListener("trigger-burst", handleCustomBurst);
    
    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("trigger-burst", handleCustomBurst);
    };
  }, [spawnHearts]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: p.x, y: p.y, opacity: 1, scale: 0.5 }}
            animate={{
              x: p.x + Math.cos(p.angle) * p.velocity,
              y: p.y + Math.sin(p.angle) * p.velocity,
              opacity: 0,
              scale: 1.5,
              rotate: p.angle * 5,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            onAnimationComplete={() =>
              setParticles((prev) => prev.filter((part) => part.id !== p.id))
            }
            className="absolute text-rose-500"
          >
            <Heart fill="currentColor" size={24} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}