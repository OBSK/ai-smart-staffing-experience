"use client";

import { useState } from "react";

export default function FeedbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="text-slate-900 dark:text-slate-100 min-h-screen flex flex-col" style={{
        background: isDark 
          ? "radial-gradient(circle at top right, #0F172A 0%, #020617 100%)"
          : "radial-gradient(circle at top right, #E0F2FE 0%, #F8FAFC 40%, #F1F5F9 100%)"
      }}>
        <nav className="w-full border-b border-slate-200/40 dark:border-slate-800/40 relative z-50 shrink-0">
          <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[var(--ntt-blue)] rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
                <span className="material-symbols-outlined text-xl">hub</span>
              </div>
              <span className="font-black text-lg tracking-tighter uppercase">
                SSX-AI
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 rounded-full border border-slate-200/50 dark:border-slate-700/50">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  AI Engine Active
                </span>
              </div>
              <button
                onClick={toggleTheme}
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-all"
              >
                <span className="material-symbols-outlined">contrast</span>
              </button>
            </div>
          </div>
        </nav>

        {children}

        {/* Background decorative gradients */}
        <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 dark:bg-blue-900/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
        <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/20 dark:bg-indigo-900/5 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none"></div>
      </div>
    </div>
  );
}
