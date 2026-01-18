"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DiscoveryPage() {
  const router = useRouter();
  const [requirement, setRequirement] = useState("");

  const handleSubmit = () => {
    if (requirement.trim()) {
      router.push("/search-match/processing");
    }
  };

  return (
    <div className="bg-mesh text-slate-900 dark:text-slate-100 min-h-[calc(100vh-80px)] flex flex-col overflow-hidden">
      <main className="flex-1 flex flex-col items-center justify-center relative px-6">
          <div className="w-full max-w-4xl flex flex-col items-center text-center">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-800 dark:text-white mb-12 opacity-90">
              What talent does your <br />
              <span className="text-[var(--ntt-blue)]">project need today?</span>
            </h1>

            <div className="w-full mb-12">
              <div className="glass-panel rounded-[32px] shadow-2xl border-white/40 p-2 group transition-all focus-within:ring-4 focus-within:ring-blue-500/10">
                <div className="flex items-center gap-4 px-6 py-4">
                  <button className="text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                    <span className="material-symbols-outlined text-2xl">
                      add_circle
                    </span>
                  </button>
                  <input
                    type="text"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-medium placeholder:text-slate-300 text-slate-700 dark:text-slate-200 outline-none"
                    placeholder="Describe your requirement or drop files..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSubmit();
                      }
                    }}
                  />
                  <div className="flex items-center gap-4">
                    <button className="text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                      <span className="material-symbols-outlined text-2xl">
                        mic
                      </span>
                    </button>
                    <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700"></div>
                    <button
                      onClick={handleSubmit}
                      className="w-14 h-14 bg-[var(--ntt-blue)] text-white rounded-[22px] flex items-center justify-center shadow-xl shadow-blue-500/30 hover:scale-105 transition-all"
                    >
                      <span className="material-symbols-outlined text-2xl">
                        auto_awesome
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <button
                onClick={() => {
                  setRequirement("Build a Cloud Native Architecture");
                }}
                className="suggestion-card glass-panel px-6 py-3 rounded-2xl flex items-center gap-3 transition-all duration-300 group border-white/40"
              >
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
                  cloud
                </span>
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Build a Cloud Native Architecture
                </span>
              </button>
              <button
                onClick={() => {
                  setRequirement("Modernize Legacy Banking Systems");
                }}
                className="suggestion-card glass-panel px-6 py-3 rounded-2xl flex items-center gap-3 transition-all duration-300 group border-white/40"
              >
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
                  account_balance
                </span>
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Modernize Legacy Banking Systems
                </span>
              </button>
              <button
                onClick={() => {
                  setRequirement("Audit for PCI-DSS Compliance");
                }}
                className="suggestion-card glass-panel px-6 py-3 rounded-2xl flex items-center gap-3 transition-all duration-300 group border-white/40"
              >
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
                  security
                </span>
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Audit for PCI-DSS Compliance
                </span>
              </button>
            </div>

            <div className="drop-zone-glow w-full max-w-lg">
              <div className="glass-panel border-dashed border-2 border-slate-300/50 dark:border-slate-700/50 rounded-[32px] p-8 flex flex-col items-center justify-center group hover:border-[var(--ntt-blue)]/50 transition-all cursor-pointer bg-white/20">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[var(--ntt-blue)]">
                    upload_file
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">
                  Upload Project Documentation
                </p>
                <p className="text-xs text-slate-400/80">
                  Drop SOW, RFP, or Job Description PDF
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 flex items-center gap-8 opacity-40">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">shield</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Enterprise Secure
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">memory</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                AI-Native Engine
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">bolt</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Instant Matching
              </span>
            </div>
          </div>
        </main>

        <div className="fixed top-0 right-0 h-full w-2 shadow-2xl bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>

        <style jsx>{`
          .bg-mesh {
            background-color: #fbfdff;
            background-image: radial-gradient(
                at 0% 0%,
                rgba(0, 96, 223, 0.05) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 100% 100%,
                rgba(0, 96, 223, 0.08) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 50% 50%,
                rgba(255, 255, 255, 0) 0px,
                rgba(0, 96, 223, 0.02) 100%
              );
          }
          .dark .bg-mesh {
            background-color: #0b0f1a;
            background-image: radial-gradient(
                at 0% 0%,
                rgba(0, 96, 223, 0.1) 0px,
                transparent 50%
              ),
              radial-gradient(
                at 100% 100%,
                rgba(0, 96, 223, 0.15) 0px,
                transparent 50%
              );
          }
          .drop-zone-glow {
            position: relative;
          }
          .drop-zone-glow::after {
            content: "";
            position: absolute;
            inset: -2px;
            background: linear-gradient(
              45deg,
              var(--ntt-blue),
              transparent,
              var(--ntt-blue)
            );
            opacity: 0.15;
            filter: blur(15px);
            border-radius: inherit;
            z-index: -1;
          }
          .suggestion-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px -10px rgba(0, 96, 223, 0.2);
          }
        `}</style>
      </div>
  );
}
