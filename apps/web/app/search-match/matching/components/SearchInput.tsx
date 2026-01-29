"use client";

export default function SearchInput() {
  return (
    <div className="fixed bottom-8 left-0 w-full z-50 px-8 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <div className="glass-panel rounded-[32px] shadow-2xl border-white/20 p-1.5 group transition-all focus-within:ring-4 focus-within:ring-blue-500/10">
          <div className="flex items-center gap-3 px-4 py-2">
            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
              <span className="material-symbols-outlined text-2xl">
                attach_file
              </span>
            </button>
            <input
              className="flex-1 bg-transparent border-none focus:ring-0 text-base font-medium placeholder:text-slate-400 text-slate-700 dark:text-slate-200 outline-none"
              placeholder="Ask AI to refine these matches or add constraints..."
              type="text"
            />
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                <span className="material-symbols-outlined text-2xl">
                  mic
                </span>
              </button>
              <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>
              <button className="w-12 h-12 bg-[var(--ntt-blue)] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-105 transition-all">
                <span className="material-symbols-outlined text-xl">
                  auto_awesome
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
