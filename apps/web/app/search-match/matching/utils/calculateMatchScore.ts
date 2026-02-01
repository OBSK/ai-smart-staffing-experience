import type { Skill } from "../components/RefineSkillsModal";
import type { Employee } from "../types.ts";

interface MatchScoreResult {
  matchScore: number;
  matchedSkillsList: string[];
}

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

/**
 * Calcula el multiplicador para el nivel de una skill usando una curva no lineal.
 * Los niveles altos (4-5) tienen valores muy similares, mientras que los niveles bajos
 * decaen más rápidamente.
 *
 * Level 5: 1.00 (100%)
 * Level 4: 0.92 (92%)
 * Level 3: 0.70 (70%)
 * Level 2: 0.35 (35%)
 * Level 1: 0.10 (10%)
 */
function getLevelMultiplier(level: number): number {
  const multipliers: Record<number, number> = {
    5: 1.00,
    4: 0.92,
    3: 0.70,
    2: 0.35,
    1: 0.10,
  };
  return multipliers[level] ?? 0.50; // Default para niveles fuera de rango
}

export function calculateMatchScore(
  employee: Employee,
  requiredSkills: Skill[],
  resolvedSkills: string[]
): MatchScoreResult {
  let totalScore = 0;
  let maxPossibleScore = 0;
  const matchedSkillsList: string[] = [];

  if (requiredSkills && requiredSkills.length > 0) {
    requiredSkills.forEach((reqSkill) => {
      const reqName = normalizeSkillName(reqSkill.name);
      const reqLevel = reqSkill.level || 3;
      const reqWeight = (reqSkill as any).weight || 50;
      const isAgnostic = (reqSkill as any).agnostic || false;

      maxPossibleScore += reqWeight;

      let employeeSkill = null;

      if (isAgnostic) {
        employeeSkill = (employee.skills || []).find(
          (skill: { name: string; category: string; level: number }) =>
            normalizeSkillName(skill.category || "") === reqName
        );
      } else {
        // Buscar por nombre de skill o por cualquiera de sus aliases
        const aliases = (reqSkill as any).aliases || [];
        const allSearchTerms = [reqName, ...aliases.map((a: string) => normalizeSkillName(a))];

        const hasInSkillNames = (employee.skillNames || []).some(
          (sn: string) => allSearchTerms.includes(normalizeSkillName(sn))
        );

        if (hasInSkillNames) {
          // Buscar la skill en skills por nombre o alias
          employeeSkill =
            (employee.skills || []).find(
              (skill: { name: string; category: string; level: number }) =>
                allSearchTerms.includes(normalizeSkillName(skill.name))
            ) || { name: reqSkill.name, level: 3, category: "" };
        }
      }

      if (employeeSkill) {
        matchedSkillsList.push(reqName);
        const empLevel = employeeSkill.level || 3;

        // Usar multiplicadores no lineales para calcular el ratio
        const empMultiplier = getLevelMultiplier(empLevel);
        const reqMultiplier = getLevelMultiplier(reqLevel);
        const levelRatio = Math.min(1, empMultiplier / reqMultiplier);

        totalScore += reqWeight * levelRatio;
      }
    });
  } else {
    const normalizedSkills = resolvedSkills.map((skill) => normalizeSkillName(skill));
    const customSkillNames =
      employee.skillNames?.map((skill: string) => normalizeSkillName(skill)) ?? [];
    const matchedSkills = normalizedSkills.filter((skill) =>
      customSkillNames.includes(skill)
    );
    matchedSkillsList.push(...matchedSkills);
    maxPossibleScore = normalizedSkills.length * 100;
    totalScore = matchedSkills.length * 100;
  }

  const matchScore =
    maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;

  return { matchScore, matchedSkillsList };
}
