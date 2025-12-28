import { AddMemoryButton } from "@/components/features/AddMemoryButton";
import { ACTS } from "@/lib/data";
import { ArrowLeft, User, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Generate static params for all acts
export async function generateStaticParams() {
  return ACTS.map((act) => ({
    id: act.id,
  }));
}

export default async function ActPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const act = ACTS.find((a) => a.id === id);

  if (!act) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-midnight text-champagne selection:bg-gold selection:text-midnight">
      {/* Background Ambience */}
      <div className="fixed inset-0 bg-gradient-night opacity-50 pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-20">
        
        {/* Nav */}
        <div className="mb-16 md:mb-32 mt-12 md:mt-0">
          <Link 
            href="/2025/acts" 
            className="inline-flex items-center gap-2 text-xs font-accent tracking-widest text-white/50 hover:text-white transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO GALLERY
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
          
          {/* Visual Column */}
          <div className="space-y-8 sticky top-32">
             <div className="aspect-[3/4] bg-white/5 border border-white/10 md:rotate-[-2deg] flex items-center justify-center p-12">
                <div className="text-center space-y-4 opacity-50">
                  <span className="font-accent text-xs tracking-widest uppercase block mb-4">Exhibit No. {act.number}</span>
                   <div className="w-32 h-32 mx-auto rounded-full bg-champagne/10 flex items-center justify-center">
                     <Sparkles size={32} className="text-champagne/50" />
                   </div>
                   <p className="font-body italic text-sm">(Visual representation)</p>
                </div>
             </div>
          </div>

          {/* Content Column */}
          <div className="space-y-12 md:pt-20">
             <header className="space-y-6">
               <div className="flex items-center gap-3 text-gold font-accent text-xs tracking-widest uppercase">
                 <span className="px-2 py-1 border border-gold/30 rounded-full">{act.category}</span>
               </div>
               <h1 className="font-display text-5xl md:text-8xl leading-none">{act.title}</h1>
               <div className="flex items-center gap-3 text-white/70 font-body text-lg italic">
                 <User size={18} />
                 <span>Created by {act.creator}</span>
               </div>
             </header>

             <div className="w-full h-px bg-white/10" />

             <div className="space-y-8 font-body text-lg md:text-xl leading-relaxed text-white/80">
               <p>{act.description}</p>
               {act.details && (
                 <p>{act.details}</p>
               )}
             </div>

             <div className="pt-12">
               <AddMemoryButton actTitle={act.title} className="px-8 py-4 bg-champagne text-midnight font-accent text-xs tracking-widest uppercase hover:bg-gold transition-colors duration-300 w-full md:w-auto" />
               <p className="mt-4 text-xs font-accent text-white/30 text-center md:text-left">
                 Did you witness this act?
               </p>
             </div>
          </div>

        </div>

      </div>
    </main>
  );
}


