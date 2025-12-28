"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MemoryCard, Memory } from "@/components/features/MemoryCard";
import { MemoryUploadModal } from "@/components/features/MemoryUploadModal";
import { ArrowLeft, X, Upload } from "lucide-react";
import Link from "next/link";

export default function MemoriesPage() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMemories = async () => {
    try {
      const res = await fetch("/api/memories");
      if (res.ok) {
        const data = await res.json();
        setMemories(data);
      }
    } catch (error) {
      console.error("Failed to fetch memories", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  return (
    <main className="min-h-screen bg-champagne px-4 py-8 md:py-20">
      
      {/* Nav & Header */}
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 mt-12 md:mt-0">
        <div className="space-y-4 md:space-y-8">
           <Link 
            href="/2025" 
            className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-text-secondary hover:text-midnight transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO HUB
          </Link>
          <h1 className="font-display text-5xl md:text-8xl text-midnight tracking-tight">
            Memory<br/>Wall
          </h1>
        </div>
        
        <button 
          className="flex items-center justify-center gap-2 px-6 py-3 bg-midnight text-champagne font-accent text-xs tracking-widest uppercase rounded-sm hover:bg-gold transition-colors"
          onClick={() => setIsUploadOpen(true)}
        >
          <Upload size={16} />
          Contribute
        </button>
      </div>

      {/* Masonry Grid */}
      {isLoading ? (
        <div className="max-w-7xl mx-auto py-20 text-center font-accent text-midnight/50">
          Loading archive...
        </div>
      ) : (
        <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 px-0">
          {memories.map((memory, index) => (
            <MemoryCard 
              key={memory.id} 
              memory={memory} 
              index={index} 
              onClick={() => setSelectedMemory(memory)}
            />
          ))}
        </div>
      )}

      {/* Upload Modal - Refresh list on close/success */}
      <MemoryUploadModal 
        isOpen={isUploadOpen} 
        onClose={() => {
          setIsUploadOpen(false);
          fetchMemories();
        }} 
      />

      {/* Lightbox */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-midnight/95 backdrop-blur-md p-4"
            onClick={() => setSelectedMemory(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedMemory(null)}
            >
              <X size={32} />
            </button>

            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-transparent p-4 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
               {selectedMemory.type === "photo" ? (
                 <div className="bg-white p-4 pb-8 md:pb-12 shadow-2xl rotate-1 w-full max-w-lg">
                   <div className="relative aspect-[3/4] md:aspect-video bg-neutral-200 flex items-center justify-center overflow-hidden">
                      {/* Using regular img for local uploads if optimization not requested */}
                      <img 
                        src={selectedMemory.content} 
                        alt={selectedMemory.caption || "Memory"} 
                        className="w-full h-full object-cover"
                      />
                   </div>
                   <div className="mt-8 text-center space-y-2">
                     <p className="font-hand text-2xl md:text-3xl text-midnight">{selectedMemory.caption}</p>
                     <p className="font-accent text-[10px] tracking-widest text-text-secondary uppercase">
                       Captured by {selectedMemory.author}
                     </p>
                   </div>
                 </div>
               ) : (
                 <div className="bg-[#fffbeb] p-8 md:p-12 shadow-2xl rotate-[-1deg] w-full max-w-lg transform hover:rotate-0 transition-transform duration-500">
                    <p className="font-hand text-3xl md:text-5xl text-midnight leading-relaxed text-center">
                      "{selectedMemory.content}"
                    </p>
                    <div className="mt-8 md:mt-12 text-center">
                       <p className="font-accent text-[10px] tracking-widest text-text-secondary uppercase opacity-60">
                         Note by {selectedMemory.author}
                       </p>
                    </div>
                 </div>
               )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
