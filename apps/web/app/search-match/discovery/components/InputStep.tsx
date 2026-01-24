"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

interface InputStepProps {
  requirement: string;
  setRequirement: (value: string) => void;
  onSubmit: () => void;
}

const tips = [
  "We need a senior React dev for a 6-month fintech project involving high-frequency trading.",
  "Looking for a cloud architect with AWS expertise to migrate our legacy banking systems.",
  "Need a data privacy officer to ensure GDPR compliance for our European operations.",
  "Seeking a Flutter developer for cross-platform mobile app with real-time collaboration features.",
  "Require a Golang backend engineer for microservices architecture and API development.",
];

const suggestions = [
  "AWS Architecture",
  "Machine Learning Ops",
  "Flutter Mobile",
  "Solidity Expert",
  "Data Privacy Officer",
  "Golang Backend",
];

export default function InputStep({
  requirement,
  setRequirement,
  onSubmit,
}: InputStepProps) {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isMultiline, setIsMultiline] = useState(false);

  // Uploaded files state + upload simulation
  const [uploadedFiles, setUploadedFiles] = useState<
    { id: string; name: string; size: number; progress: number; status: "uploading" | "done" | "error" }[]
  >([]);
  const uploadTimersRef = useRef<Map<string, number>>(new Map());

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files);
    arr.forEach((file) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const newFile = { id, name: file.name, size: file.size, progress: 0, status: "uploading" as const };
      setUploadedFiles((prev) => [newFile, ...prev]);

      // Simulate upload progress
      let progress = 0;
      const timer = window.setInterval(() => {
        progress = Math.min(100, progress + Math.floor(Math.random() * 20) + 10);
        if (progress >= 100) {
          setUploadedFiles((prev) => prev.map((f) => (f.id === id ? { ...f, progress, status: "done" } : f)));
          clearInterval(timer);
          uploadTimersRef.current.delete(id);
        } else {
          setUploadedFiles((prev) => prev.map((f) => (f.id === id ? { ...f, progress } : f)));
        }
      }, 400);
      uploadTimersRef.current.set(id, timer as unknown as number);
    });
  };

  const removeFile = (id: string) => {
    const timer = uploadTimersRef.current.get(id);
    if (timer) {
      clearInterval(timer);
      uploadTimersRef.current.delete(id);
    }
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // Autosize textarea when requirement changes (clamped) and center single-line text
  useEffect(() => {
    if (textareaRef.current) {
      const maxHeight = 160; // px
      const singleLineH = 44;
      textareaRef.current.style.height = "auto";
      const sh = textareaRef.current.scrollHeight;
      const finalH = Math.min(sh, maxHeight);
      textareaRef.current.style.height = `${finalH}px`;
      textareaRef.current.style.overflowY = sh > maxHeight ? "auto" : "hidden";

      const multiline = sh > singleLineH;
      setIsMultiline(multiline);

      if (!multiline) {
        // center text vertically by matching line-height and removing extra padding
        textareaRef.current.style.lineHeight = `${singleLineH}px`;
        textareaRef.current.style.paddingTop = `0px`;
        textareaRef.current.style.paddingBottom = `0px`;
      } else {
        // reset to allow natural multiline layout
        textareaRef.current.style.lineHeight = "";
        textareaRef.current.style.paddingTop = "";
        textareaRef.current.style.paddingBottom = "";
      }
    }
  }, [requirement]); 

  const handleSuggestionClick = (topic: string) => {
    setRequirement(topic);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="w-full max-w-4xl flex flex-col items-center text-center"
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-5xl md:text-6xl font-bold tracking-tight text-slate-800 dark:text-white mb-16 opacity-90"
      >
        What talent does your <br />
        <span className="text-[var(--ntt-blue)]">project need today?</span>
      </motion.h1>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-3xl relative"
      >
        {/* Tip Card */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-6 w-full"
        >
          <div className="glass-panel rounded-2xl px-4 py-3 border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/10 shadow-lg mx-auto max-w-3xl">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
                  lightbulb
                </span>
              </div>
              <div className="flex-1 text-left min-h-[40px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentTipIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    <span className="text-[var(--ntt-blue)] font-semibold">Try: </span>
                    {tips[currentTipIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Input Bar */}
        <div className="glass-panel rounded-[32px] shadow-2xl border-white/40 p-2 group transition-all focus-within:ring-4 focus-within:ring-blue-500/10 mb-8 mt-4">
          <div className="flex items-center gap-4 px-6 py-4 relative">
            <div className="relative">
              <motion.button
                onClick={() => fileInputRef.current?.click()}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-md flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-colors"
                title="Attach file"
              >
                <span className="material-symbols-outlined text-2xl">attach_file</span>
              </motion.button>
            </div> 

            <div className="flex-1">
              <textarea
                ref={textareaRef}
                rows={1}
                className="w-full resize-none max-h-[160px] overflow-y-auto bg-transparent border-none focus:ring-0 text-xl font-medium placeholder:text-slate-300 text-slate-700 dark:text-slate-200 outline-none leading-6 min-h-[44px]"
                placeholder="Describe your requirement or drop files..."
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                onKeyDown={(e) => {
                  // Enter (without Shift) submits; Shift+Enter inserts newline. Also supports Ctrl/Cmd+Enter.
                  if (e.key === "Enter") {
                    if (e.shiftKey) {
                      // allow newline (default behavior)
                      return;
                    }
                    e.preventDefault();
                    if (requirement.trim()) {
                      onSubmit();
                    }
                    return;
                  }
                }}
                onInput={() => {
                  if (textareaRef.current) {
                    const maxHeight = 160;
                    const singleLineH = 44;
                    textareaRef.current.style.height = "auto";
                    const sh = textareaRef.current.scrollHeight;
                    const finalH = Math.min(sh, maxHeight);
                    textareaRef.current.style.height = `${finalH}px`;
                    textareaRef.current.style.overflowY = sh > maxHeight ? "auto" : "hidden";

                    const multiline = sh > singleLineH;
                    setIsMultiline(multiline);

                    if (!multiline) {
                      textareaRef.current.style.lineHeight = `${singleLineH}px`;
                      textareaRef.current.style.paddingTop = `0px`;
                      textareaRef.current.style.paddingBottom = `0px`;
                    } else {
                      textareaRef.current.style.lineHeight = "";
                      textareaRef.current.style.paddingTop = "";
                      textareaRef.current.style.paddingBottom = "";
                    }
                  }
                }}
                aria-label="Describe your requirement"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700"></div>
              <motion.button
                whileHover={requirement.trim() ? { scale: 1.05 } : {}}
                whileTap={requirement.trim() ? { scale: 0.95 } : {}}
                onClick={onSubmit}
                disabled={!requirement.trim()}
                className={`w-14 h-14 rounded-[22px] flex items-center justify-center shadow-xl transition-all ${
                  requirement.trim()
                    ? "bg-[var(--ntt-blue)] text-white shadow-blue-500/30 cursor-pointer"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
                }`}
              >
                <span className="material-symbols-outlined text-2xl font-light">
                  auto_awesome
                </span>
              </motion.button>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            multiple
            onChange={(e) => {
              handleFiles(e.target.files);
              if (e.target) e.target.value = "";
            }}
          />

          {/* Uploaded file badges */}
          <AnimatePresence>
            {uploadedFiles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="px-4 pb-2 pt-2"
              >
                <div className="flex flex-wrap gap-2">
                  {uploadedFiles.map((file, idx) => (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, scale: 0.92, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92, x: -20 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className="group relative"
                    >
                      <div className="flex items-center gap-2.5 bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-sm border border-slate-200/60 dark:border-slate-700/40 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 transition-all">
                        {/* Icon + Name + Size */}
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[15px] text-[var(--ntt-blue)]">
                              description
                            </span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate max-w-[180px]">
                              {file.name}
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500">
                              {formatBytes(file.size)}
                            </span>
                          </div>
                        </div>

                        {/* Status Icon */}
                        <div className="flex items-center gap-1.5">
                          {file.status === "uploading" ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-slate-300 border-t-[var(--ntt-blue)] rounded-full"
                            />
                          ) : (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                              className="material-symbols-outlined text-[16px] text-emerald-500"
                            >
                              check_circle
                            </motion.span>
                          )}

                          {/* Remove button */}
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeFile(file.id)}
                            className="w-5 h-5 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px]">close</span>
                          </motion.button>
                        </div>
                      </div>

                      {/* Progress bar - only show when uploading */}
                      {file.status === "uploading" && (
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden"
                          style={{ originX: 0 }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${file.progress}%` }}
                            transition={{ duration: 0.3 }}
                            className="h-full bg-gradient-to-r from-blue-500 to-[var(--ntt-blue)] rounded-full"
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xs text-slate-400">
              auto_fix_high
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Quick Suggestions
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
            {suggestions.map((topic, index) => (
              <motion.button
                key={topic}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.3 }}
                onClick={() => handleSuggestionClick(topic)}
                className="suggestion-pill border border-slate-200 dark:border-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold text-slate-400 dark:text-slate-500 transition-all hover:bg-[var(--ntt-blue)] hover:text-white hover:border-[var(--ntt-blue)]"
              >
                {topic}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-12 flex items-center gap-8 opacity-40"
      >
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-slate-400">shield</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Enterprise Secure
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-slate-400">memory</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            AI-Native Engine
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-slate-400">bolt</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Instant Matching
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
