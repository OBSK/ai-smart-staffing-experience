"use client";

type SkillBadgeProps = {
  name: string;
  level: number;
  isMatched: boolean;
  variant?: "default" | "compact";
};

export default function SkillBadge({
  name,
  level,
  isMatched,
  variant = "default",
}: SkillBadgeProps) {
  if (variant === "compact") {
    return (
      <div
        className={`flex items-center backdrop-blur-sm border rounded-lg px-2.5 py-1 gap-2 shadow-sm ${
          isMatched
            ? "bg-white/50 dark:bg-slate-900/50 border-emerald-500/30"
            : "bg-white/30 dark:bg-slate-900/30 border-white/20 dark:border-slate-700/50"
        }`}
      >
        <div
          className={`w-1.5 h-1.5 rounded-full ${
            isMatched
              ? "bg-emerald-500"
              : "bg-slate-300 dark:bg-slate-600"
          }`}
        ></div>
        <span
          className={`text-[11px] font-bold uppercase tracking-wide ${
            isMatched
              ? "text-slate-700 dark:text-slate-200"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {name}
        </span>
        <span
          className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
            isMatched
              ? "bg-slate-100 dark:bg-slate-800 text-slate-500"
              : "bg-slate-100/50 dark:bg-slate-800/50 text-slate-400"
          }`}
        >
          L{level}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center backdrop-blur-sm border rounded-lg px-3 py-1.5 gap-2 shadow-sm ${
        isMatched
          ? "bg-white/50 dark:bg-slate-900/50 border-emerald-500/30 hover:border-emerald-500/50"
          : "bg-white/30 dark:bg-slate-900/30 border-white/20 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600"
      }`}
    >
      <div
        className={`w-2 h-2 rounded-full ${
          isMatched ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"
        }`}
      ></div>
      <span
        className={`text-xs font-bold uppercase tracking-wide ${
          isMatched
            ? "text-slate-700 dark:text-slate-200"
            : "text-slate-500 dark:text-slate-400"
        }`}
      >
        {name}
      </span>
      <span
        className={`text-[10px] font-black px-2 py-0.5 rounded ${
          isMatched
            ? "bg-slate-100 dark:bg-slate-800 text-slate-500"
            : "bg-slate-100/50 dark:bg-slate-800/50 text-slate-400"
        }`}
      >
        L{level}
      </span>
    </div>
  );
}
