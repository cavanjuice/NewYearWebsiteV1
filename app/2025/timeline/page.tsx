"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ACTS } from "@/lib/data";

const TIMELINE_EVENTS = [
  { time: "18:00", title: "Doors Open", description: "The first guests arrive.", type: "milestone" },
  { time: "19:30", title: "Apéritifs Served", description: "Champagne flows.", type: "milestone" },
  ...ACTS.map(act => ({ 
    time: "20:" + act.number + "0", // Fake timing based on act number
    title: act.title, 
    description: `Performance by ${act.creator}`,
    type: "act",
    id: act.id
  })),
  { time: "23:59", title: "The Countdown", description: "Ten seconds to midnight.", type: "milestone" },
  { time: "00:00", title: "Midnight", description: "Hello 2025!", type: "milestone" },
].sort((a, b) => a.time.localeCompare(b.time));

export default function TimelinePage() {
  return (
    <main className="min-h-screen bg-champagne text-midnight px-4 py-8 md:py-20 selection:bg-gold selection:text-white">
      
      {/* Nav */}
      <div className="max-w-3xl mx-auto mb-16 md:mb-24 mt-12 md:mt-0 relative z-10">
        <Link 
          href="/2025" 
          className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-text-secondary hover:text-midnight transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          BACK TO HUB
        </Link>
      </div>

      <div className="max-w-3xl mx-auto">
         <header className="mb-20 text-center">
            <h1 className="font-display text-5xl md:text-8xl mb-4">The Night</h1>
            <p className="font-accent text-xs tracking-widest text-text-secondary uppercase">Chronological Archive</p>
         </header>

         <div className="relative border-l border-midnight/10 ml-4 md:ml-0 space-y-12 pb-24">
            {TIMELINE_EVENTS.map((event, index) => (
               <motion.div 
                 key={index}
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true, margin: "-10%" }}
                 transition={{ delay: index * 0.1 }}
                 className="relative pl-8 md:pl-12"
               >
                  {/* Dot */}
                  <div className={`absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full border border-midnight bg-champagne ${event.type === 'milestone' ? 'bg-midnight' : ''}`} />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                     <span className="font-accent text-xs tracking-widest text-text-secondary w-16">{event.time}</span>
                     <div>
                        <h3 className="font-display text-3xl mb-2">
                           {event.type === 'act' ? (
                             <Link href={`/2025/acts/${(event as any).id}`} className="hover:underline decoration-1 underline-offset-4">
                               {event.title}
                             </Link>
                           ) : (
                             event.title
                           )}
                        </h3>
                        <p className="font-body text-midnight/70">{event.description}</p>
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>
      </div>

    </main>
  );
}
