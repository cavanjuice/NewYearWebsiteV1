"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Confetti } from "./Confetti";

interface AccessGateProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AccessGate({ isOpen, onClose }: AccessGateProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const router = useRouter();

  const correctCode = "midnight";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.toLowerCase().trim() === correctCode) {
      setShowConfetti(true);
      setTimeout(() => {
        router.push("/2025");
      }, 2000);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-midnight/95 backdrop-blur-md p-4"
        >
          {showConfetti && <Confetti />}
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>

          <div className="w-full max-w-md text-center space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-accent text-xs tracking-[0.2em] uppercase">Private Archive</span>
              <h2 className="text-champagne font-display text-4xl md:text-5xl">
                The Password
              </h2>
              <p className="text-white/60 font-body text-lg italic max-w-xs mx-auto">
                &apos;To enter the archive, whisper the words we say before the first toast...&apos;
              </p>
            </div>

            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter the secret..."
                className="w-full bg-transparent border-b border-white/20 py-4 text-center text-3xl font-display text-champagne placeholder:text-white/10 focus:outline-none focus:border-gold transition-colors"
                autoFocus
              />
              <AnimatePresence>
                {error && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 left-0 w-full text-center text-coral font-accent text-xs"
                  >
                    That&apos;s not quite it. Try again.
                  </motion.span>
                )}
              </AnimatePresence>
            </form>

            <div className="text-white/20 font-accent text-[10px] tracking-widest">
              HINT: IT&apos;S &quot;MIDNIGHT&quot;
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
