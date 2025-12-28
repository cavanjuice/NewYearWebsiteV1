"use client";

import { motion } from "framer-motion";
import { MenuItem } from "@/components/features/MenuItem";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const MENU = {
  aperitifs: [
    { name: "The Midnight Spritz", description: "Prosecco, elderflower, blackberry liqueur, gold dust.", chef: "Maria" },
    { name: "Velvet Old Fashioned", description: "Bourbon, smoked maple syrup, angostura.", chef: "Lucas" },
  ],
  smallBites: [
    { name: "Oven Bites", description: "Puff pastry crowns with caramelized onion and brie.", chef: "Alexander" },
    { name: "Truffle Arancini", description: "Crispy risotto balls with black truffle heart.", chef: "Elise" },
    { name: "Salmon Tartare", description: "Fresh salmon in soy-yuzu dressing on rice crackers.", chef: "Hugo" },
  ],
  mainCourse: [
    { name: "Le Grand Rôti", description: "Slow-roasted lamb shoulder with pomegranate glaze.", chef: "Marcus" },
    { name: "Root Vegetable Gratin", description: "Layered potatoes and parsnips in saffron cream.", chef: "Lena" },
    { name: "Winter Salad", description: "Radicchio, fennel, orange segments, toasted walnuts.", chef: "Anna" },
  ],
  dessert: [
    { name: "The Dessert Tower", description: "Macarons, choux puffs, and chocolate dipped fruits.", chef: "Anna & Sofia" },
    { name: "Champagne Jelly", description: "Set champagne with suspended berries.", chef: "Clara" },
  ],
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-champagne px-4 py-8 md:py-20">
      
      {/* Nav */}
      <div className="max-w-7xl mx-auto mb-12 md:mb-24 mt-12 md:mt-0">
        <Link 
          href="/2025" 
          className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-text-secondary hover:text-midnight transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          BACK TO HUB
        </Link>
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Decorative Border */}
        <div className="absolute inset-0 border-[1px] border-midnight/5 m-4 pointer-events-none" />
        <div className="absolute inset-0 border-[1px] border-midnight/5 m-6 pointer-events-none" />

        {/* Content Container */}
        <div className="px-6 py-16 md:px-20 md:py-32 bg-white/40 backdrop-blur-sm shadow-sm space-y-16 md:space-y-20">
          
          {/* Header */}
          <header className="text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-accent text-xs tracking-[0.3em] text-gold uppercase">Le Dîner</span>
              <h1 className="font-display text-5xl md:text-8xl text-midnight mt-4 mb-2">Menu</h1>
              <div className="w-16 h-px bg-midnight/20 mx-auto" />
              <p className="font-hand text-xl md:text-2xl text-text-secondary mt-4 rotate-[-2deg]">New Year's Eve 2025</p>
            </motion.div>
          </header>

          {/* Course: Apéritifs */}
          <section className="space-y-8 md:space-y-12">
            <div className="text-center space-y-2">
              <h2 className="font-display text-2xl md:text-4xl text-midnight italic">Apéritifs</h2>
              <div className="w-8 h-px bg-gold/50 mx-auto" />
            </div>
            <div className="space-y-6 md:space-y-8">
              {MENU.aperitifs.map((item, i) => (
                <MenuItem key={item.name} {...item} index={i} />
              ))}
            </div>
          </section>

          {/* Course: Small Bites */}
          <section className="space-y-8 md:space-y-12">
            <div className="text-center space-y-2">
              <h2 className="font-display text-2xl md:text-4xl text-midnight italic">Pour Commencer</h2>
              <div className="w-8 h-px bg-gold/50 mx-auto" />
            </div>
            <div className="space-y-6 md:space-y-8">
              {MENU.smallBites.map((item, i) => (
                <MenuItem key={item.name} {...item} index={i} />
              ))}
            </div>
          </section>

          {/* Course: Mains */}
          <section className="space-y-8 md:space-y-12">
            <div className="text-center space-y-2">
              <h2 className="font-display text-2xl md:text-4xl text-midnight italic">Le Plat Principal</h2>
              <div className="w-8 h-px bg-gold/50 mx-auto" />
            </div>
            <div className="space-y-6 md:space-y-8">
              {MENU.mainCourse.map((item, i) => (
                <MenuItem key={item.name} {...item} index={i} />
              ))}
            </div>
          </section>

          {/* Course: Dessert */}
          <section className="space-y-8 md:space-y-12">
            <div className="text-center space-y-2">
              <h2 className="font-display text-2xl md:text-4xl text-midnight italic">Desserts</h2>
              <div className="w-8 h-px bg-gold/50 mx-auto" />
            </div>
            <div className="space-y-6 md:space-y-8">
              {MENU.dessert.map((item, i) => (
                <MenuItem key={item.name} {...item} index={i} />
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center pt-8 md:pt-12 border-t border-midnight/5">
             <p className="font-accent text-[10px] tracking-widest text-text-secondary uppercase">
               Bon Appétit  2025
             </p>
          </footer>

        </div>
      </div>
    </main>
  );
}
