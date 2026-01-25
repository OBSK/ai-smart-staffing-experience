import Modal from "../../../../components/Modal";
import { SkillCategoryOption, SkillTag } from "../../_types";

interface AddSkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSkill: SkillTag | null;
  newSkillName: string;
  setNewSkillName: (value: string) => void;
  newSkillLevel: number;
  setNewSkillLevel: (value: number) => void;
  newSkillCategory: SkillTag["category"];
  setNewSkillCategory: (value: SkillTag["category"]) => void;
  categories: SkillCategoryOption[];
  onDelete: () => void;
  onSave: () => void;
}

export function AddSkillModal({
  isOpen,
  onClose,
  selectedSkill,
  newSkillName,
  setNewSkillName,
  newSkillLevel,
  setNewSkillLevel,
  newSkillCategory,
  setNewSkillCategory,
  categories,
  onDelete,
  onSave,
}: AddSkillModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-lg"
    >
      <div className="w-full rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {selectedSkill ? "Edit Skill" : "Add New Skill"}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {selectedSkill
              ? "Update skill details and proficiency level"
              : "Add a new skill to your portfolio"}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Skill Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Skill Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
              placeholder="e.g., TypeScript, Docker, React"
              value={selectedSkill ? selectedSkill.name : newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              disabled={!!selectedSkill}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Category
            </label>
            <select
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
              value={selectedSkill ? selectedSkill.category : newSkillCategory}
              onChange={(e) =>
                setNewSkillCategory(
                  e.target.value
                )
              }
            >
              {categories.length ? (
                categories.map((category) => (
                  <option
                    key={category.value}
                    value={category.value}
                  >
                    {category.label}
                  </option>
                ))
              ) : (
                <option value="">Sin categorías disponibles</option>
              )}
            </select>
          </div>

          {/* Proficiency Level */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">
              Proficiency Level
            </label>
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  onClick={() => setNewSkillLevel(level)}
                  className={`w-12 h-12 rounded-xl border-2 transition-all ${
                    (selectedSkill ? selectedSkill.level : newSkillLevel) >= level
                      ? "border-[var(--ntt-blue)] bg-[var(--ntt-blue)] text-white"
                      : "border-slate-200 dark:border-slate-800 text-slate-400"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 mt-2">
              1 = Beginner • 2 = Intermediate • 3 = Advanced • 4 = Expert • 5 =
              Master
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-between">
          {selectedSkill && (
            <button
              onClick={onDelete}
              className="px-6 py-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all"
            >
              Delete Skill
            </button>
          )}
          <div className="flex gap-3 ml-auto">
            <button
              onClick={onClose}
              className="px-6 py-3 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all"
            >
              Cancel
            </button>
            <button
              onClick={onSave}
              className="px-8 py-3 text-sm font-bold text-white bg-[var(--ntt-blue)] hover:bg-blue-600 rounded-2xl transition-all"
            >
              {selectedSkill ? "Update" : "Add Skill"}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
