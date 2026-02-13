"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Code, Users, Map, Mail, X } from "lucide-react";
import LoveLetterWidget from "./LoveLetterWidget"; 

export default function ValentineHub({ onSelect }: any) {
  const [isOracleOpen, setIsOracleOpen] = useState(false);

  const games = [
    { id: 'DATE_PLANNER', title: "Date Planner", desc: "Plan your dream night.", icon: <Calendar />, color: "bg-rose-400" },
    { id: 'PAIR_MATCHER', title: "Dev Matcher", desc: "Find your coding half.", icon: <Code />, color: "bg-indigo-400" },
    { id: 'COUPLE_MATCHER', title: "Couple Matcher", desc: "Your fictional destiny.", icon: <Users />, color: "bg-[#D68297]" }
  ];

  return (
    <div className="relative h-screen w-full flex items-center justify-center p-8 select-none">
      
      {/* LEFT: Minimalist Maze Portal */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onSelect('MAZE')}
          className="w-20 h-20 bg-white rounded-full shadow-2xl border-4 border-rose-100 flex items-center justify-center text-[#D68297] hover:bg-rose-50 transition-colors"
        >
          <Map size={32} />
        </motion.button>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D68297]">Maze</span>
      </div>

      {/* CENTER: Main Game Menu (The focal point) */}
      <div className="flex flex-col items-center max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-black text-gray-900 font-serif tracking-tighter drop-shadow-sm">
            Love<span className="text-[#D68297]">Lab</span>
          </h1>
          <p className="text-gray-400 font-medium tracking-wide">Select your experiment.</p>
        </div>

        <div className="flex flex-col gap-4 w-full">
          {games.map((game) => (
            <motion.button
              key={game.id}
              whileHover={{ scale: 1.02, x: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(game.id)}
              className="flex items-center gap-6 p-6 bg-white rounded-[32px] shadow-xl border-2 border-transparent hover:border-rose-100 transition-all text-left"
            >
              <div className={`p-4 rounded-2xl ${game.color} text-white shadow-lg`}>
                {game.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 tracking-tight">{game.title}</h3>
                <p className="text-gray-400 text-sm font-medium">{game.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* BOTTOM RIGHT: The Floating Oracle FAB */}
      <div className="absolute bottom-12 right-12 z-[100] flex flex-col items-end">
        <AnimatePresence>
          {isOracleOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="mb-6" // Adds clear breathing room between letter and button
            >
              {/* RENDERING ONLY THE WIDGET: No extra white boxes here! */}
              <LoveLetterWidget onClose={() => setIsOracleOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Mail Button: Simple and Vibrant */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOracleOpen(!isOracleOpen)}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl border-4 border-white transition-all
            ${isOracleOpen ? 'bg-white text-rose-500 border-rose-500' : 'bg-[#FF1E56] text-white'}
          `}
        >
          {isOracleOpen ? <X size={32} /> : <Mail size={32} />}
        </motion.button>
      </div>
    </div>
  );
}