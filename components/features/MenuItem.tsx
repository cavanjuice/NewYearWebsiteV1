"use client";

import { motion } from "framer-motion";

interface MenuItemProps {
  name: string;
  description: string;
  chef: string;
  index: number;
}

export function MenuItem({ name, description, chef, index }: MenuItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col items-center text-center space-y-2 py-4"
    >
      <div className="w-full flex items-baseline justify-center gap-4 relative">
        <h3 className="font-display text-2xl text-midnight shrink-0 group-hover:text-gold transition-colors duration-300">
          {name}
        </h3>
      </div>
      
      <p className="font-body text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      
      <div className="text-[10px] font-accent tracking-widest text-sage uppercase opacity-60 group-hover:opacity-100 transition-opacity">
        By {chef}
      </div>
    </motion.div>
  );
}
