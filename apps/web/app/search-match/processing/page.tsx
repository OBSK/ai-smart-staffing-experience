"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProcessingPage() {
  const router = useRouter();

  useEffect(() => {
    // Simular procesamiento
    const timer = setTimeout(() => {
      router.push("/search-match/matching");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col overflow-hidden bg-gradient-radial">
      <main className="flex-1 flex flex-col items-center justify-center px-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center max-w-2xl w-full text-center">
            <div className="ai-sphere-container mb-16 relative">
              <div className="w-32 h-32 bg-[var(--ntt-blue)] rounded-full blur-2xl opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-48 h-48 rounded-full border border-blue-200/30 dark:border-blue-800/20 relative flex items-center justify-center animate-spin-slow">
                <div className="w-40 h-40 rounded-full border border-blue-400/20 dark:border-blue-600/10 flex items-center justify-center animate-spin-reverse">
                  <div className="w-16 h-16 bg-gradient-to-tr from-[var(--ntt-blue)] to-blue-400 rounded-full shadow-[0_0_40px_rgba(0,96,223,0.5)] flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-3xl animate-pulse">
                      neurology
                    </span>
                  </div>
                </div>

                <div className="absolute top-0 left-1/4 w-2 h-2 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50 animate-pulse"></div>
                <div className="absolute bottom-4 right-1/4 w-2 h-2 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50 animate-pulse delay-75"></div>
                <div className="absolute top-1/2 -left-4 w-3 h-3 bg-[var(--ntt-blue)] rounded-full shadow-lg shadow-blue-600/50 animate-pulse delay-150"></div>
                <div className="absolute top-1/4 -right-2 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse delay-300"></div>

                <div className="absolute inset-0 rounded-full border-t-2 border-blue-500/30 border-dashed rotate-45 animate-spin-slow"></div>
                <div className="absolute inset-4 rounded-full border-r-2 border-blue-400/20 border-dotted -rotate-12 animate-spin-reverse-slow"></div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
              Synthesizing{" "}
              <span className="text-[var(--ntt-blue)]">Top-Tier</span> Matches
            </h1>

            <div className="flex items-center gap-3 mb-16">
              <span className="material-symbols-outlined text-[var(--ntt-blue)] text-xl">
                genetics
              </span>
              <p className="text-lg font-medium text-slate-500 dark:text-slate-400 tracking-tight">
                Analyzing candidate DNA against Banking Infrastructure
                requirements
              </p>
            </div>

            <div className="w-full max-w-md mb-12">
              <div className="flex justify-between items-end mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    Processing Node Cluster 7
                  </span>
                </div>
                <span className="text-xs font-bold text-[var(--ntt-blue)]">
                  74%
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/20 dark:border-slate-700/30">
                <div className="h-full w-3/4 bg-gradient-to-r from-blue-600 to-[var(--ntt-blue)] progress-glow rounded-full relative">
                  <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-r from-transparent to-white/30"></div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-xl space-y-6 hidden">
              <div className="flex items-center gap-4 px-6 py-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/40 dark:border-slate-800/40">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-emerald-600 text-xl animate-bounce">
                    check_circle
                  </span>
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Requirements parsed
                  </p>
                  <p className="text-xs text-slate-500">
                    Extracted skills, seniority, and domain expertise
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 px-6 py-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md rounded-2xl border border-blue-200/50 dark:border-blue-800/30 animate-pulse">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[var(--ntt-blue)] text-xl">
                    model_training
                  </span>
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    AI matching in progress
                  </p>
                  <p className="text-xs text-slate-500">
                    Analyzing semantic fit and historical performance
                  </p>
                </div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>

              <div className="flex items-center gap-4 px-6 py-4 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md rounded-2xl border border-white/20 dark:border-slate-800/20 opacity-60">
                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-slate-400 text-xl">
                    neurology
                  </span>
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                    Generating AI rationale
                  </p>
                  <p className="text-xs text-slate-400">
                    Creating personalized explanations for each match
                  </p>
                </div>
              </div>
            </div>

          </div>
        </main>

        <footer className="w-full pb-12">
          <div className="max-w-[1440px] mx-auto px-8 flex flex-wrap justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm text-slate-400">
                account_balance
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                PCI-DSS Validation
              </span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm text-slate-400">
                database
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Kafka Expertise Score
              </span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm text-slate-400">
                verified_user
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Security Clearance Alpha
              </span>
            </div>
          </div>
        </footer>

        <div className="fixed top-0 right-0 h-full w-12 bg-gradient-to-l from-blue-500/[0.03] to-transparent pointer-events-none"></div>
        <div className="fixed top-0 left-0 h-full w-12 bg-gradient-to-r from-blue-500/[0.03] to-transparent pointer-events-none"></div>

        <style jsx>{`
          .bg-gradient-radial {
            background: radial-gradient(
              circle at 50% 50%,
              #f0f7ff 0%,
              #fdfdff 100%
            );
          }
          .dark .bg-gradient-radial {
            background: radial-gradient(
              circle at 50% 50%,
              #0c1222 0%,
              #080b14 100%
            );
          }
          @keyframes spin-slow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          @keyframes spin-reverse {
            from {
              transform: rotate(360deg);
            }
            to {
              transform: rotate(0deg);
            }
          }
          .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
          }
          .animate-spin-reverse {
            animation: spin-reverse 6s linear infinite;
          }
          .animate-spin-reverse-slow {
            animation: spin-reverse 10s linear infinite;
          }
          .delay-75 {
            animation-delay: 75ms;
          }
          .delay-150 {
            animation-delay: 150ms;
          }
          .delay-300 {
            animation-delay: 300ms;
          }
          .progress-glow {
            box-shadow: 0 0 20px rgba(0, 96, 223, 0.4);
          }
        `}</style>
      </div>
  );
}
