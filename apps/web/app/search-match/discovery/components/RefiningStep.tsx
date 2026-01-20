"use client";

import { motion } from "framer-motion";

export default function RefiningStep() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center"
    >
      <div className="relative w-full h-32 flex items-center justify-center mb-8">
        <div className="absolute w-full h-[1px] bg-slate-200 dark:bg-slate-700"></div>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[var(--ntt-blue)] to-transparent"
        ></motion.div>

        <motion.div
          animate={{ x: [-40, 40, -40] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[20%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full"
        ></motion.div>
        <motion.div
          animate={{ x: [40, -40, 40] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="absolute right-[20%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-indigo-400 rounded-full"
        ></motion.div>

        <div className="relative z-10 w-20 h-20 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-blue-400/10 rounded-full blur-xl"
          ></motion.div>
          <div className="glass-panel w-full h-full rounded-full flex items-center justify-center border border-blue-100/30 dark:border-blue-700/30 shadow-lg shadow-blue-500/10">
            <div className="grid grid-cols-3 gap-2 rotate-45">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08 }}
                  className={`rounded-full ${
                    i === 4 ? "w-1.5 h-1.5 bg-[var(--ntt-blue)] shadow-lg" : "w-1 h-1 bg-blue-500"
                  }`}
                ></motion.div>
              ))}
            </div>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-blue-400/20 dark:border-blue-400/10"
          ></motion.div>
        </div>
      </div>

      <div className="text-center mt-8">
        <h2 className="text-3xl font-semibold text-slate-800 dark:text-white mb-2">
          Synthesizing Questions
        </h2>
        <p className="text-base text-slate-500 dark:text-slate-400">
          Refining search strategy based on context...
        </p>
      </div>
    </motion.div>
  );
}
