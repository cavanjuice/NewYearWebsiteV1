"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, Wine, Music, Sparkles } from "lucide-react";
import Link from "next/link";

export default function HostPage() {
  return (
    <main className="min-h-screen bg-midnight text-champagne px-4 py-8 md:py-20 selection:bg-gold selection:text-midnight">
      {/* Background */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none" />
      
      {/* Nav */}
      <div className="max-w-4xl mx-auto mb-16 md:mb-24 mt-12 md:mt-0 relative z-10">
        <Link 
          href="/2025" 
          className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-white/50 hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          BACK TO HUB
        </Link>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <header className="text-center space-y-8 mb-24">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-gold/30 rounded-full text-gold font-accent text-xs tracking-widest uppercase mb-6">
                <Heart size={14} fill="currentColor" /> The Host
              </div>
              <h1 className="font-display text-6xl md:text-9xl tracking-tighter text-champagne mb-4">
                Alex &<br/>Sarah
              </h1>
              <p className="font-body text-xl md:text-2xl text-white/70 italic max-w-lg mx-auto">
                "For opening their doors, their wine cellar, and their patience to us all."
              </p>
           </motion.div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            
            {/* Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="aspect-[3/4] bg-white/5 border border-white/10 p-8 flex items-center justify-center rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
            >
               <div className="text-center space-y-4 opacity-50">
                  <div className="w-24 h-24 mx-auto rounded-full bg-champagne/10 flex items-center justify-center">
                     <Sparkles size={24} className="text-champagne/50" />
                  </div>
                  <p className="font-accent text-xs tracking-widest uppercase">Host Portrait</p>
               </div>
            </motion.div>

            {/* Thank You Form */}
            <div className="flex flex-col justify-center space-y-12">
               <div className="space-y-6">
                  <h2 className="font-display text-4xl">Say Thanks</h2>
                  <p className="font-body text-white/60">
                    Did you enjoy the evening? Leave a quick note for the hosts to read later.
                  </p>
               </div>

               <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Thanks sent! (Simulated)"); }}>
                  <div className="space-y-2">
                    <label className="text-xs font-accent uppercase tracking-widest text-gold">Category</label>
                    <div className="flex gap-4">
                       <button type="button" className="flex-1 py-3 border border-white/20 hover:bg-white/5 transition-colors font-accent text-xs uppercase flex items-center justify-center gap-2">
                         <Wine size={14} /> The Food
                       </button>
                       <button type="button" className="flex-1 py-3 border border-white/20 hover:bg-white/5 transition-colors font-accent text-xs uppercase flex items-center justify-center gap-2">
                         <Music size={14} /> The Vibe
                       </button>
                    </div>
                  </div>
                  
                  <textarea 
                    placeholder="Your message..." 
                    className="w-full h-32 bg-transparent border-b border-white/20 py-2 font-hand text-xl text-champagne focus:outline-none focus:border-gold resize-none"
                  />
                  
                  <button className="w-full py-4 bg-champagne text-midnight font-accent text-xs tracking-widest uppercase hover:bg-gold transition-colors">
                    Send Gratitude
                  </button>
               </form>
            </div>

        </div>

      </div>
    </main>
  );
}
