"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Show back button only on candidate detail pages
  const showBack = pathname.startsWith("/search-match/candidate/");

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
    <header className="fixed top-0 left-0 right-0 h-16 px-8 md:px-12 flex items-center justify-between z-[100] transition-all duration-300 backdrop-blur-md bg-white/30 dark:bg-slate-900/30 border-b border-white/20 dark:border-slate-800/20">
      <div className="flex items-center gap-6">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 group text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            <span className="text-xs font-bold uppercase tracking-widest hidden sm:block">
              Atras
            </span>
          </button>
        )}
        <Link href="/search-match/discovery" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-[var(--ntt-blue)] rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/10">
            <span className="material-symbols-outlined text-xl">hub</span>
          </div>
          <div className="flex items-center gap-2 leading-none">
            <span className="font-bold tracking-tight text-lg text-slate-800 dark:text-white uppercase">
              NTT DATA
            </span>
            <div className="h-4 w-[1px] bg-slate-300 dark:bg-slate-700 mx-1"></div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--ntt-blue)] uppercase">
              SSX-AI
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
