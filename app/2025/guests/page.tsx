"use client";

import { motion } from "framer-motion";
import { GuestCard } from "@/components/features/GuestCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const GUESTS = [
  { id: "1", name: "Sofia", role: "Guest", act: "The Candle Chandelier", superlative: "Most likely to start a cult" },
  { id: "2", name: "Marcus", role: "Host", act: "Rotating Sushi Table", superlative: "Best late-night DJ" },
  { id: "3", name: "Lena", role: "Host", act: "Rotating Sushi Table", superlative: "Most calm in a crisis" },
  { id: "4", name: "Alexander", role: "Guest", act: "Poem of Oven Bites", superlative: "Best toast giver" },
  { id: "5", name: "Thomas", role: "Guest", act: "Lottery Plates", superlative: "Most likely to win the lottery" },
  { id: "6", name: "Maria", role: "Guest", act: "Midnight Spritz", superlative: "Best laugh" },
  { id: "7", name: "Clara", role: "Guest", act: "The Invisible Choir", superlative: "Most artistic vision" },
  { id: "8", name: "David", role: "Guest", act: "The Invisible Choir", superlative: "Best dancer" },
  { id: "9", name: "Elise", role: "Guest", act: "Mystery Box", superlative: "Most mysterious" },
  { id: "10", name: "Hugo", role: "Guest", act: "Live Painting", superlative: "Most focused" },
  { id: "11", name: "Anna", role: "Guest", act: "Dessert Tower", superlative: "Sweetest soul" },
  { id: "12", name: "Lucas", role: "Guest", act: "Video Projections", superlative: "Tech wizard" },
];

export default function GuestDirectory() {
  return (
    <main className="min-h-screen bg-champagne px-4 py-8 md:py-20">
      
      {/* Nav */}
      <div className="max-w-7xl mx-auto mb-12 md:mb-32 mt-12 md:mt-0">
        <Link 
          href="/2025" 
          className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-text-secondary hover:text-midnight transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          BACK TO HUB
        </Link>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-16 md:mb-24 space-y-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-6xl md:text-[8rem] leading-[0.9] md:leading-[0.8] tracking-tighter text-midnight">
              The<br className="hidden md:block"/>Company
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end border-t border-midnight/10 pt-8"
          >
            <p className="font-body text-base md:text-lg max-w-sm text-text-secondary mx-auto md:mx-0">
              The artists, dreamers, and friends who made the night unforgettable.
            </p>
            <div className="font-accent text-xs tracking-widest mt-8 md:mt-0 opacity-50">
              {GUESTS.length} ATTENDEES
            </div>
          </motion.div>
        </header>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {GUESTS.map((guest, idx) => (
            <GuestCard key={guest.id} guest={guest} index={idx} />
          ))}
        </div>
      </div>
    </main>
  );
}
