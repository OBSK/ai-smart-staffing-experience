"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
  icon?: string;
  badge?: string | number;
};

const mainNavItems: NavItem[] = [
  { label: "Projects", href: "/dashboard", icon: "rocket_launch" },
  { label: "Talent Pool", href: "/dashboard/talent-pool", icon: "groups" },
  { label: "Approvals", href: "/dashboard/approvals", icon: "approval", badge: "3" },
  { label: "Feedback Queue", href: "/dashboard/feedback-queue", icon: "reviews" },
];

type DashboardNavProps = {
  onToggleTheme?: () => void;
  isDark?: boolean;
};

export default function DashboardNav({ onToggleTheme, isDark }: DashboardNavProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard" || pathname?.startsWith("/dashboard/projects");
    }
    return pathname?.startsWith(href);
  };

  return (
    <nav className="sticky top-0 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 z-50">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8 lg:gap-12">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[var(--ntt-blue)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl">hub</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white uppercase">
                SSX<span className="text-[var(--ntt-blue)]">.</span>AI
              </span>
              <p className="text-[9px] font-bold text-slate-400 tracking-[0.2em] leading-none uppercase -mt-0.5">
                Manager Portal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  relative px-4 py-2 text-sm font-semibold transition-all rounded-xl flex items-center gap-2
                  ${isActive(item.href)
                    ? "text-[var(--ntt-blue)] bg-blue-50/50 dark:bg-blue-900/20"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/50"
                  }
                `}
              >
                {item.label}
                {item.badge && (
                  <span className="ml-1 px-1.5 py-0.5 bg-[var(--ntt-blue)] text-white text-[10px] font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[var(--ntt-blue)] rounded-full" />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 lg:gap-6">
          {/* AI Status Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-full border border-emerald-200/50 dark:border-emerald-800/30">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              AI Active
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all"
          >
            <span className="material-symbols-outlined text-xl">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>

          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all">
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-950"></span>
          </button>

          {/* User Profile */}
          <div className="hidden sm:flex items-center gap-3 pl-4 lg:pl-6 border-l border-slate-200 dark:border-slate-800">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900 dark:text-white">Sarah Chen</p>
              <p className="text-[10px] text-slate-500 font-medium">NTT Manager</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm">
              <img
                alt="User"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw"
              />
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/50 dark:border-slate-800/50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl">
          <div className="max-w-[1440px] mx-auto px-6 py-4 space-y-1">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all
                  ${isActive(item.href)
                    ? "text-[var(--ntt-blue)] bg-blue-50/50 dark:bg-blue-900/20"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50"
                  }
                `}
              >

                {item.label}
                {item.badge && (
                  <span className="ml-auto px-2 py-0.5 bg-[var(--ntt-blue)] text-white text-[10px] font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
