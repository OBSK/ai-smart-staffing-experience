import Modal from "../../../../components/Modal";
import { SkillTag } from "../../_types";
import { SkillTag as SkillTagComponent } from "../SkillTag";

interface SkillsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSkill: (category: "primary" | "cloud" | "framework") => void;
  onSelectSkill: (skill: SkillTag) => void;
  primarySkills: SkillTag[];
  cloudSkills: SkillTag[];
  frameworkSkills: SkillTag[];
}

export function SkillsModal({
  isOpen,
  onClose,
  onAddSkill,
  onSelectSkill,
  primarySkills,
  cloudSkills,
  frameworkSkills,
}: SkillsModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-4xl"
      showCloseButton={false}
    >
      <div className="w-full rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
        {/* Header */}
        <div className="p-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-500/10 rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-700 dark:text-slate-300 text-2xl">
                terminal
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                All Technical Skills
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                Manage your skill portfolio
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-400"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-8">
          {/* Primary Stack */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                Primary Stack
              </h4>
              <button
                onClick={() => onAddSkill("primary")}
                className="text-xs font-bold text-[var(--ntt-blue)] hover:underline"
              >
                + Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {primarySkills.map((skill) => (
                <SkillTagComponent
                  key={skill.name}
                  skill={skill}
                  onClick={() => onSelectSkill(skill)}
                  interactive
                />
              ))}
            </div>
          </div>

          {/* Cloud & DevOps */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-emerald-600">
                Cloud & DevOps
              </h4>
              <button
                onClick={() => onAddSkill("cloud")}
                className="text-xs font-bold text-emerald-600 hover:underline"
              >
                + Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {cloudSkills.map((skill) => (
                <SkillTagComponent
                  key={skill.name}
                  skill={skill}
                  onClick={() => onSelectSkill(skill)}
                  interactive
                />
              ))}
            </div>
          </div>

          {/* Frameworks */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-purple-600">
                Frameworks
              </h4>
              <button
                onClick={() => onAddSkill("framework")}
                className="text-xs font-bold text-purple-600 hover:underline"
              >
                + Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {frameworkSkills.map((skill) => (
                <SkillTagComponent
                  key={skill.name}
                  skill={skill}
                  onClick={() => onSelectSkill(skill)}
                  interactive
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3 text-sm font-bold text-white bg-[var(--ntt-blue)] hover:bg-blue-600 rounded-2xl transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
}
