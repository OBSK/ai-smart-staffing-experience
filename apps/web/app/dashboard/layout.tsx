"use client";

import { useState, useEffect } from "react";
import DashboardNav from "./components/DashboardNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const darkMode = document.documentElement.classList.contains("dark");
    setIsDark(darkMode);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div
        className="min-h-screen text-slate-900 dark:text-slate-100"
        style={{
          background: isDark
            ? "linear-gradient(135deg, #0B0F1A 0%, #0F172A 50%, #0B0F1A 100%)"
            : "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%)",
        }}
      >
        <DashboardNav onToggleTheme={toggleTheme} isDark={isDark} />

        <main className="relative min-h-[calc(100vh-80px)]">
          {children}
        </main>

        {/* Background decorative elements */}
        <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-blue-400/5 dark:bg-blue-400/10 rounded-full blur-[150px] -mr-64 -mt-64 pointer-events-none" />
        <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-indigo-400/5 dark:bg-indigo-400/10 rounded-full blur-[120px] -ml-32 -mb-32 pointer-events-none" />
        <div className="fixed top-1/2 left-1/2 w-[800px] h-[800px] bg-blue-500/3 dark:bg-blue-500/5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
}
