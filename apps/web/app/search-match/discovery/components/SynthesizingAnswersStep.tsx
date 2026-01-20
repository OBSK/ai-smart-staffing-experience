"use client";

import { motion } from "framer-motion";

export default function SynthesizingAnswersStep() {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-2">
          Synthesizing Responses
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Processing your answers to refine the search...
        </p>
      </motion.div>

      {/* Central Animation */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Rotating outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--ntt-blue)] border-r-[var(--ntt-blue)]/50"
        />

        {/* Counter-rotating inner ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-full border-2 border-transparent border-b-blue-400 border-l-blue-400/50"
        />

        {/* Pulsing center orb */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--ntt-blue)] to-blue-400 shadow-lg shadow-blue-500/50"
        />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeOut",
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[var(--ntt-blue)]"
            style={{
              left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
              top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
            }}
          />
        ))}
      </div>

      {/* Processing indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex gap-4 items-center"
      >
        {["Analyzing", "Refining", "Optimizing"].map((text, i) => (
          <motion.div
            key={text}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--ntt-blue)]" />
            <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              {text}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
