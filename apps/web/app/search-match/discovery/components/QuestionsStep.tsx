"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  customPlaceholder: string;
}

interface QuestionsStepProps {
  extractedTags: string[];
  onSubmitAnswers: (payload: {
    answers: Record<string, string>;
    matchingProps: {
      skills: string[];
      level: string;
      minYearsExperience: number;
      contextTitle: string;
    };
  }) => void;
}

const defaultQuestions: Question[] = [
  {
    id: "expertise",
    category: "Technical Proficiency",
    question: "What is the required level of expertise?",
    options: ["Associate / Pro", "Architect Level", "Foundational"],
    customPlaceholder: "Or describe specifics...",
  },
  {
    id: "engagement",
    category: "Engagement Model",
    question: "Which delivery model best suits your roadmap?",
    options: ["Full-time Managed", "Augmented Staffing", "Strategic Advisory"],
    customPlaceholder: "Define custom engagement...",
  },
  {
    id: "timeline",
    category: "Project Timeline",
    question: "What is your expected project duration?",
    options: ["Short-term (1-3 months)", "Medium (3-6 months)", "Long-term (6+ months)"],
    customPlaceholder: "Specify your timeline...",
  },
];

export default function QuestionsStep({
  extractedTags,
  onSubmitAnswers,
}: QuestionsStepProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [customInputs, setCustomInputs] = useState<Record<string, string>>({});
  const matchingDefaults = {
    skills: ["Java Spring Boot", "Kafka Architecture", "PCI-DSS"],
    level: "Senior",
    minYearsExperience: 5,
    contextTitle: "Banking Infrastructure Overhaul",
  };

  const handleOptionSelect = (questionId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    setCustomInputs((prev) => ({ ...prev, [questionId]: "" }));
  };

  const handleCustomInput = (questionId: string, value: string) => {
    setCustomInputs((prev) => ({ ...prev, [questionId]: value }));
    if (value.trim()) {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    }
  };

  const handleSubmit = () => {
    onSubmitAnswers({ answers, matchingProps: matchingDefaults });
  };

  const allAnswered = defaultQuestions.every((q) => answers[q.id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full flex flex-col max-w-4xl mx-auto px-6 min-h-[calc(100vh-10rem)]"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="mb-10 flex flex-col items-center text-center flex-shrink-0"
      >
        <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center border border-blue-100/50 dark:border-blue-500/10 mb-6">
          <span className="material-symbols-outlined text-[var(--ntt-blue)] text-3xl">
            auto_awesome
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 dark:text-white mb-4 max-w-2xl">
          To refine your search, I have a few specific questions:
        </h2>
      </motion.div>

      {/* Questions - flex-1 to take all available space */}
      <div className="flex-1 overflow-y-auto px-2 pb-6 scroll-hide min-h-0">
        <div className="space-y-6">
          {defaultQuestions.map((q, index) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.15, duration: 0.6 }}
              className={`glass-panel rounded-3xl p-8 border-white/40 shadow-xl hover:border-[var(--ntt-blue)]/30 ${
                answers[q.id] ? "border-[var(--ntt-blue)]/30" : ""
              }`}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--ntt-blue)] mb-4">
                {q.category}
              </p>
              <h3 className="text-xl font-medium text-slate-800 dark:text-slate-100 mb-6">
                {q.question}
              </h3>
              <div className="flex flex-wrap gap-3 mb-6">
                {q.options.map((option) => (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOptionSelect(q.id, option)}
                    className={`px-5 py-2.5 rounded-full border transition-all text-sm font-medium ${
                      answers[q.id] === option
                        ? "bg-[var(--ntt-blue)] text-white border-[var(--ntt-blue)]"
                        : "border-slate-200 dark:border-slate-700 hover:bg-[var(--ntt-blue)] hover:text-white hover:border-[var(--ntt-blue)]"
                    }`}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
              <div className="relative">
                <input
                  className="w-full bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] outline-none transition-all"
                  placeholder={q.customPlaceholder}
                  type="text"
                  value={customInputs[q.id] || ""}
                  onChange={(e) => handleCustomInput(q.id, e.target.value)}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="pt-6 pb-8 flex-shrink-0"
      >
        <motion.button
          whileHover={{ scale: allAnswered ? 1.02 : 1 }}
          whileTap={{ scale: allAnswered ? 0.98 : 1 }}
          onClick={handleSubmit}
          disabled={!allAnswered}
          className={`w-full rounded-full shadow-2xl p-4 flex items-center justify-center gap-3 transition-all border ${
            allAnswered
              ? "bg-[var(--ntt-blue)] text-white cursor-pointer hover:shadow-blue-500/30 border-[var(--ntt-blue)]/20"
              : "bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed border-slate-200 dark:border-slate-700"
          }`}
        >
          <span className="text-lg font-semibold">
            {allAnswered ? "Continue with Search" : "Please answer all questions"}
          </span>
          {allAnswered && (
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="material-symbols-outlined"
            >
              arrow_forward
            </motion.span>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
