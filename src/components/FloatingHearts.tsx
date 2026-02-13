"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    // Spawns a heart every 300ms instead of 600ms
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Math.random(),
          x: Math.random() * 100,
          size: Math.random() * (30 - 15) + 15, // Random size between 15px and 30px
          duration: Math.random() * (6 - 3) + 3, // Random speed
        },
      ]);
    }, 300); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", opacity: 0, scale: 2 }}
            animate={{ y: "-10vh", opacity: [0, 1, 1, 0], scale: 4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: "easeOut" }}
            onAnimationComplete={() =>
              setHearts((prev) => prev.filter((h) => h.id !== heart.id))
            }
            className="absolute text-pink-300/50" // Semi-transparent so it's not distracting
            style={{ left: `${heart.x}%` }}
          >
            <Heart fill="currentColor" size={heart.size} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}