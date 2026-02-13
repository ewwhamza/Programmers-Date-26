"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitMerge, GitBranch, Terminal, CheckCircle2 } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

const DEV_PROFILES = [
  {
    id: 1,
    name: "Me.ts",
    bio: "I have strict types and higher standards. Don't even try to pass me an 'any'—I'm looking for a solid interface.",
    stack: ["TypeScript", "Next.js", "Zod"],
    complexity: "Type-Safe Connection",
    img: "/devs/1.jpg"
  },
  {
    id: 2,
    name: "Me(Pythonista)",
    bio: "I'm very readable and follow the Zen. If we aren't properly indented, this relationship just won't compile.",
    stack: ["Python", "FastAPI", "PyTorch"],
    complexity: "O(log n) Effort",
    img: "/devs/2.jpg"
  },
  {
    id: 3,
    name: "Me.css",
    bio: "I spend 4 hours centering a single div. I’ve got style, but I’m prone to cascading emotional failures.",
    stack: ["Tailwind", "Sass", "Animations"],
    complexity: "Perfectly Centered",
    img: "/devs/3.jpg"
  },
  {
    id: 4,
    name: "Me<Rust>",
    bio: "I’ll never break your heart because the Borrow Checker won't let me. Memory safe and emotionally stable.",
    stack: ["Rust", "Wasm", "Solana"],
    complexity: "Zero-Cost Abstraction",
    img: "/devs/4.jpg"
  },
  {
    id: 5,
    name: "Me.go",
    bio: "I can handle 10,000 go-routines at once, so I definitely have time for a coffee loop with you.",
    stack: ["Go", "Docker", "gRPC"],
    complexity: "Scalable Love",
    img: "/devs/5.jpg"
  },
  {
    id: 6,
    name: "Me::CPP",
    bio: "I’m a bit of a legacy, but I’m powerful. Just watch out for my memory leaks—I tend to hold onto the past.",
    stack: ["C++", "OpenGL", "Vulkan"],
    complexity: "Pointer to Heart",
    img: "/devs/6.jpg"
  }
];

export default function PairMatcher() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMatched, setIsMatched] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSwipe = (action: "merge" | "rebase") => {
    if (action === "merge") {
      setIsMatched(true);
      setTimeout(() => setIsMatched(false), 1200);
    }
    
    if (currentIndex < DEV_PROFILES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const currentDev = DEV_PROFILES[currentIndex];

  if (isFinished) return <FinalMirrorMessage />;

  return (
    <div className="relative w-full h-screen bg-[#FDF2F5] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      <FloatingHearts />

      <div className="relative z-10 text-center mb-8">
        <h2 className="text-4xl font-black text-gray-900 font-serif tracking-tighter">The Mirror Match</h2>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Sync with your multiversal self</p>
      </div>

      <div className="relative z-10 w-full max-w-sm aspect-[3/4]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDev.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, x: 100, rotate: 15 }}
            className="absolute inset-0 bg-white rounded-[40px] shadow-2xl border-8 border-white overflow-hidden flex flex-col"
          >
            <div className="h-3/5 relative">
              {/* IMAGE FIX: Removed grayscale so the cats are colorful! */}
              <img 
                src={currentDev.img} 
                className="w-full h-full object-cover brightness-95" 
                alt="Dev" 
              />
              <div className="absolute bottom-6 left-6">
                {/* TEXT BORDER FIX: Added a multi-directional shadow to create a 'border' effect */}
                <h3 className="text-white text-4xl font-black font-mono drop-shadow-2xl [text-shadow:_2px_2px_0_rgb(0_0_0_/_40%),_-1px_-1px_0_rgb(0_0_0_/_40%),_1px_-1px_0_rgb(0_0_0_/_40%),_-1px_1px_0_rgb(0_0_0_/_40%)]">
                  {currentDev.name}
                </h3>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-4">{currentDev.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {currentDev.stack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-rose-50 text-[#D68297] text-[10px] font-black rounded-full border border-rose-100 uppercase">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-rose-300 uppercase tracking-widest">
                <Terminal size={14} /> {currentDev.complexity}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {isMatched && (
            <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-[#D68297]/90 backdrop-blur-md flex flex-col items-center justify-center rounded-[40px] text-white text-center p-8"
            >
              <GitMerge size={80} className="mb-4 animate-bounce" />
              <h2 className="text-3xl font-black italic">COMMIT SUCCESS</h2>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-10 flex items-center gap-12">
        <button onClick={() => handleSwipe("rebase")} className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gray-300 shadow-xl border-2 border-transparent hover:border-rose-100 transition-all active:scale-90">
          <GitBranch size={28} />
        </button>
        <button onClick={() => handleSwipe("merge")} className="w-20 h-20 bg-[#FF1E56] rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-white transition-all active:scale-90">
          <GitMerge size={36} />
        </button>
      </div>
    </div>
  );
}

function FinalMirrorMessage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full h-screen bg-white flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10 max-w-sm">
        <div className="mb-8 flex justify-center">
          <div className="p-6 bg-rose-50 rounded-full border-4 border-rose-100 shadow-inner">
             <CheckCircle2 size={80} className="text-[#FF1E56]" />
          </div>
        </div>
        <h2 className="text-4xl font-serif font-black text-gray-800 mb-6 leading-tight">Good Choice By The Way</h2>
        <p className="text-xl font-medium text-[#D68297] italic mb-12">"Thank god it was all me!" </p>
        <button onClick={() => window.location.reload()} className="px-12 py-5 bg-[#FF1E56] text-white rounded-full font-black shadow-2xl hover:bg-[#D61E46] transition-all uppercase tracking-widest">
           Return to Mainframe
        </button>
      </div>
    </motion.div>
  );
}