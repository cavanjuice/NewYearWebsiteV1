"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Camera, StickyNote, Loader2 } from "lucide-react";
import { useState, useRef } from "react";

interface MemoryUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MemoryUploadModal({ isOpen, onClose }: MemoryUploadModalProps) {
  const [step, setStep] = useState<"type" | "form">("type");
  const [type, setType] = useState<"photo" | "note">("photo");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [file, setFile] = useState<File | null>(null);
  const [content, setContent] = useState("");
  const [caption, setCaption] = useState("");
  const [author, setAuthor] = useState("");

  const resetForm = () => {
    setStep("type");
    setFile(null);
    setContent("");
    setCaption("");
    setAuthor("");
    setIsSubmitting(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleTypeSelect = (selected: "photo" | "note") => {
    setType(selected);
    setStep("form");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("type", type);
    formData.append("author", author);
    
    if (type === "photo") {
        if (file) formData.append("file", file);
        formData.append("caption", caption);
    } else {
        formData.append("content", content);
    }

    try {
        const res = await fetch("/api/upload", {
            method: "POST",
            body: formData,
        });

        if (res.ok) {
            handleClose();
        } else {
            alert("Failed to upload. Please try again.");
        }
    } catch (error) {
        console.error("Upload error", error);
        alert("Something went wrong.");
    } finally {
        setIsSubmitting(false);
    }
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
             onClick={handleClose} 
             className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          >
             <X size={32} />
          </button>

          <motion.div
             initial={{ scale: 0.95, y: 20 }}
             animate={{ scale: 1, y: 0 }}
             className="bg-white w-full max-w-lg p-8 md:p-12 rotate-1"
          >
             {step === "type" ? (
                 <div className="text-center space-y-8">
                   <h2 className="font-display text-4xl text-midnight">Contribute</h2>
                   <p className="font-body text-text-secondary text-sm">
                     Add a moment to the 2025 archive.
                   </p>
    
                   <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => handleTypeSelect("photo")}
                        className="flex flex-col items-center justify-center gap-4 p-8 border border-neutral-200 hover:border-gold hover:bg-gold/5 transition-colors group"
                      >
                         <Camera size={32} className="text-midnight/50 group-hover:text-midnight" />
                         <span className="font-accent text-xs tracking-widest uppercase">Photo</span>
                      </button>
                      <button 
                        onClick={() => handleTypeSelect("note")}
                        className="flex flex-col items-center justify-center gap-4 p-8 border border-neutral-200 hover:border-gold hover:bg-gold/5 transition-colors group"
                      >
                         <StickyNote size={32} className="text-midnight/50 group-hover:text-midnight" />
                         <span className="font-accent text-xs tracking-widest uppercase">Note</span>
                      </button>
                   </div>
                 </div>
             ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="font-display text-2xl text-midnight">
                            New {type === "photo" ? "Photo" : "Note"}
                        </h3>
                        <button type="button" onClick={() => setStep("type")} className="text-xs font-accent uppercase text-text-secondary hover:underline">
                            Change Type
                        </button>
                    </div>

                    {type === "photo" ? (
                        <div className="space-y-4">
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className="border-2 border-dashed border-neutral-300 p-8 text-center cursor-pointer hover:border-gold hover:bg-gold/5 transition-colors"
                            >
                                {file ? (
                                    <div className="text-sm text-midnight font-accent truncate">{file.name}</div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-neutral-400">
                                        <Upload size={24} />
                                        <span className="text-xs uppercase tracking-widest">Select Image</span>
                                    </div>
                                )}
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    required
                                />
                            </div>
                            <input 
                                type="text" 
                                placeholder="Write a caption..." 
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                className="w-full border-b border-neutral-300 py-2 font-hand text-xl focus:outline-none focus:border-gold"
                            />
                        </div>
                    ) : (
                        <textarea 
                            placeholder="Type your memory here..." 
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full h-32 p-4 bg-[#fffbeb] font-hand text-xl focus:outline-none resize-none"
                            required
                        />
                    )}

                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full border-b border-neutral-300 py-2 font-body text-sm focus:outline-none focus:border-gold"
                        required
                    />

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full py-4 bg-midnight text-champagne font-accent text-xs tracking-widest uppercase hover:bg-gold transition-colors disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                                <Loader2 size={16} className="animate-spin" /> Uploading...
                            </span>
                        ) : "Submit to Archive"}
                    </button>
                 </form>
             )}
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
