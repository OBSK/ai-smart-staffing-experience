"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check if dark mode is already enabled on documentElement
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-20 px-8 md:px-12 flex items-center justify-between z-[100] bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800/50 transition-all duration-300">
      <Link href="/search-match/discovery" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="w-9 h-9 bg-[var(--ntt-blue)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <span className="material-symbols-outlined text-2xl">hub</span>
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-bold tracking-tight text-xl text-slate-800 dark:text-white uppercase">
            NTT DATA
          </span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--ntt-blue)]">
            SSX-AI
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200/50 dark:border-slate-700/50"
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDark ? "light_mode" : "dark_mode"}
          </span>
        </button>
      </div>
    </header>
  );
}
