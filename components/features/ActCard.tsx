"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Act {
  id: string;
  number: string;
  title: string;
  creator: string;
  category: string;
  description: string;
}

interface ActCardProps {
  act: Act;
  index: number;
}

export function ActCard({ act, index }: ActCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();

    if (rect) {
      const width = rect.width;
      const height = rect.height;

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;

      x.set(xPct);
      y.set(yPct);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative aspect-[3/4] w-full cursor-pointer group perspective-1000"
    >
      <div 
        className="absolute inset-0 bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl rounded-sm overflow-hidden transition-colors duration-500 group-hover:bg-white/10"
        style={{ transform: "translateZ(0px)" }}
      >
        {/* Placeholder Gradient Art */}
        <div className="absolute inset-0 bg-gradient-to-br from-midnight/20 to-transparent mix-blend-overlay group-hover:opacity-50 transition-opacity" />
        
        {/* Category Badge */}
        <div 
          className="absolute top-4 right-4 px-2 py-1 border border-white/20 rounded-full text-[10px] uppercase tracking-widest text-text-secondary z-20 group-hover:border-gold group-hover:text-gold transition-colors"
          style={{ transform: "translateZ(20px)" }}
        >
          {act.category}
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 space-y-4" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-baseline justify-between border-b border-white/10 pb-4 group-hover:border-gold/50 transition-colors">
            <span className="font-accent text-xs text-sage">No. {act.number}</span>
            <span className="font-accent text-xs text-text-secondary">{act.creator}</span>
          </div>
          
          <h3 className="font-display text-3xl md:text-4xl text-midnight leading-[0.9] group-hover:text-gold transition-colors duration-300">
            {act.title}
          </h3>
          
          <p className="font-body text-sm text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
            {act.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
