"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Modal from "../../../../components/Modal";
import { motion, AnimatePresence } from "framer-motion";

export type Skill = {
  name: string;
  level: number;
  category: string;
  weight?: number;
};

const getLevelLabel = (level: number): string => {
  const labels: Record<number, string> = {
    1: "Junior",
    2: "Mid",
    3: "Senior",
    4: "Expert",
    5: "Master",
  };
  return labels[level] || "Mid";
};

type RefineSkillsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedSkills: Skill[];
  availableSkills: Skill[];
  onApply: (skills: Skill[]) => void;
};

export default function RefineSkillsModal({
  isOpen,
  onClose,
  selectedSkills,
  availableSkills,
  onApply,
}: RefineSkillsModalProps) {
  const [skills, setSkills] = useState<Skill[]>(
    selectedSkills.map((s) => ({ ...s, weight: s.weight || 50 }))
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const searchRef = useRef<HTMLDivElement>(null);

  // Sincronizar skills cuando cambie selectedSkills (al abrir el modal)
  useEffect(() => {
    if (isOpen) {
      setSkills(selectedSkills.map((s) => ({ ...s, weight: s.weight || 50 })));
    }
  }, [isOpen, selectedSkills]);

  // Inicializar las categorías expandidas al abrir el modal
  useEffect(() => {
    if (isOpen) {
      const categories = new Set(skills.map(s => s.category || "Other"));
      setExpandedCategories(categories);
    }
  }, [isOpen, skills]);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  // Filtrar las skills que el usuario NO ha seleccionado
  const unselectedSkills = useMemo(() => {
    const selectedNames = skills.map((s) => s.name.toLowerCase());
    return availableSkills.filter(
      (skill) => !selectedNames.includes(skill.name.toLowerCase())
    );
  }, [availableSkills, skills]);

  // Filtrar las skills no seleccionadas según el término de búsqueda
  const filteredUnselectedSkills = useMemo(() => {
    if (!searchTerm.trim()) return unselectedSkills;
    const term = searchTerm.toLowerCase();
    return unselectedSkills.filter((skill) =>
      skill.name.toLowerCase().includes(term)
    );
  }, [unselectedSkills, searchTerm]);

  // Agrupar skills no seleccionadas por categoría
  const groupedUnselectedSkills = useMemo(() => {
    const grouped: Record<string, Skill[]> = {};
    filteredUnselectedSkills.forEach((skill) => {
      const category = skill.category || "Other";
      if (!grouped[category]) grouped[category] = [];
      grouped[category]!.push(skill);
    });
    return grouped;
  }, [filteredUnselectedSkills]);

  // Agrupar skills seleccionadas por categoría
  const groupedSelectedSkills = useMemo(() => {
    const grouped: Record<string, Skill[]> = {};
    skills.forEach((skill) => {
      const category = skill.category || "Other";
      if (!grouped[category]) grouped[category] = [];
      grouped[category]!.push(skill);
    });
    return grouped;
  }, [skills]);

  const handleWeightChange = (skillName: string, weight: number) => {
    setSkills(
      skills.map((s) => (s.name === skillName ? { ...s, weight } : s))
    );
  };

  const handleLevelChange = (skillName: string) => {
    setSkills(
      skills.map((s) => {
        if (s.name === skillName) {
          // Ciclar entre niveles 1-5
          const newLevel = s.level >= 5 ? 1 : s.level + 1;
          return { ...s, level: newLevel };
        }
        return s;
      })
    );
  };

  const handleRemoveSkill = (skillName: string) => {
    setSkills(skills.filter((s) => s.name !== skillName));
  };

  const handleAddSkill = (skill: Skill) => {
    setSkills([...skills, { ...skill, weight: 50 }]);
    setSearchTerm("");
  };

  const handleApply = () => {
    onApply(skills);
    onClose();
  };

  const handleReset = () => {
    setSkills(selectedSkills.map((s) => ({ ...s, weight: 50 })));
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, { bg: string; dot: string }> = {
      "Tech Stack": { bg: "#EFF6FF", dot: "#3B82F6" },
      Cloud: { bg: "#F0F9FF", dot: "#0EA5E9" },
      "Domain Expertise": { bg: "#EEF2FF", dot: "#6366F1" },
      Security: { bg: "#FAF5FF", dot: "#A855F7" },
      "Soft Skills": { bg: "#FFFBEB", dot: "#F59E0B" },
      Other: { bg: "#F8FAFC", dot: "#64748B" },
    };
    return colors[category] || { bg: "#F8FAFC", dot: "#64748B" };
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-2xl" showCloseButton={false}>
      {/* Header */}
      <div className="px-8 pt-8 pb-4 flex justify-between items-start border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Refine Talent Match Criteria
          </h2>
          <p className="text-xs font-medium text-slate-400 mt-1">
            Adjust skill priorities to refine AI matching results
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-8 py-4 border-b border-slate-100 dark:border-slate-800">
        <div className="relative" ref={searchRef}>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-[var(--ntt-blue)] transition-colors pointer-events-none">
              search
            </span>
            <input
              className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-medium placeholder:text-slate-400 focus:ring-2 focus:ring-[var(--ntt-blue)]/10 transition-all shadow-inner text-slate-900 dark:text-white"
              placeholder="Search or add skills (e.g. AWS, Python, Leadership)..."
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
            />
          </div>

          {/* Dropdown de skills disponibles con animación */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.2,
                  ease: [0.23, 1, 0.32, 1]
                }}
                className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl max-h-96 overflow-y-auto z-50"
              >
                {Object.keys(groupedUnselectedSkills).length > 0 ? (
                  <div className="p-4 space-y-4">
                    {Object.entries(groupedUnselectedSkills).map(
                      ([category, categorySkills]) => (
                        <motion.div
                          key={category}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <span
                              className="w-1 h-1 rounded-full"
                              style={{ backgroundColor: getCategoryColor(category).dot }}
                            ></span>{" "}
                            {category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {categorySkills.map((skill) => (
                              <button
                                key={skill.name}
                                onClick={() => handleAddSkill(skill)}
                                className="skill-badge px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 hover:border-[var(--ntt-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-[var(--ntt-blue)] transition-colors flex items-center gap-1.5"
                              >
                                <span className="material-symbols-outlined text-[16px]">
                                  add
                                </span>{" "}
                                {skill.name}
                                <span className="text-[9px] font-bold bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400">
                                  {getLevelLabel(skill.level)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )
                    )}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 text-center"
                  >
                    <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-2 block">
                      {searchTerm.trim() ? "search_off" : "search"}
                    </span>
                    <p className="text-sm font-medium text-slate-400">
                      {searchTerm.trim()
                        ? `No skills found matching "${searchTerm}"`
                        : "Start typing to search for skills"}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Skills con Sliders - Agrupados por Categoría */}
      <div className="px-8 py-6 overflow-y-auto custom-scrollbar flex-1">
        {Object.keys(groupedSelectedSkills).length === 0 ? (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-4 block">
              category
            </span>
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-2">
              No Skills Selected
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Use the search bar above to add skills to your criteria
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedSelectedSkills).map(
              ([category, categorySkills]) => {
                const isExpanded = expandedCategories.has(category);
                const categoryColor = getCategoryColor(category);

                return (
                  <div key={category} className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                    {/* Category Header */}
                    <button
                      onClick={() => toggleCategory(category)}
                      className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: getCategoryColor(category).dot }}
                        ></div>
                        <h3 className="text-xs font-black uppercase tracking-[0.15em] text-slate-700 dark:text-slate-300">
                          {category}
                        </h3>
                        <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                          {categorySkills.length}
                        </span>
                      </div>
                      <span className={`material-symbols-outlined text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-all ${isExpanded ? 'rotate-180' : ''}`}>
                        expand_more
                      </span>
                    </button>

                    {/* Category Skills */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-5 border-t border-slate-100 dark:border-slate-700 pt-4">
                            {categorySkills.map((skill) => (
                              <div key={skill.name} className="space-y-3">
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center gap-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                      {skill.name}
                                    </label>
                                    <button
                                      onClick={() => handleLevelChange(skill.name)}
                                      className="text-[9px] font-bold bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-slate-500 dark:text-slate-400 hover:bg-[var(--ntt-blue)] hover:text-white transition-all cursor-pointer flex items-center gap-1"
                                      title="Click to change level"
                                    >
                                      <span className="material-symbols-outlined text-[12px]">trending_up</span>
                                      {getLevelLabel(skill.level)}
                                    </button>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-black text-[var(--ntt-blue)] bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded">
                                      {skill.weight}%
                                    </span>
                                    <button
                                      onClick={() => handleRemoveSkill(skill.name)}
                                      className="text-slate-300 hover:text-red-500 transition-colors flex items-center justify-center w-7 h-7 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                      <span className="material-symbols-outlined text-[18px]">
                                        delete
                                      </span>
                                    </button>
                                  </div>
                                </div>

                                {/* Slider con etiquetas */}
                                <div className="space-y-1">
                                  <input
                                    className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[var(--ntt-blue)] slider-thumb"
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={skill.weight}
                                    onChange={(e) =>
                                      handleWeightChange(
                                        skill.name,
                                        parseInt(e.target.value)
                                      )
                                    }
                                  />
                                  <div className="flex justify-between text-[9px] font-medium text-slate-400">
                                    <span>Optional</span>
                                    <span>Nice to Have</span>
                                    <span>Critical</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-8 py-6 border-t border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
        >
          Reset All
        </motion.button>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleApply}
            className="px-6 py-2.5 bg-[var(--ntt-blue)] text-white text-xs font-bold rounded-xl primary-glow hover:bg-blue-700 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">
              sync
            </span>
            Apply &amp; Re-analyze
          </motion.button>
        </div>
      </div>
    </Modal>
  );
}
