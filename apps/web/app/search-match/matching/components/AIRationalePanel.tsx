"use client";

type AIRationalePanelProps = {
  rationale: string;
  strengths: string[];
};

export default function AIRationalePanel({
  rationale,
  strengths,
}: AIRationalePanelProps) {
  return (
    <div className="ai-rationale-gradient border border-blue-100/30 dark:border-blue-900/10 rounded-[32px] p-8 relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-1.5 bg-[var(--ntt-blue)] text-white rounded-lg">
          <span className="material-symbols-outlined text-xl">
            neurology
          </span>
        </div>
        <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
          AI Match Rationale
        </h4>
      </div>
      <div className="space-y-6">
        <p className="text-xl font-semibold text-slate-800 dark:text-slate-200 leading-snug italic">
          &quot;{rationale}&quot;
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[var(--ntt-blue)] rounded-full"></span>{" "}
              Technical Edge
            </h5>
            <ul className="space-y-4">
              {strengths.map((strength, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-slate-600 dark:text-slate-400"
                >
                  <span className="material-symbols-outlined text-emerald-500 text-xl">
                    check_circle
                  </span>
                  <span className="text-sm font-medium">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <style jsx>{`
        .ai-rationale-gradient {
          background: linear-gradient(
            135deg,
            rgba(0, 96, 223, 0.04) 0%,
            rgba(0, 96, 223, 0.01) 100%
          );
        }
      `}</style>
    </div>
  );
}
