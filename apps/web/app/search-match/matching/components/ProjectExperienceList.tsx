"use client";

type Project = {
  title: string;
  role: string;
};

type ProjectExperienceListProps = {
  projects: Project[];
};

export default function ProjectExperienceList({
  projects,
}: ProjectExperienceListProps) {
  return (
    <div>
      <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-4">
        Core Experience
      </h4>
      <div className="space-y-4">
        {projects.map((project, i) => (
          <div
            key={i}
            className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:border-blue-200 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700">
                <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-[var(--ntt-blue)]">
                  {i === 0 ? "account_balance" : "security"}
                </span>
              </div>
              <div>
                <h6 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {project.title}
                </h6>
                <p className="text-[10px] font-bold text-[var(--ntt-blue)] uppercase">
                  {project.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
