import type { Employee, Candidate } from "../types.ts";
import type { Skill } from "../components/RefineSkillsModal";
import { calculateMatchScore } from "./calculateMatchScore";
import { buildCandidateSkills } from "./buildCandidateSkills";

export function mapEmployeeToCandidate(
  employee: Employee,
  requiredSkills: Skill[],
  resolvedSkills: string[],
  isSkillMatched: (skillName: string) => boolean
): Candidate {
  const employeeName = employee.fullName ?? employee.name ?? "Unnamed";
  const employeeRole = employee.role ?? "Role pending";
  const location = [
    employee.location?.city,
    employee.location?.region,
    employee.country,
  ]
    .filter(Boolean)
    .join(", ");
  const experienceValue = employee.yearsExperience ?? 0;
  const experienceLabel = experienceValue ? `${experienceValue}+` : "N/A";

  // Extraer lenguajes de programación del array de skills
  const programmingLanguages = (employee.skills || [])
    .filter((skill) => String(skill.category).toLowerCase() === 'language')
    .map((skill) => skill.name)
    .slice(0, 3); // Limitar a 3 lenguajes principales
  const languages = programmingLanguages.length > 0
    ? programmingLanguages.join(", ")
    : "N/A";

  const { matchScore, matchedSkillsList } = calculateMatchScore(
    employee,
    requiredSkills,
    resolvedSkills
  );

  const badge = matchScore >= 90 ? "Premium" : "Rising Star";
  const availability = employee.assignment?.assigned ? "2 Weeks" : "Immediate";
  const strengths = matchedSkillsList.length
    ? matchedSkillsList.map((skill) => `Experience with ${skill}`)
    : ["Profile aligned with current filters."];

  const candidateSkills = buildCandidateSkills(employee, isSkillMatched);

  return {
    id: employee.employeeId ?? employee.id,
    name: employeeName,
    role: employeeRole,
    location: location || "Location n/a",
    experience: experienceLabel,
    languages,
    matchScore,
    badge,
    availability,
    image: employee.profileImage ?? employee.avatarUrl ?? "/vercel.svg",
    verified: false,
    rationale: matchedSkillsList.length
      ? `Matches requested skills: ${matchedSkillsList.join(", ")}.`
      : "Matches experience and level requirements.",
    strengths,
    projects: [],
    skills: candidateSkills,
  } as Candidate;
}
