import FloatingHearts from "@/components/FloatingHearts";
import TinderCard from "@/components/TinderCard";
import Link from "next/link";

export default function MatchPage() {
  return (
    <main className="relative min-h-screen bg-pink-50 flex flex-col items-center justify-center overflow-hidden p-4">
      <FloatingHearts />
      
      <div className="z-10 flex flex-col items-center">
        <TinderCard />
        
        <Link 
          href="/" 
          className="mt-12 text-pink-400 hover:text-pink-600 transition-colors font-medium underline underline-offset-4"
        >
          ← Back to the Maze
        </Link>
      </div>
    </main>
  );
}