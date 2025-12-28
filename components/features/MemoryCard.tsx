"use client";

import { motion } from "framer-motion";
import { Maximize2, Pin } from "lucide-react";

export interface Memory {
  id: string;
  type: "photo" | "note";
  content: string;
  caption?: string;
  author: string;
  rotation: number;
}

interface MemoryCardProps {
  memory: Memory;
  index: number;
  onClick: () => void;
}

export function MemoryCard({ memory, index, onClick }: MemoryCardProps) {
  const isPhoto = memory.type === "photo";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, zIndex: 10, rotate: 0 }}
      style={{ rotate: `${memory.rotation}deg` }}
      className={`break-inside-avoid mb-8 cursor-pointer group relative shadow-lg hover:shadow-2xl transition-all duration-300 ${
        isPhoto ? "bg-white p-3 pb-8" : "bg-[#fffbeb] p-6"
      }`}
      onClick={onClick}
    >
      {/* Pin for Notes */}
      {!isPhoto && (
        <div className="absolute -top-3 left-1/2 -ml-2 text-red-500/80">
          <Pin size={20} fill="currentColor" />
        </div>
      )}

      {/* Content */}
      <div className="relative overflow-hidden">
        {isPhoto ? (
          <div className="aspect-[3/4] relative bg-gray-100">
             <img 
               src={memory.content} 
               alt={memory.caption || "Photo"} 
               className="w-full h-full object-cover"
             />
          </div>
        ) : (
          <p className="font-hand text-xl text-midnight/80 leading-relaxed min-h-[100px] flex items-center justify-center text-center">
            "{memory.content}"
          </p>
        )}
      </div>

      {/* Caption / Author */}
      <div className={`mt-4 ${isPhoto ? "text-center" : "text-right"}`}>
        {isPhoto && memory.caption && (
          <p className="font-hand text-lg text-midnight/90 mb-1">{memory.caption}</p>
        )}
        <p className="font-accent text-[10px] tracking-widest text-text-secondary uppercase opacity-60">
          - {memory.author}
        </p>
      </div>

      {/* Hover Icon */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Maximize2 size={16} className={isPhoto ? "text-midnight/50" : "text-midnight/30"} />
      </div>
    </motion.div>
  );
}
