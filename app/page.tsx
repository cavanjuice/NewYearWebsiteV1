"use client";

import { useState } from "react";
import { AccessGate } from "@/components/features/AccessGate";

export default function Home() {
  const [isEntering, setIsEntering] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-warmth opacity-20" />
      
      <div className="z-10 text-center space-y-8 px-4">
        <h1 className="font-display text-6xl md:text-9xl text-midnight tracking-tight">
          Acte de Minuit
        </h1>
        <p className="font-body text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto">
          Where every friend is an artist
          <br />
          and every moment, an act.
        </p>
        <button 
          onClick={() => setIsEntering(true)}
          className="px-8 py-4 bg-midnight text-champagne font-accent text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 rounded-sm"
        >
          Enter the Archive
        </button>
      </div>

      <AccessGate 
        isOpen={isEntering} 
        onClose={() => setIsEntering(false)} 
      />
    </main>
  );
}
