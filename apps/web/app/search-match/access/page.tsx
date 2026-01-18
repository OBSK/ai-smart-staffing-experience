"use client";

import { useRouter } from "next/navigation";

export default function ClientAccessPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/search-match/discovery");
  };

  return (
    <div className="bg-mesh text-slate-900 dark:text-slate-100 min-h-[calc(100vh-80px)] flex flex-col items-center overflow-hidden">
      <main className="flex-1 w-full flex flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-lg glass-card rounded-[40px] p-10 md:p-12 text-center">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-3">
                Client Access
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
                Welcome to SSX-AI. Enter your details to access the shared
                project workspace and candidate matches.
              </p>
            </div>

            <form className="space-y-6 text-left" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-4">
                  Full Name
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                    person
                  </span>
                  <input
                    type="text"
                    placeholder="John Doe"
                    required
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800 focus:border-[var(--ntt-blue)] focus:ring-4 focus:ring-blue-500/10 transition-all text-slate-800 dark:text-slate-100 placeholder:text-slate-300 dark:placeholder:text-slate-600 font-medium outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-4">
                  Business Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                    mail
                  </span>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    required
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800 focus:border-[var(--ntt-blue)] focus:ring-4 focus:ring-blue-500/10 transition-all text-slate-800 dark:text-slate-100 placeholder:text-slate-300 dark:placeholder:text-slate-600 font-medium outline-none"
                  />
                </div>
              </div>

              <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl p-4 flex gap-3 items-start border border-blue-100/50 dark:border-blue-500/10">
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
                  info
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                  We&apos;ll use your email to keep you updated on candidate
                  matches and project progress.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-[var(--ntt-blue)] text-white rounded-2xl font-bold tracking-wide text-sm btn-glow transition-all flex items-center justify-center gap-2 group"
              >
                <span>START DISCOVERY</span>
                <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </form>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--ntt-blue)]/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        </main>

        <div className="pb-12 flex items-center gap-8 opacity-30">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">shield</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Enterprise Secure
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">lock</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Private Link
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              NTT Verified
            </span>
          </div>
        </div>

        <style jsx>{`
          .bg-mesh {
            background-color: #f8fafc;
            background-image: radial-gradient(
                at 0% 0%,
                rgba(0, 96, 223, 0.03) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 100% 0%,
                rgba(0, 96, 223, 0.05) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 50% 100%,
                rgba(0, 96, 223, 0.03) 0px,
                transparent 50%
              );
          }
          .dark .bg-mesh {
            background-color: #0f172a;
            background-image: radial-gradient(
                at 0% 0%,
                rgba(0, 96, 223, 0.1) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 100% 100%,
                rgba(0, 96, 223, 0.1) 0px,
                transparent 50%
              );
          }
          .glass-card {
            background: var(--glass-bg);
            backdrop-filter: blur(32px);
            -webkit-backdrop-filter: blur(32px);
            border: 1px solid var(--glass-border);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
          }
          .btn-glow {
            box-shadow: 0 0 20px var(--ntt-blue-glow);
          }
          .btn-glow:hover {
            box-shadow: 0 0 30px var(--ntt-blue-glow);
            transform: translateY(-1px);
          }
        `}</style>
      </div>
  );
}
