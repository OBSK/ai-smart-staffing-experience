"use client";

type SearchHeaderProps = {
  contextTitle: string;
  skills: string[];
  level: string;
  minYearsExperience: number;
  onRefineClick: () => void;
  getSkillDisplayName: (skill: string) => string;
};

export default function SearchHeader({
  contextTitle,
  skills,
  level,
  minYearsExperience,
  onRefineClick,
  getSkillDisplayName,
}: SearchHeaderProps) {
  return (
    <div className="sticky top-16 w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 border-b border-slate-200 dark:border-slate-800/50 z-40">
      <div className="max-w-[1600px] mx-auto px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Context:
            </span>
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {contextTitle}
            </span>
          </div>
          <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-3 py-1 bg-blue-50/80 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/30 rounded-lg flex items-center gap-2"
              >
                <span className="text-[10px] font-bold text-[var(--ntt-blue)] dark:text-blue-300 uppercase">
                  {getSkillDisplayName(skill)}
                </span>
              </div>
            ))}
            <div className="px-3 py-1 bg-indigo-50/80 dark:bg-indigo-900/20 border border-indigo-100/50 dark:border-indigo-800/30 rounded-lg flex items-center gap-2">
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-300 uppercase">
                Level: {level}
              </span>
            </div>
            <div className="px-3 py-1 bg-emerald-50/80 dark:bg-emerald-900/20 border border-emerald-100/50 dark:border-emerald-800/30 rounded-lg flex items-center gap-2">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-300 uppercase">
                Min XP: {minYearsExperience} yrs
              </span>
            </div>
            <button
              onClick={onRefineClick}
              className="overflow-hidden px-3 py-1 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg flex items-center gap-1.5 hover:bg-white dark:hover:bg-slate-800 transition-colors group"
            >
              <span className="material-symbols-outlined inline-block origin-center text-[14px] text-slate-400 transition-transform transition-colors duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:rotate-90 group-hover:text-[var(--ntt-blue)]">
                add
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase transition-colors duration-200 group-hover:text-[var(--ntt-blue)]">
                Refine
              </span>
            </button>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-800/30">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            LIVE AI ANALYSIS
          </div>
        </div>
      </div>
    </div>
  );
}
