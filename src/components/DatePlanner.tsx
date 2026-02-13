"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, MapPin, Utensils, Sparkles, Check, Shuffle } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

const DATE_STAGES = [
  { id: "food", label: "Choose a Flavor", icon: <Utensils /> },
  { id: "vibe", label: "Select a Vibe", icon: <Sparkles /> },
  { id: "spot", label: "Pick a Setting", icon: <MapPin /> }
];

const OPTIONS = {
  food: [
    { id: 1, name: "Handmade Pasta", img: "/planner/food_1.jpg" },
    { id: 2, name: "Midnight Sushi", img: "/planner/food_2.jpg" },
    { id: 3, name: "Street Tacos", img: "/planner/food_3.jpg" },
    { id: 4, name: "Artisan Dessert", img: "/planner/food_4.jpg" },
  ],
  vibe: [
    { id: 1, name: "Live Jazz Night", img: "/planner/vibe_1.jpg" },
    { id: 2, name: "Arcade Battle", img: "/planner/vibe_2.jpg" },
    { id: 3, name: "Stargazing", img: "/planner/vibe_3.jpg" },
    { id: 4, name: "Pottery Class", img: "/planner/vibe_4.jpg" },
  ],
  spot: [
    { id: 1, name: "Rooftop Garden", img: "/planner/spot_1.jpg" },
    { id: 2, name: "Hidden Speakeasy", img: "/planner/spot_2.jpg" },
    { id: 3, name: "Beachfront Pier", img: "/planner/spot_3.jpg" },
    { id: 4, name: "Cozy Cabin", img: "/planner/spot_4.jpg" },
  ]
};

export default function DatePlanner() {
  const [stageIndex, setStageIndex] = useState(0);
  const [optionIndex, setOptionIndex] = useState(0);
  const [itinerary, setItinerary] = useState<any[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentStage = DATE_STAGES[stageIndex];
  const currentOptions = OPTIONS[currentStage.id as keyof typeof OPTIONS];

  // Logic to reset the planner without reloading the page
  const resetPlanner = () => {
    setStageIndex(0);
    setOptionIndex(0);
    setItinerary([]);
    setShowResult(false);
  };

  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "right") {
      const selected = currentOptions[optionIndex];
      progressStage(selected);
    } else {
      if (optionIndex < currentOptions.length - 1) {
        setOptionIndex(optionIndex + 1);
      } else {
        setOptionIndex(0); 
      }
    }
  };

  // Logic for the Surprise Me button
  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * currentOptions.length);
    const selected = currentOptions[randomIndex];
    progressStage(selected);
  };

  const progressStage = (item: any) => {
    setItinerary([...itinerary, { ...item, type: currentStage.id }]);
    if (stageIndex < DATE_STAGES.length - 1) {
      setStageIndex(stageIndex + 1);
      setOptionIndex(0);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) return <ItineraryView itinerary={itinerary} reset={resetPlanner} />;

  return (
    <div className="relative w-full h-screen bg-[#FDF2F5] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Visual background flair */}
      <FloatingHearts />

      {/* Progress Header */}
      <div className="relative z-10 mb-12 flex flex-col items-center">
        <div className="flex gap-2 mb-4">
          {DATE_STAGES.map((_, i) => (
            <div key={i} className={`h-1.5 w-8 rounded-full transition-all ${i <= stageIndex ? 'bg-[#D68297]' : 'bg-rose-100'}`} />
          ))}
        </div>
        <h2 className="text-3xl font-serif font-black text-gray-800">{currentStage.label}</h2>
      </div>

      {/* Swipe Deck */}
      <div className="relative z-10 w-full max-w-sm aspect-[3/4]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${stageIndex}-${optionIndex}`}
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -50 }}
            className="absolute inset-0 bg-white rounded-[40px] shadow-2xl border-8 border-white overflow-hidden group"
          >
            <img src={currentOptions[optionIndex].img} className="w-full h-full object-cover" alt="Option" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-3xl font-bold">{currentOptions[optionIndex].name}</h3>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Swipe Controls with Surprise Me added */}
      <div className="relative z-10 mt-12 flex items-center gap-6">
        <button 
          onClick={() => handleSwipe("left")}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-xl border-2 border-transparent hover:border-gray-100 transition-all active:scale-90"
        >
          <X size={28} />
        </button>

        <button 
          onClick={handleSurpriseMe}
          className="px-6 py-4 bg-white text-[#D68297] rounded-full flex items-center gap-2 font-black text-xs uppercase tracking-widest shadow-xl border-2 border-rose-100 hover:bg-rose-50 transition-all active:scale-95"
        >
          <Shuffle size={18} /> Surprise Me
        </button>

        <button 
          onClick={() => handleSwipe("right")}
          className="w-18 h-18 bg-[#FF1E56] rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-white transition-all active:scale-90"
        >
          <Heart size={36} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}

function ItineraryView({ itinerary, reset }: { itinerary: any[], reset: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="w-full h-screen bg-white flex flex-col items-center justify-center p-8 overflow-hidden relative"
    >
      <FloatingHearts />
      <div className="max-w-md w-full text-center relative z-10">
        <div className="mb-6 flex justify-center"><Check className="text-green-500" size={64} /></div>
        <h2 className="text-4xl font-serif font-black mb-2 text-gray-800">Itinerary Blueprint</h2>
        <p className="text-gray-500 mb-10 uppercase tracking-widest text-[10px] font-black">Your perfect night is architected</p>
        
        <div className="space-y-4">
          {itinerary.map((item, i) => (
            <div key={i} className="flex items-center gap-6 p-4 bg-rose-50 rounded-3xl border-2 border-white shadow-sm">
              <img src={item.img} className="w-16 h-16 rounded-2xl object-cover shadow-md" alt={item.name} />
              <div className="text-left">
                <p className="text-[10px] font-black uppercase text-[#D68297] tracking-tighter">{item.type}</p>
                <h4 className="text-lg font-bold text-gray-800">{item.name}</h4>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={reset}
          className="mt-12 px-10 py-4 bg-[#FF1E56] text-white rounded-full font-black shadow-xl hover:bg-[#E01D4E] transition-all"
        >
          TRY AGAIN?
        </button>
      </div>
    </motion.div>
  );
}