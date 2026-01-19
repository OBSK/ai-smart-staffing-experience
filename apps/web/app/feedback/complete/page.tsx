"use client";

import { useRouter } from "next/navigation";

export default function CompletePage() {
  const router = useRouter();

  const handleEvaluateAnother = () => {
    router.push("/feedback/project-evaluation");
  };

  const handleReturnToDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-8 py-16 relative z-10">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50 mb-8 relative">
          <div className="absolute inset-0 bg-emerald-400/20 blur-2xl rounded-full"></div>
          <span className="material-symbols-outlined text-5xl text-emerald-500 relative z-10">
            check_circle
          </span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
          Evaluation Complete
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
          Thank you for providing your feedback for Alexander Wright.
        </p>
      </div>

      <div className="glass-panel w-full rounded-[48px] p-10 shadow-2xl shadow-blue-500/5 border-blue-100/20 mb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-[var(--ntt-blue)]">
            <span className="material-symbols-outlined text-2xl">
              auto_awesome
            </span>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
              AI Summary
            </h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
              Alexander Wright • Cloud Architecture
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">
                Key Themes Identified
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-white/40 dark:bg-slate-800/40 rounded-2xl border border-white/60 dark:border-slate-700/60">
                  <span className="material-symbols-outlined text-emerald-500">
                    verified
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Exceptional Technical Leadership
                    </p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Demonstrated strong guidance during the Q3 cloud migration
                      initiatives.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/40 dark:bg-slate-800/40 rounded-2xl border border-white/60 dark:border-slate-700/60">
                  <span className="material-symbols-outlined text-blue-500">
                    psychology
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Strategic Problem Solving
                    </p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Efficiently navigated banking infrastructure complexities
                      with scalable solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
              Session Metrics
            </h3>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Average Session Rating</span>
                  <span className="text-slate-900 dark:text-white">
                    4.8 / 5.0
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full w-[96%]"
                    style={{ boxShadow: "0 0 8px rgba(251, 191, 36, 0.4)" }}
                  ></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Input Depth</span>
                  <span className="text-slate-900 dark:text-white">High</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--ntt-blue)] rounded-full w-[85%]"
                    style={{ boxShadow: "0 0 8px rgba(0, 96, 223, 0.4)" }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[11px] leading-relaxed italic text-slate-400">
                The AI engine has synthesized these insights into the final
                performance report for project Banking Infra.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 w-full max-w-2xl">
        <button
          onClick={handleEvaluateAnother}
          className="flex-1 w-full py-5 px-8 rounded-2xl border-2 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-xl">group_add</span>
          Evaluate Another Team Member
        </button>
        <button
          onClick={handleReturnToDashboard}
          className="flex-1 w-full py-5 px-8 rounded-2xl bg-[var(--ntt-blue)] text-white font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          style={{
            boxShadow:
              "0 0 20px rgba(0, 96, 223, 0.12), 0 10px 15px -3px rgba(0, 96, 223, 0.1)",
          }}
        >
          Return to Project Dashboard
          <span className="material-symbols-outlined text-xl">dashboard</span>
        </button>
      </div>
    </main>
  );
}
