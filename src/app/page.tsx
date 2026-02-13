"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; 

import ValentineHub from "@/components/ValentineHub";
import FictionalMatchQuiz from "@/components/FictionalMatchQuiz";
import DatePlanner from "@/components/DatePlanner"; 
import PairMatcher from "@/components/PairMatcher";   
import ValentineMaze from "@/components/ValentineMaze"; // Import your maze
import HeartBurst from "@/components/HeartBurst";
import FloatingHearts from "@/components/FloatingHearts";

export default function Home() {
  // Added 'MAZE' to the state types
  const [activeApp, setActiveApp] = useState<'HUB' | 'DATE_PLANNER' | 'PAIR_MATCHER' | 'COUPLE_MATCHER' | 'MAZE'>('HUB');

  return (
    <main className="relative min-h-screen bg-[#FDF2F5] overflow-hidden">
      {/* Background: Hearts drift behind everything on the Hub */}
      {activeApp === 'HUB' && <FloatingHearts />}
      <HeartBurst />

      <AnimatePresence mode="wait">
        {activeApp === 'HUB' && (
          <motion.div key="hub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <ValentineHub onSelect={setActiveApp} />
          </motion.div>
        )}
        
        {/* The 4 Game Pages */}
        {activeApp === 'COUPLE_MATCHER' && <motion.div key="couple"><FictionalMatchQuiz /></motion.div>}
        {activeApp === 'DATE_PLANNER' && <motion.div key="date"><DatePlanner /></motion.div>}
        {activeApp === 'PAIR_MATCHER' && <motion.div key="pair"><PairMatcher /></motion.div>}
        {activeApp === 'MAZE' && <motion.div key="maze"><ValentineMaze /></motion.div>}
      </AnimatePresence>

      {/* Back Button for all 4 games */}
      {activeApp !== 'HUB' && (
        <motion.button 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setActiveApp('HUB')}
          className="absolute top-6 left-6 z-[110] px-6 py-2 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-[#D68297] shadow-lg border border-rose-100 hover:bg-rose-50 transition-all active:scale-95"
        >
          ← Back to Dashboard
        </motion.button>
      )}
    </main>
  );
}