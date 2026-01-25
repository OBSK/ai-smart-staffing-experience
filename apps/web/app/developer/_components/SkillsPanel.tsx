import { SkillTag } from "../_types";
import { SkillTag as SkillTagComponent } from "./SkillTag";

interface SkillsPanelProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  primarySkills: SkillTag[];
  cloudSkills: SkillTag[];
  frameworkSkills: SkillTag[];
  skillsCount: number;
  onAddSkill: () => void;
  onViewAll: () => void;
}

export function SkillsPanel({
  searchQuery,
  setSearchQuery,
  primarySkills,
  cloudSkills,
  frameworkSkills,
  skillsCount,
  onAddSkill,
  onViewAll,
}: SkillsPanelProps) {
  return (
    <section className="glass-panel rounded-[40px] p-6 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-500/10 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300 text-lg">
              terminal
            </span>
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
              Technical Proficiency
            </h2>
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">
              {skillsCount} Skills Tracked
            </p>
          </div>
        </div>
        <button
          onClick={onAddSkill}
          className="w-7 h-7 bg-[var(--ntt-blue)] rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform"
        >
          <span className="material-symbols-outlined text-sm">add</span>
        </button>
      </div>
      <div className="relative mb-6">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
          search
        </span>
        <input
          className="w-full bg-slate-50/50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] placeholder-slate-400 transition-all"
          placeholder="Search technologies..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="space-y-4">
        {/* Primary Stack - Compact */}
        <div className="space-y-2">
          <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
            Primary Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {primarySkills.slice(0, 3).map((skill) => (
              <SkillTagComponent key={skill.name} skill={skill} />
            ))}
          </div>
        </div>

        {/* Cloud & DevOps - Compact */}
        <div className="space-y-2">
          <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-600">
            Cloud & DevOps
          </h4>
          <div className="flex flex-wrap gap-2">
            {cloudSkills.slice(0, 2).map((skill) => (
              <SkillTagComponent key={skill.name} skill={skill} />
            ))}
          </div>
        </div>

        {/* Frameworks - Compact */}
        <div className="space-y-2">
          <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-600">
            Frameworks
          </h4>
          <div className="flex flex-wrap gap-2">
            {frameworkSkills.slice(0, 2).map((skill) => (
              <SkillTagComponent key={skill.name} skill={skill} />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <button
          onClick={onViewAll}
          className="w-full mt-4 px-4 py-3 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[var(--ntt-blue)] transition-all flex items-center justify-center gap-2"
        >
          <span>View All Skills</span>
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </button>
      </div>
    </section>
  );
}
