"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, X } from "lucide-react";

const MESSAGES = [
  "In the world of code, you're the only logic that makes sense to me.",
  "You're the 'Ctrl + S' to my life—keeping everything safe and together.",
  "Our connection has no bugs, just features.",
  "Are you a CSS file? Because you've got style.",
  "You're the semicolon to my statements; without you, everything breaks.",
  "My heart's repo is 100% committed to you.",
  "You're the 'root' of my happiness.",
  "I'd never 'Git reset' our memories.",
  "You've got the highest priority in my task queue.",
  "You're the perfect 'Match'—no RegEx required."
];

export default function LoveLetterWidget({ onClose }: { onClose: () => void }) {
  const [msgIndex, setMsgIndex] = useState(0);

  const pickRandomMessage = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * MESSAGES.length);
    } while (newIndex === msgIndex);
    setMsgIndex(newIndex);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 20 }}
      onClick={pickRandomMessage}
      className="w-72 p-8 bg-white rounded-[32px] shadow-2xl border-2 border-rose-100 relative cursor-pointer hover:border-rose-200 transition-colors overflow-hidden group"
    >
      {/* Close Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 text-rose-300 hover:text-rose-500 transition-colors z-10"
      >
        <X size={20} />
      </button>

      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          key={msgIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <Heart className="text-rose-500 mb-2 group-hover:scale-110 transition-transform" fill="currentColor" size={36} />
          <p className="text-gray-700 text-lg font-serif italic leading-relaxed">
            "{MESSAGES[msgIndex]}"
          </p>
        </motion.div>
        
        <div className="h-px w-16 bg-rose-100 mt-2" />
        <p className="text-[10px] text-rose-300 uppercase tracking-widest font-black">Tap for another note</p>
      </div>
    </motion.div>
  );
}