"use client";

import { useState, useRef } from "react";
import { X, Upload, Loader2, Camera, Type } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface AddMemoryButtonProps {
  className?: string;
  actTitle?: string;
}

export function AddMemoryButton({ className, actTitle }: AddMemoryButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<"photo" | "text">("photo");
  const [step, setStep] = useState<"type" | "content" | "success">("type");
  const [isLoading, setIsLoading] = useState(false);
  
  // Form State
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const url = URL.createObjectURL(selected);
      setPreview(url);
      setStep("content");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("type", type);
    formData.append("author", author);
    if (actTitle) formData.append("caption", `Memory from ${actTitle}`);
    
    if (type === "photo" && file) {
      formData.append("file", file);
    } else {
      formData.append("content", message);
    }

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStep("success");
        // Reset after delay
        setTimeout(() => {
          setIsOpen(false);
          setStep("type");
          setFile(null);
          setPreview(null);
          setMessage("");
          setAuthor("");
        }, 2000);
      } else {
        alert("Failed to upload. Please try again.");
      }
    } catch (error) {
      console.error("Upload failed", error);
      alert("Error uploading memory.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        className={cn(
          "px-8 py-4 bg-champagne text-midnight font-accent text-xs tracking-widest uppercase hover:bg-gold transition-colors duration-300 w-full md:w-auto", 
          className
        )}
        onClick={() => setIsOpen(true)}
      >
        Add a Memory
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-midnight/90 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 border border-white/10 p-6 md:p-8 rounded-none overflow-hidden"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {step === "success" ? (
                <div className="text-center py-12 space-y-4">
                   <div className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                     <SparklesIcon />
                   </div>
                   <h3 className="font-display text-2xl text-white">Memory Captured</h3>
                   <p className="text-white/50 font-body">Thank you for contributing to the archives.</p>
                </div>
              ) : step === "type" ? (
                <div className="space-y-8 py-4">
                  <div className="text-center space-y-2">
                    <h3 className="font-display text-3xl text-white">Share a Memory</h3>
                    <p className="text-white/50 font-body text-sm">Choose how you want to remember this moment.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => { setType("photo"); fileInputRef.current?.click(); }}
                      className="flex flex-col items-center gap-4 p-6 border border-white/10 hover:border-gold/50 hover:bg-white/5 transition-all group"
                    >
                      <Camera size={32} className="text-white/70 group-hover:text-gold" />
                      <span className="font-accent text-xs tracking-widest text-white/70">PHOTO</span>
                    </button>
                    <button 
                      onClick={() => { setType("text"); setStep("content"); }}
                      className="flex flex-col items-center gap-4 p-6 border border-white/10 hover:border-gold/50 hover:bg-white/5 transition-all group"
                    >
                      <Type size={32} className="text-white/70 group-hover:text-gold" />
                      <span className="font-accent text-xs tracking-widest text-white/70">TEXT</span>
                    </button>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl text-white mb-6">
                      {type === "photo" ? "Upload Photo" : "Write Memory"}
                    </h3>
                  </div>

                  {type === "photo" && preview && (
                     <div className="aspect-video bg-black/50 rounded-sm overflow-hidden mb-6 relative border border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                        <button 
                          type="button"
                          onClick={() => { setPreview(null); setFile(null); setStep("type"); }}
                          className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-red-500/50 rounded-full text-white transition-colors"
                        >
                          <X size={14} />
                        </button>
                     </div>
                  )}

                  {type === "text" && (
                    <textarea 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What did you see?"
                      className="w-full bg-white/5 border border-white/10 p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 min-h-[120px] font-body"
                      required
                    />
                  )}

                  <div>
                     <input 
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="Your Name (Optional)"
                        className="w-full bg-transparent border-b border-white/10 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 font-body text-sm"
                     />
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button 
                      type="button" 
                      onClick={() => setStep("type")}
                      className="flex-1 py-3 border border-white/10 text-white/50 font-accent text-xs tracking-widest hover:bg-white/5 hover:text-white transition-colors"
                    >
                      BACK
                    </button>
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="flex-1 py-3 bg-white text-midnight font-accent text-xs tracking-widest hover:bg-champagne transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? <Loader2 size={14} className="animate-spin" /> : "SUBMIT"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function SparklesIcon() {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

