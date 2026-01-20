"use client";

import { motion, AnimatePresence } from "framer-motion";

interface StepConfig {
  id: string;
  icon: string;
  label: string;
  description: string;
}

const loadingSteps: StepConfig[] = [
  { 
    id: "analyzing", 
    icon: "search", 
    label: "Analyzing Search Context",
    description: "Extracting core project drivers and strategic requirements..."
  },
  { 
    id: "synthesizing", 
    icon: "auto_awesome", 
    label: "Synthesizing Responses",
    description: "Processing your answers to refine the talent matching criteria..."
  },
  { 
    id: "matching", 
    icon: "person_search", 
    label: "Matching Experts",
    description: "Scanning global talent pool for the perfect match to your needs..."
  },
];

interface StepProgressLineProps {
  currentStep: "analyzing" | "synthesizing" | "matching";
  tags?: string[];
  isGeneratingTags?: boolean;
}

export default function StepProgressLine({ 
  currentStep, 
  tags = [],
  isGeneratingTags = false 
}: StepProgressLineProps) {
  const currentIndex = loadingSteps.findIndex((s) => s.id === currentStep);
  const current = loadingSteps[currentIndex];

  return (
    <div className="w-full max-w-4xl flex flex-col items-center">
      {/* Main loading visualization */}
      <div className="w-full max-w-2xl flex flex-col items-center justify-center relative mb-10">
        <div className="relative w-full h-40 flex items-center justify-center mb-10">
          {/* Horizontal line */}
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />
          
          {/* Large glow background */}
          <div className="absolute w-48 h-48 bg-[var(--ntt-blue)] opacity-[0.03] rounded-full animate-pulse blur-3xl" />

          {/* Animated gradient line */}
          <motion.div
            animate={{ 
              opacity: [0.4, 1, 0.4],
              scaleX: [0.6, 0.7, 0.6],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[var(--ntt-blue)] to-transparent"
          />

          {/* Left dot */}
          <motion.div
            animate={{
              scale: currentIndex > 0 ? [1, 1.4, 1] : 1,
              opacity: currentIndex > 0 ? 1 : 0.4,
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute left-1/4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: currentIndex > 0 ? "var(--ntt-blue)" : "#cbd5e1",
            }}
          />

          {/* Right dot */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            className="absolute right-1/4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: "var(--ntt-blue)",
              opacity: 0.4,
            }}
          />

          {/* Center circle container */}
          <div className="relative z-10 w-24 h-24 rounded-full border border-[var(--ntt-blue)]/30 bg-[var(--ntt-blue-soft)] flex items-center justify-center shadow-[0_0_50px_rgba(0,96,223,0.1)]">
            {/* Rotating dashed border */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[var(--ntt-blue)]/20 animate-[spin_10s_linear_infinite]" />
            
            {/* Ping effect */}
            <div className="absolute inset-0 rounded-full border-2 border-[var(--ntt-blue)]/40 animate-ping opacity-20" />
            
            {/* Spinning loading border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--ntt-blue)] border-r-[var(--ntt-blue)]/30"
            />

            {/* Inner circle with icon */}
            <div className="w-14 h-14 rounded-full bg-[var(--ntt-blue)]/10 border border-[var(--ntt-blue)]/50 flex items-center justify-center backdrop-blur-xl animate-pulse">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current?.id}
                  initial={{ y: 20, opacity: 0, scale: 0.8 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -20, opacity: 0, scale: 0.8 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className="material-symbols-outlined text-[var(--ntt-blue)] text-3xl font-light"
                >
                  {current?.icon}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -25, 0],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
              className="absolute w-1 h-1 rounded-full bg-blue-400/60"
              style={{
                left: `${30 + i * 10}%`,
                top: "50%",
              }}
            />
          ))}
        </div>

        {/* Text content */}
        <div className="text-center mb-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current?.id}
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
              transition={{ 
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] 
              }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-slate-800 dark:text-white mb-3 tracking-tight">
                {current?.label}
              </h2>
              <p className="text-lg font-normal text-slate-500 dark:text-slate-400">
                {current?.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DNA Tags Section */}
      {(tags.length > 0 || isGeneratingTags) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-[var(--ntt-blue)]/60">
            <span className="material-symbols-outlined text-sm">fingerprint</span>
            {isGeneratingTags ? "Requirement DNA Synthesis" : "Requirement DNA"}
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
            <AnimatePresence mode="popLayout">
              {isGeneratingTags ? (
                // Generating state - show placeholder badges with shimmer
                [...Array(4)].map((_, i) => (
                  <motion.div
                    key={`generating-${i}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel shimmer-bg px-5 py-2 rounded-full border-blue-100/20 bg-white/40 dark:bg-slate-800/20 backdrop-blur-md flex items-center gap-3 shadow-sm relative overflow-hidden"
                  >
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 h-1.5 rounded-full bg-[var(--ntt-blue)]"
                    />
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Generating...</span>
                    
                    {/* Shimmer effect */}
                    <motion.div
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                    />
                  </motion.div>
                ))
              ) : (
                // Generated tags
                tags.map((tag, index) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className={`px-5 py-2 rounded-full glass-panel flex items-center gap-3 shadow-sm ${
                      currentStep === "matching"
                        ? "border-blue-400/30 shadow-[0_0_15px_rgba(0,96,223,0.15)] bg-blue-500/5"
                        : "border-[var(--ntt-blue)]/20 bg-blue-50/5 dark:bg-blue-900/5"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      currentStep === "matching" ? "bg-blue-500" : "bg-[var(--ntt-blue)]"
                    }`}></span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
                      {tag}
                    </span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
}
