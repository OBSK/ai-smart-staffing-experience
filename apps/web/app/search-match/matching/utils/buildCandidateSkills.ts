import type { Skill } from "../components/RefineSkillsModal";
import type { Employee } from "../types.ts";

/**
 * Normaliza el nombre de una skill:
 * - Convierte a minúsculas
 * - Elimina signos de puntuación
 * - Convierte espacios a guiones bajos
 */
const normalizeSkillName = (name: string): string => {
  return String(name)
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Eliminar puntuación
    .replace(/\s+/g, '_') // Convertir espacios a _
    .trim();
};

export function buildCandidateSkills(
  employee: Employee,
  isSkillMatched: (skillName: string) => boolean
): Skill[] {
  const skillMap = new Map<string, Skill>();

  // Primero, crear un mapa de skills para búsqueda rápida por nombre
  const skillsMap = new Map<string, { level: number; category: string; originalName: string }>();
  (employee.skills || []).forEach((skill) => {
    const normalizedName = normalizeSkillName(skill.name);
    const originalName = String(skill.name).trim();
    const originalCategory = String(skill.category || "Tech Stack").trim(); // NO convertir a minúsculas
    const skillLevel = Number(skill.level) || 1; // Asegurar que sea número

    skillsMap.set(normalizedName, {
      level: skillLevel,
      category: originalCategory, // Mantener el formato original
      originalName,
    });
  });

  // Añadir skills al mapa principal
  skillsMap.forEach((value, normalizedName) => {
    skillMap.set(normalizedName, {
      name: value.originalName, // Usar el nombre original para mostrar
      level: Number(value.level) || 1, // Asegurar que sea número
      category: value.category || "Tech Stack",
    });
  });

  // Añadir skillNames que no estén ya presentes
  // Buscar el nivel en skills primero
  (employee.skillNames || []).forEach((sn) => {
    const normalizedName = normalizeSkillName(sn);
    const originalName = String(sn).trim();
    if (!skillMap.has(normalizedName)) {
      // Buscar si existe en skills para obtener el nivel correcto
      const skillData = skillsMap.get(normalizedName);

      skillMap.set(normalizedName, {
        name: originalName, // Usar el nombre original para mostrar
        level: Number(skillData?.level) || 1, // Asegurar que sea número
        category: skillData?.category || "Tech Stack",
      });
    }
  });

  const allSkillsArr = Array.from(skillMap.values());

  // Priorizar los que hagan match con los tags (isSkillMatched) y rellenar con el resto hasta 6
  // Normalizar el nombre antes de verificar el match
  const matchedSkillsArr = allSkillsArr.filter((s) => isSkillMatched(normalizeSkillName(s.name)));
  const otherSkillsArr = allSkillsArr.filter((s) => !isSkillMatched(normalizeSkillName(s.name)));

  const result = [...matchedSkillsArr, ...otherSkillsArr].slice(0, 6);

  return result;
}
