"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

// Grid configuration for a full-screen feel
const GRID_SIZE = 12; 

export default function ValentineMaze() {
  const [playerPosition, setPlayerPosition] = useState({ x: 0, y: 0 });
  const [hasWon, setHasWon] = useState(false);

  // Example maze data - 1 is wall (tulip), 0 is path
  const maze = [
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0],
    [1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0],
    [0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0],
    [1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  ];

  const target = { x: 11, y: 11 };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (hasWon) return;
      let { x, y } = playerPosition;
      if (e.key === "ArrowUp" && y > 0 && maze[y-1][x] === 0) y--;
      if (e.key === "ArrowDown" && y < GRID_SIZE - 1 && maze[y+1][x] === 0) y++;
      if (e.key === "ArrowLeft" && x > 0 && maze[y][x-1] === 0) x--;
      if (e.key === "ArrowRight" && x < GRID_SIZE - 1 && maze[y][x+1] === 0) x++;
      
      setPlayerPosition({ x, y });
      if (x === target.x && y === target.y) setHasWon(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playerPosition, hasWon]);

  return (
    <div className="w-full h-screen bg-[#FDF2F5] flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-black text-[#D68297] font-serif mb-2">The Love Labyrinth</h1>
        <p className="text-gray-400 text-sm font-medium">Find your way to her heart</p>
      </div>

      {/* THE MAZE CONTAINER: Set to fill as much space as possible while staying square */}
      <div className="relative bg-white rounded-[40px] shadow-2xl p-8 border-8 border-rose-50 max-w-[90vh] aspect-square w-full flex items-center justify-center overflow-hidden">
        <div 
          className="grid gap-1 w-full h-full"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))` 
          }}
        >
          {maze.map((row, y) => 
            row.map((cell, x) => (
              <div 
                key={`${x}-${y}`} 
                className={`relative flex items-center justify-center rounded-md transition-all duration-300
                  ${cell === 1 ? 'bg-rose-50/50 text-rose-300' : 'bg-transparent'}
                  ${playerPosition.x === x && playerPosition.y === y ? 'z-10' : 'z-0'}
                `}
              >
                {cell === 1 && <span className="text-lg">🌷</span>}
                {x === target.x && y === target.y && !hasWon && <span className="text-2xl animate-pulse">👰</span>}
                
                {playerPosition.x === x && playerPosition.y === y && (
                  <motion.div 
                    layoutId="player"
                    className="text-3xl filter drop-shadow-md"
                  >
                    👦
                  </motion.div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Win Overlay */}
        {hasWon && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center z-50 p-8 text-center"
          >
            <Heart className="text-[#D68297] mb-4 fill-current" size={64} />
            <h2 className="text-4xl font-black text-gray-900 mb-2 font-serif">Destiny Reached!</h2>
            <p className="text-gray-500 mb-8">You found the path through the tulips.</p>
            <button 
              onClick={() => { setPlayerPosition({ x: 0, y: 0 }); setHasWon(false); }}
              className="px-10 py-4 bg-[#D68297] text-white rounded-full font-black shadow-xl hover:bg-[#B45F76] transition-all"
            >
              PLAY AGAIN
            </button>
          </motion.div>
        )}
      </div>

      {/* Subtle Hint */}
      <div className="mt-8 flex gap-8 text-[10px] font-black uppercase tracking-widest text-[#D68297]/50">
        <div className="flex items-center gap-2"><span>👦</span> Start</div>
        <div className="flex items-center gap-2"><span>🌷</span> Obstacle</div>
        <div className="flex items-center gap-2"><span>👰</span> Destination</div>
      </div>
    </div>
  );
}