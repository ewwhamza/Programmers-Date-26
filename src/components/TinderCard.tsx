"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Heart, X, RotateCcw } from "lucide-react";

const MATCH_IMAGES = [
  "/matches/1.jpg",
  "/matches/2.jpg",
  "/matches/3.jpg",
  "/matches/4.jpg",
  "/matches/5.jpg",
  "/matches/6.jpg",
];

const createCardStack = () => {
  const newStack = MATCH_IMAGES.map((img, i) => ({
    id: `card-${i}-${Math.random()}`,
    imgSrc: img,
    rotation: Math.random() * 40 - 20,
    xOffset: Math.random() * 260 - 130,
    yOffset: Math.random() * 100 - 50,
    scale: 0.9,
  }));

  const topIdx = newStack.length - 1;
  if (topIdx >= 0) {
    newStack[topIdx].xOffset = 0;
    newStack[topIdx].yOffset = 0;
    newStack[topIdx].rotation = 0;
    newStack[topIdx].scale = 1;
  }
  return newStack;
};

export default function TinderCard() {
  const [stack, setStack] = useState(createCardStack());
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);

  const handleSwipe = useCallback((direction: "left" | "right") => {
    if (direction === "right") {
      window.dispatchEvent(new CustomEvent("trigger-burst", {
        detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
      }));
    }
    setStack((prev) => prev.slice(0, -1));
    x.set(0); 
  }, [x]);

  const handleDragEnd = (event: any, info: any) => {
    if (Math.abs(info.offset.x) > 100) {
      handleSwipe(info.offset.x > 0 ? "right" : "left");
    }
  };

  return (
    <div className="relative w-full max-w-lg h-[700px] flex flex-col items-center justify-center select-none">
      
      {/* 1. The Dynamic Container */}
      <div className="relative w-80 h-[450px]">
        <AnimatePresence mode="wait">
          {stack.length > 0 ? (
            // KEY: 'active-stack' ensures AnimatePresence sees this as one block
            <motion.div 
              key="active-stack"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full h-full"
            >
              {stack.map((card, index) => {
                const isTop = index === stack.length - 1;
                return (
                  <motion.div
                    key={card.id}
                    style={{ 
                      x: isTop ? x : card.xOffset, 
                      y: isTop ? 0 : card.yOffset,
                      rotate: isTop ? rotate : card.rotation, 
                      scale: isTop ? 1 : card.scale,
                      zIndex: index,
                    }}
                    drag={isTop ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                    exit={{ 
                      x: x.get() < 0 ? -600 : 600, 
                      opacity: 0, 
                      transition: { duration: 0.4 } 
                    }}
                    className="absolute inset-0 bg-white rounded-3xl shadow-2xl border-[6px] border-white ring-1 ring-black/5 overflow-hidden cursor-grab active:cursor-grabbing"
                  >
                    <img 
                      src={card.imgSrc} 
                      alt="Match" 
                      className="w-full h-full object-cover pointer-events-none" 
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                      <h3 className="text-xl font-bold font-serif">Valentine</h3>
                      <p className="text-xs opacity-90 tracking-widest uppercase italic">It's always been you. ❤️</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            // KEY: 'empty-state' ensures the reshuffle card is isolated
            <motion.div 
              key="empty-state"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border-2 border-dashed border-rose-300 p-8 shadow-2xl z-[100]"
            >
              <Heart className="text-rose-400 mx-auto mb-4 animate-pulse" size={48} fill="currentColor" />
              <h3 className="text-2xl font-bold text-gray-800 leading-tight">No more matches.</h3>
              <p className="text-gray-500 mt-2 text-sm italic">
                I guess you have to make do with the ones here.
              </p>
              <button 
                onClick={() => { x.set(0); setStack(createCardStack()); }}
                className="mt-8 flex items-center gap-2 mx-auto px-8 py-3 bg-rose-500 text-white rounded-full font-bold hover:bg-rose-600 transition-all shadow-lg active:scale-95"
              >
                <RotateCcw size={18} /> Reshuffle
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Static UI Controls - FIXED FLEX LAYOUT */}
      <div className={`flex flex-row justify-center items-center gap-16 mt-20 transition-opacity duration-300 ${stack.length === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <button 
          onClick={() => handleSwipe("left")}
          className="flex items-center justify-center w-16 h-16 bg-white rounded-full text-gray-300 hover:text-red-500 shadow-xl border border-gray-100 active:scale-90 transition-transform"
        >
          <X size={36} strokeWidth={3} />
        </button>
        <button 
          onClick={() => handleSwipe("right")}
          className="flex items-center justify-center w-16 h-16 bg-white rounded-full text-pink-400 hover:text-rose-500 shadow-xl border border-pink-50 active:scale-90 transition-transform"
        >
          <Heart fill="currentColor" size={36} />
        </button>
      </div>
    </div>
  );
}