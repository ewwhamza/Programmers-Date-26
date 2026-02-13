"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, CheckCircle2, Trophy, RefreshCcw, Play } from "lucide-react";
import FloatingHearts from "./FloatingHearts"; 

const CAROUSEL_IMAGES = [
  "/matches/1.jpg", "/matches/2.jpg", "/matches/3.jpg", "/matches/4.jpg",
  "/matches/5.jpg", "/matches/6.jpg", "/matches/7.jpg", "/matches/8.jpg",
  "/matches/9.jpg", "/matches/10.jpg", "/matches/1.jpg", "/matches/2.jpg"
];

// ... (Questions remain identical to your previous version)
const QUESTIONS = [
  {
    id: 1,
    text: "How do you handle a weekend with no plans?",
    options: [
      { text: "Prank calling the local radio station", metrics: { chaos: 4, wit: 2 } },
      { text: "Stargazing from the roof with a blanket", metrics: { romance: 4, extrovert: -2 } },
      { text: "Crashing a wedding we weren't invited to", metrics: { extrovert: 4, chaos: 2 } },
      { text: "Color-coding the pantry and checking the budget", metrics: { ambition: 4, chaos: -3 } }
    ]
  },
  {
    id: 2,
    text: "A stranger insults your partner's honor. You...",
    options: [
      { text: "Start a dramatic, poetic monologue in their defense", metrics: { romance: 3, wit: 2 } },
      { text: "Deliver a legendary, soul-crushing comeback", metrics: { wit: 5 } },
      { text: "Challenge them to a dual or high-stakes competition", metrics: { chaos: 3, ambition: 2 } },
      { text: "Ignore them; they aren't worth our time or energy", metrics: { ambition: 2, extrovert: -2 } }
    ]
  },
  {
    id: 3,
    text: "What is your 'Love Language'?",
    options: [
      { text: "In-depth competitive banter", metrics: { wit: 4, ambition: 2 } },
      { text: "Grand gestures and public declarations", metrics: { romance: 4, extrovert: 3 } },
      { text: "Quietly supporting each other's wild dreams", metrics: { ambition: 3, romance: 2, extrovert: -3 } },
      { text: "Absolute, unhinged chaotic energy together", metrics: { chaos: 5 } }
    ]
  },
  {
    id: 4,
    text: "Choose a dream home destination:",
    options: [
      { text: "A bustling penthouse in the heart of the city", metrics: { extrovert: 4, ambition: 3 } },
      { text: "A secret lair beneath an old mansion", metrics: { chaos: 3, romance: 2, extrovert: -4 } },
      { text: "A cozy house in the suburbs with a white fence", metrics: { romance: 3, chaos: -3 } },
      { text: "A spaceship drifting toward the unknown", metrics: { ambition: 5, chaos: 2 } }
    ]
  },
  {
    id: 5,
    text: "How do you apologize after a fight?",
    options: [
      { text: "With a 15-page letter and a boombox outside the window", metrics: { romance: 5 } },
      { text: "With a joke that makes them laugh in spite of themselves", metrics: { wit: 4, chaos: 2 } },
      { text: "By fixing whatever problem caused the fight", metrics: { ambition: 4, romance: -2 } },
      { text: "By suggesting a spontaneous road trip to forget it", metrics: { chaos: 4, extrovert: 2 } }
    ]
  },
  {
    id: 6,
    text: "Your career goals involve...",
    options: [
      { text: "World domination (for a good cause, mostly)", metrics: { ambition: 5, chaos: 2 } },
      { text: "Being the funniest person in the office", metrics: { wit: 4, extrovert: 3 } },
      { text: "Protecting the ones you love at all costs", metrics: { romance: 4, ambition: 2 } },
      { text: "I don't care as long as we are together", metrics: { romance: 5, ambition: -3 } }
    ]
  },
  {
    id: 7,
    text: "Pick a first date activity:",
    options: [
      { text: "A poetry slam followed by deep conversation", metrics: { romance: 3, extrovert: -2, wit: 2 } },
      { text: "Karaoke in front of a packed bar", metrics: { extrovert: 5, chaos: 2 } },
      { text: "An escape room (we HAVE to win)", metrics: { ambition: 4, wit: 2 } },
      { text: "Getting lost on purpose in a new city", metrics: { chaos: 5, romance: 2 } }
    ]
  },
  {
    id: 8,
    text: "What defines a 'Power Couple' to you?",
    options: [
      { text: "Sarcastic remarks and mutual respect", metrics: { wit: 5, ambition: 1 } },
      { text: "An unstoppable force against the world", metrics: { ambition: 4, chaos: 2 } },
      { text: "Dorky, matching outfits and inside jokes", metrics: { romance: 3, chaos: 3 } },
      { text: "Supporting each other's quiet growth", metrics: { romance: 3, extrovert: -4 } }
    ]
  },
  {
    id: 9,
    text: "What is your biggest pet peeve?",
    options: [
      { text: "Boring people who have no sense of adventure", metrics: { chaos: 3, wit: 2 } },
      { text: "People who don't take their goals seriously", metrics: { ambition: 5 } },
      { text: "A lack of passion or romantic effort", metrics: { romance: 5 } },
      { text: "Rude people who kill the social vibe", metrics: { extrovert: 5 } }
    ]
  },
  {
    id: 10,
    text: "Final choice: Destiny or Choice?",
    options: [
      { text: "Destiny. We were written in the stars.", metrics: { romance: 5, chaos: 2 } },
      { text: "Choice. We build our own empire together.", metrics: { ambition: 5, wit: 1 } },
      { text: "Chaos. Whatever happens, happens!", metrics: { chaos: 5, extrovert: 2 } },
      { text: "I'm just here for the snacks and the company.", metrics: { wit: 3, ambition: -4 } }
    ]
  }
];

export default function FictionalMatchQuiz() {
  const [gameState, setGameState] = useState<'START' | 'QUIZ' | 'RESULT'>('START');
  const [step, setStep] = useState(0);
  const [scoresA, setScoresA] = useState({ chaos: 5, romance: 5, extrovert: 5, ambition: 5, wit: 5 });
  const [scoresB, setScoresB] = useState({ chaos: 5, romance: 5, extrovert: 5, ambition: 5, wit: 5 });
  const [selectedA, setSelectedA] = useState<number | null>(null);
  const [selectedB, setSelectedB] = useState<number | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleSelect = (partner: 'A' | 'B', index: number, metrics: any) => {
    if (partner === 'A') {
      setSelectedA(index);
      setScoresA(prev => {
        const next = { ...prev };
        Object.keys(metrics).forEach(k => (next[k as keyof typeof next] += metrics[k]));
        return next;
      });
    } else {
      setSelectedB(index);
      setScoresB(prev => {
        const next = { ...prev };
        Object.keys(metrics).forEach(k => (next[k as keyof typeof next] += metrics[k]));
        return next;
      });
    }
  };

  const nextQuestion = () => {
    if (selectedA !== null && selectedB !== null) {
      if (step < QUESTIONS.length - 1) {
        setStep(step + 1);
        setSelectedA(null);
        setSelectedB(null);
      } else {
        submitQuiz();
      }
    }
  };

  const submitQuiz = async () => {
    const combined = {
      chaos: (scoresA.chaos + scoresB.chaos) / 2,
      romance: (scoresA.romance + scoresB.romance) / 2,
      extrovert: (scoresA.extrovert + scoresB.extrovert) / 2,
      ambition: (scoresA.ambition + scoresB.ambition) / 2,
      wit: (scoresA.wit + scoresB.wit) / 2,
    };

    const res = await fetch("/api/match", {
      method: "POST",
      body: JSON.stringify({ scores: combined }),
    });
    const data = await res.json();
    setResult(data);
    setGameState('RESULT');
    
    window.dispatchEvent(new CustomEvent("trigger-burst", {
      detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    }));
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {gameState === 'QUIZ' && <FloatingHearts />}

      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StartScreen onStart={() => setGameState('QUIZ')} />
          </motion.div>
        )}

        {gameState === 'QUIZ' && (
          <motion.div 
            key="quiz" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex w-full h-screen relative bg-rose-50 select-none"
          >
            <PartnerSide partner="A" question={QUESTIONS[step]} selected={selectedA} onSelect={(i, m) => handleSelect('A', i, m)} />
            
            <div className="w-1 bg-white relative z-20 shadow-sm flex items-center justify-center">
              <div className="bg-white p-3 rounded-full shadow-lg border-2 border-rose-100">
                 <Heart className="text-[#C77085]" fill="currentColor" size={24} />
              </div>
            </div>

            <PartnerSide partner="B" question={QUESTIONS[step]} selected={selectedB} onSelect={(i, m) => handleSelect('B', i, m)} />

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
              <div className="bg-white/80 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-rose-400 border border-rose-100">
                Question {step + 1} / 10
              </div>
              
              <AnimatePresence>
                {selectedA !== null && selectedB !== null && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={nextQuestion}
                    className="px-10 py-4 bg-[#C77085] text-white rounded-full font-black shadow-2xl hover:bg-[#B45F76] transition-all flex items-center gap-2"
                  >
                    {step === QUESTIONS.length - 1 ? "REVEAL OUR FATE" : "CONTINUE JOURNEY"}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {gameState === 'RESULT' && (
          <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ResultDisplay result={result} reset={() => window.location.reload()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-Components ---
function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative w-full h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#E295A8] via-[#D68297] to-[#C77085] flex items-center justify-center overflow-hidden select-none">
      
      {/* BACKGROUND: High Visibility Grid */}
      <div className="absolute inset-0 z-0 grid grid-cols-4 gap-4 p-4 pointer-events-none opacity-80">
        {CAROUSEL_IMAGES.map((img, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, i % 2 === 0 ? -40 : 40, 0],
              // High pulse range ensures they never fade too much
              opacity: [0.6, 0.9, 0.6] 
            }}
            transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-64 rounded-2xl bg-white/20 overflow-hidden shadow-xl border border-white/10"
          >
            {/* Removed grayscale and overlay blend modes so the photos actually show */}
            <img 
              src={img} 
              alt="Couple" 
              className="w-full h-full object-cover brightness-110 contrast-110" 
            />
          </motion.div>
        ))}
      </div>

      {/* MAIN CARD: Premium Solid Look */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center text-center p-12 bg-white rounded-[40px] border-4 border-[#F0C0D0] shadow-2xl shadow-rose-900/40 max-w-xl"
      >
        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="bg-rose-50 p-5 rounded-full shadow-md mb-8 border-2 border-rose-200"
        >
          <Heart className="text-[#D68297]" fill="currentColor" size={48} />
        </motion.div>

        <h1 className="text-7xl font-black font-serif tracking-tighter mb-4 drop-shadow-sm bg-gradient-to-br from-[#C77085] to-[#E295A8] bg-clip-text text-transparent">
          Fated<span className="text-[#F0C0D0]">Matches</span>
        </h1>
        
        <p className="text-rose-700 text-xl font-medium leading-relaxed mb-12 opacity-90 max-w-md">
          Step into the multiverse. Discover which legendary couple embodies your combined soul signature.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="group relative flex items-center gap-4 px-14 py-6 bg-gradient-to-r from-[#D68297] to-[#C77085] text-white rounded-full font-black text-2xl shadow-xl hover:shadow-rose-500/50 transition-all"
        >
          <Play fill="currentColor" size={28} />
          BEGIN THE RITE
          <div className="absolute inset-0 rounded-full bg-white/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </motion.div>
    </div>
  );
}

function PartnerSide({ partner, question, selected, onSelect }: any) {
  return (
    <div className={`w-1/2 h-full flex flex-col items-center justify-center p-12 transition-colors duration-500 ${partner === 'A' ? 'bg-white' : 'bg-rose-50/20'}`}>
      <div className="mb-12 text-center">
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-rose-200">Partner {partner}</span>
        <h2 className="text-3xl font-serif text-gray-800 mt-2 max-w-sm leading-snug">{question.text}</h2>
      </div>
      <div className="grid gap-3 w-full max-w-sm">
        {question.options.map((opt: any, i: number) => (
          <button key={i} onClick={() => onSelect(i, opt.metrics)}
            className={`p-5 rounded-2xl border-2 transition-all text-left text-sm font-medium flex justify-between items-center group
              ${selected === i ? 'border-[#C77085] bg-rose-50 text-[#C77085] shadow-md ring-4 ring-[#C77085]/10' : 'border-gray-50 bg-white text-gray-500 hover:border-rose-200'}`}
          >
            {opt.text}
            {selected === i && <CheckCircle2 className="text-[#C77085]" size={20} />}
          </button>
        ))}
      </div>
    </div>
  );
}
function ResultDisplay({ result, reset }: { result: any, reset: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[100] bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-rose-50 via-white to-rose-100 flex flex-col items-center justify-center p-6 text-center select-none"
    >
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E295A8] via-[#D68297] to-[#C77085]" />

      <div className="max-w-md w-full">
        {/* Celebration Icon */}
        <motion.div 
          initial={{ scale: 0, rotate: -180 }} 
          animate={{ scale: 1, rotate: 0 }} 
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        >
          <Trophy className="mx-auto text-yellow-400 mb-4 filter drop-shadow-md" size={80} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-[#D68297] uppercase tracking-[0.3em] text-[10px] font-black mb-2">
            The Oracle has spoken
          </h3>
          <h2 className="text-5xl font-serif text-gray-900 mb-8 leading-tight tracking-tighter">
            {result.name}
          </h2>
        </motion.div>
        
        {/* Featured Image Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative mb-10 rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(199,112,133,0.3)] border-[12px] border-white aspect-[4/5]"
        >
          <img 
            src={result.image} 
            alt={result.name} 
            className="w-full h-full object-cover" 
          />
          
          {/* Quote Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-left">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-white italic text-xl font-medium leading-relaxed"
            >
              "{result.quote}"
            </motion.p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col gap-6 items-center"
        >
          <button 
            onClick={reset} 
            className="group flex items-center gap-2 px-8 py-3 bg-white border-2 border-[#D68297] text-[#D68297] rounded-full font-bold hover:bg-[#D68297] hover:text-white transition-all shadow-lg active:scale-95 uppercase tracking-widest text-xs"
          >
            <RefreshCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
            Recalculate Destiny
          </button>
          
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">
            Shared soul signature detected.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}