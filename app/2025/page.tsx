"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/core/ScrollReveal";
import Link from "next/link";
import { Star } from "lucide-react";

export default function YearHub() {
  const cards = [
    { title: "Acts", subtitle: "12 performances", link: "/2025/acts", delay: 0.1 },
    { title: "Guests", subtitle: "18 friends", link: "/2025/guests", delay: 0.2 },
    { title: "Menu", subtitle: "Le Dîner", link: "/2025/menu", delay: 0.3 },
    { title: "Memories", subtitle: "47 moments", link: "/2025/memories", delay: 0.4 },
  ];

  return (
    <main className="min-h-screen w-full px-4 py-20 bg-champagne text-midnight overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
        
        {/* Header */}
        <header className="space-y-6 text-center md:text-left mt-12 md:mt-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-2"
          >
            <span className="font-accent text-xs md:text-sm tracking-widest uppercase text-sage">New Year's Eve</span>
            <h1 className="font-display text-6xl md:text-9xl tracking-tighter text-midnight">2025</h1>
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:items-center text-text-secondary font-body text-base md:text-lg">
              <span>Paris, France</span>
              <span className="hidden md:inline"></span>
              <span>Midnight in Paris</span>
            </div>
          </motion.div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              delay={0.5 + card.delay}
              className="group relative aspect-[3/4] border border-midnight/10 bg-white/40 backdrop-blur-sm p-6 md:p-8 flex flex-col justify-end hover:bg-white/80 transition-colors duration-500 cursor-pointer overflow-hidden"
            >
              <Link href={card.link} className="absolute inset-0" />
              <div className="space-y-2 z-10 pointer-events-none">
                <h3 className="font-display text-3xl md:text-4xl group-hover:translate-x-2 transition-transform duration-500">
                  {card.title}
                </h3>
                <p className="font-accent text-[10px] md:text-xs tracking-widest text-text-secondary">
                  {card.subtitle}
                </p>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                
              </div>
              <div className="md:hidden absolute bottom-4 right-4 opacity-20 text-xs pointer-events-none">
                Tap
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Featured Act Section - Now Implemented */}
        <ScrollReveal delay={0.6} className="w-full">
           <div className="relative w-full aspect-[2/1] bg-midnight text-champagne p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent z-10" />
              {/* Abstract Background Element of some kind could go here */}
              <div className="absolute right-0 top-0 h-full w-2/3 bg-gold/10 opacity-30 transform -skew-x-12" />

              <div className="relative z-20 max-w-xl space-y-4 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 text-gold font-accent text-xs tracking-widest uppercase mb-2">
                    <Star size={14} fill="currentColor" /> Feature of the Night
                  </div>
                  <h2 className="font-display text-4xl md:text-6xl">The Candle Chandelier</h2>
                  <p className="font-body text-white/70 text-base md:text-lg max-w-md">
                    "Wax dripping into architecture that became a limbo pole."  A masterclass in accidental sculpture by Sofia.
                  </p>
                  <Link href="/2025/acts" className="inline-block mt-4 px-6 py-3 border border-champagne/30 hover:bg-champagne hover:text-midnight transition-colors duration-300 font-accent text-xs uppercase tracking-widest">
                    View Exhibit
                  </Link>
              </div>
           </div>
        </ScrollReveal>

      </div>
    </main>
  );
}
