"use client";

import { motion } from "framer-motion";
import { User, Sparkles } from "lucide-react";

interface Guest {
  id: string;
  name: string;
  role: string;
  act: string;
  superlative: string;
}

interface GuestCardProps {
  guest: Guest;
  index: number;
}

export function GuestCard({ guest, index }: GuestCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white/5 border border-white/10 p-6 flex flex-col items-center text-center space-y-4 hover:bg-white/10 transition-colors duration-300"
    >
      {/* Avatar Placeholder */}
      <div className="relative w-24 h-24 rounded-full bg-midnight/30 flex items-center justify-center border border-white/10 group-hover:border-gold/50 transition-colors overflow-hidden">
        <User className="text-white/20 w-8 h-8" />
        <div className="absolute inset-0 bg-gradient-to-tr from-midnight/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="font-display text-2xl text-midnight group-hover:text-gold transition-colors">
          {guest.name}
        </h3>
        <p className="font-accent text-[10px] tracking-widest text-text-secondary uppercase">
          {guest.role}
        </p>
      </div>

      <div className="w-8 h-px bg-white/10 group-hover:bg-gold/50 transition-colors" />

      {/* Details */}
      <div className="space-y-2">
        <div className="text-sm font-body italic text-text-secondary">
          "{guest.superlative}"
        </div>
        <div className="text-[10px] font-accent text-sage flex items-center justify-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
          <Sparkles size={10} />
          {guest.act}
        </div>
      </div>
    </motion.div>
  );
}
