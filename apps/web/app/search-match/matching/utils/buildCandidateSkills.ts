import type { Skill } from "../components/RefineSkillsModal";
import type { Employee } from "../types.ts";

export function buildCandidateSkills(
  employee: Employee,
  isSkillMatched: (skillName: string) => boolean
): Skill[] {
  const skillMap = new Map<string, Skill>();

  // Añadir customSkills (tienen name, category, level)
  (employee.skills?.customSkills || []).forEach((cs) => {
    const name = String(cs.name).toLowerCase();
    const cat = String(cs.category || "").toLowerCase();
    if (!skillMap.has(name)) {
      skillMap.set(name, {
        name,
        level: cs.level || 1,
        category: cat || "Tech Stack",
      });
    }
  });

  // Añadir skillNames que no estén ya presentes
  // Intentar buscar el nivel en customSkills primero
  (employee.skillNames || []).forEach((sn) => {
    const name = String(sn).toLowerCase();
    if (!skillMap.has(name)) {
      // Buscar si existe en customSkills para obtener el nivel correcto
      const customSkill = (employee.skills?.customSkills || []).find(
        (cs) => String(cs.name).toLowerCase() === name
      );

      skillMap.set(name, {
        name,
        level: customSkill?.level || 1,
        category: "Tech Stack",
      });
    }
  });

  const allSkillsArr = Array.from(skillMap.values());

  // Priorizar los que hagan match con los tags (isSkillMatched) y rellenar con el resto hasta 6
  const matchedSkillsArr = allSkillsArr.filter((s) => isSkillMatched(s.name));
  const otherSkillsArr = allSkillsArr.filter((s) => !isSkillMatched(s.name));

  return [...matchedSkillsArr, ...otherSkillsArr].slice(0, 6);
}
