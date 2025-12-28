"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
  { name: "Year Hub", href: "/2025" },
  { name: "The Acts", href: "/2025/acts" },
  { name: "Guests", href: "/2025/guests" },
  { name: "The Menu", href: "/2025/menu" },
  { name: "Memories", href: "/2025/memories" },
  { name: "Timeline", href: "/2025/timeline" },
  { name: "The Host", href: "/2025/host" },
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 z-[100] p-3 bg-midnight/80 backdrop-blur-md rounded-full text-champagne hover:bg-gold hover:text-midnight transition-colors shadow-lg border border-white/10"
      >
        <Menu size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-midnight/98 backdrop-blur-xl flex flex-col justify-center p-8 md:p-20"
          >
            <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 p-2 text-white/50 hover:text-white transition-colors"
            >
                <X size={32} />
            </button>

            <nav className="space-y-6 md:space-y-8">
              {LINKS.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-4 text-4xl md:text-6xl font-display text-champagne hover:text-gold transition-colors"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-2xl">
                        <ArrowRight />
                    </span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="absolute bottom-12 left-8 md:left-20 font-accent text-xs tracking-widest text-white/30 uppercase"
            >
                Acte de Minuit 2025
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
