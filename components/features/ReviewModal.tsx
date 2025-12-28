"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Send } from "lucide-react";
import { useState } from "react";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName?: string;
}

export function ReviewModal({ isOpen, onClose, itemName = "The Event" }: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setRating(0);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-[250] flex items-center justify-center bg-midnight/95 backdrop-blur-md p-4"
        >
          <button 
             onClick={onClose} 
             className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          >
             <X size={32} />
          </button>

          <motion.div
             initial={{ scale: 0.95, y: 20 }}
             animate={{ scale: 1, y: 0 }}
             className="bg-white w-full max-w-md p-8 text-center space-y-8"
          >
             {!submitted ? (
                <>
                   <div className="space-y-2">
                     <span className="font-accent text-xs tracking-widest uppercase text-gold">Reviewing</span>
                     <h3 className="font-display text-3xl text-midnight">{itemName}</h3>
                   </div>

                   <div className="flex justify-center gap-2">
                     {[1, 2, 3, 4, 5].map((star) => (
                       <button
                         key={star}
                         onMouseEnter={() => setHoverRating(star)}
                         onMouseLeave={() => setHoverRating(0)}
                         onClick={() => setRating(star)}
                         className="text-gold transition-transform hover:scale-110 focus:outline-none"
                       >
                         <Star 
                           size={32} 
                           fill={(hoverRating || rating) >= star ? "currentColor" : "transparent"} 
                           strokeWidth={1}
                         />
                       </button>
                     ))}
                   </div>

                   <form onSubmit={handleSubmit} className="space-y-6">
                      <textarea 
                        placeholder="Your critique..." 
                        className="w-full h-24 bg-neutral-50 p-4 font-hand text-xl border-b-2 border-transparent focus:border-gold focus:outline-none resize-none"
                      />
                      <button 
                         disabled={rating === 0}
                         className="w-full py-3 bg-midnight text-champagne font-accent text-xs tracking-widest uppercase hover:bg-gold transition-colors disabled:opacity-50"
                      >
                        Submit Critique
                      </button>
                   </form>
                </>
             ) : (
                <div className="py-12 space-y-4">
                   <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <Send size={24} />
                   </div>
                   <h3 className="font-display text-2xl">Opinion Recorded.</h3>
                   <p className="font-body text-sm text-text-secondary">Your taste is impeccable.</p>
                </div>
             )}
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
