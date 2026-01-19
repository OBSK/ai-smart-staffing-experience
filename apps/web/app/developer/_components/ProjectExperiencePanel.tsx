import { ProjectExperience } from "../_types";

interface ProjectExperiencePanelProps {
  projectExperiences: ProjectExperience[];
  onAddProject: () => void;
}

export function ProjectExperiencePanel({
  projectExperiences,
  onAddProject,
}: ProjectExperiencePanelProps) {
  return (
    <section className="glass-panel rounded-[40px] p-6 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg">
              work_history
            </span>
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
              Project Experience
            </h2>
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Past Deployments
            </p>
          </div>
        </div>
        <button
          onClick={onAddProject}
          className="w-7 h-7 bg-[var(--ntt-blue)] rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform"
        >
          <span className="material-symbols-outlined text-sm">add</span>
        </button>
      </div>
      <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
        {projectExperiences.map((project) => (
          <div
            key={project.id}
            className="bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/50 group hover:border-blue-200 dark:hover:border-blue-900/50 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
                  <img
                    alt="Client logo"
                    className="w-full h-full object-contain rounded"
                    src={project.logoUrl}
                  />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-[9px] text-slate-500 font-medium">
                    {project.duration} • {project.industry}
                  </p>
                </div>
              </div>
              {project.autoSynced && (
                <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded text-[8px] font-black text-emerald-600 uppercase tracking-tighter">
                  <span className="material-symbols-outlined text-[10px]">
                    sync
                  </span>
                  Auto-Synced
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed italic">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
