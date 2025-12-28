"use client";

import { motion } from "framer-motion";
import { ActCard } from "@/components/features/ActCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ACTS } from "@/lib/data";

export default function ActsGallery() {
  return (
    <main className="min-h-screen bg-champagne px-4 py-8 md:py-20">
      
      {/* Nav */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-32 mt-12 md:mt-0">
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
        <header className="mb-24 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-6xl md:text-[10rem] leading-[0.9] md:leading-[0.8] tracking-tighter text-midnight">
              The<br/>Acts
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end border-t border-midnight/10 pt-8"
          >
            <p className="font-body text-base md:text-xl max-w-sm text-text-secondary">
              A collection of creative contributions, gifts, and performances from the night.
            </p>
            <div className="font-accent text-xs tracking-widest mt-8 md:mt-0">
              {ACTS.length} EXHIBITS
            </div>
          </motion.div>
        </header>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-32">
          {ACTS.map((act, idx) => (
            <Link key={act.id} href={`/2025/acts/${act.id}`}>
               <ActCard act={act} index={idx} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
