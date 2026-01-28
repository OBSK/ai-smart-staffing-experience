"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  collection,
  getDocs,
  query,
  where,
  type Firestore,
} from "firebase/firestore";
import ScheduleInterviewModal from "../components/ScheduleInterviewModal";
import { db } from "../../../lib/firebase";
import RefineSkillsModal, { Skill } from "./components/RefineSkillsModal";
import SkillBadge from "./components/SkillBadge";

const defaultSkills: string[] = [];

type MatchingPageProps = {
  skills?: string[];
  level?: string;
  minYearsExperience?: number;
  contextTitle?: string;
};

type Employee = {
  id: string;
  employeeId?: string;
  fullName?: string;
  name?: string;
  role?: string;
  profileImage?: string;
  avatarUrl?: string;
  country?: string;
  location?: {
    region?: string;
    city?: string;
  };
  yearsExperience?: number;
  availability?: string;
  assignment?: {
    assigned?: boolean;
    client?: string | null;
  };
  skillNames?: string[];
  skills?: {
    programmingLanguages?: string[];
  };
};

type Candidate = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: string;
  languages: string;
  matchScore: number;
  badge: "Premium" | "Rising Star";
  availability: "Immediate" | "2 Weeks";
  image: string;
  verified: boolean;
  rationale: string;
  strengths: string[];
  projects: { title: string; role: string }[];
  skills: Skill[];
};

type QueryFilters = {
  skills: string[];
  level: string;
  minYearsExperience: number;
};

async function fetchEmployeesBySkillsAndExperience(
  firestore: Firestore,
  { skills, level, minYearsExperience }: QueryFilters,
) {
  const employeesRef = collection(firestore, "employees");
  const constraints = [
    where("level", "==", level),
    where("yearsExperience", ">=", minYearsExperience),
  ];

  if (skills.length > 0) {
    constraints.push(
      where("skillNames", "array-contains-any", skills),
    );
  }

  const employeesQuery = query(employeesRef, ...constraints);
  const querySnapshot = await getDocs(employeesQuery);
  const employees: Employee[] = [];

  querySnapshot.forEach((docSnap) => {
    const data = docSnap.data() as Omit<Employee, "id">;
    employees.push({ ...data, id: docSnap.id });
  });

  return employees;
}

export default function MatchingPage({
  skills = defaultSkills,
  level = "Senior",
  minYearsExperience = 5,
  contextTitle = "Matching Context",
}: MatchingPageProps) {
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefineModalOpen, setIsRefineModalOpen] = useState(false);
  const [activeCandidateId, setActiveCandidateId] = useState<string | null>(
    null,
  );
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const skillsFromQuery = searchParams.get("skills");
  const levelFromQuery = searchParams.get("level");
  const minYearsFromQuery = searchParams.get("minYearsExperience");
  const contextTitleFromQuery = searchParams.get("contextTitle");
  const resolvedSkills = useMemo(() => {
    if (!skillsFromQuery) return skills;
    return skillsFromQuery
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }, [skillsFromQuery, skills]);
  const resolvedLevel = useMemo(
    () => levelFromQuery ?? level,
    [levelFromQuery, level],
  );
  const resolvedMinYearsExperience = useMemo(() => {
    const parsedMinYears = Number(minYearsFromQuery);
    return Number.isFinite(parsedMinYears) ? parsedMinYears : minYearsExperience;
  }, [minYearsFromQuery, minYearsExperience]);
  const resolvedContextTitle = useMemo(
    () => contextTitleFromQuery ?? contextTitle,
    [contextTitleFromQuery, contextTitle],
  );

  // Skills requeridas por el proyecto (con matching AI)
  const [requiredSkills, setRequiredSkills] = useState<Skill[]>([]);

  // Load skills from localStorage if available
  useEffect(() => {
    const storedSkills = localStorage.getItem("discoveredSkills");
    if (storedSkills) {
      try {
        const parsedSkills = JSON.parse(storedSkills);
        setRequiredSkills(parsedSkills);
        // Clear after loading to avoid stale data
        localStorage.removeItem("discoveredSkills");
      } catch (error) {
        console.error("Failed to parse discovered skills:", error);
      }
    }
  }, []);

  useEffect(() => {
    const runSearch = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const employees = await fetchEmployeesBySkillsAndExperience(db, {
          skills: resolvedSkills,
          level: resolvedLevel,
          minYearsExperience: resolvedMinYearsExperience,
        });

        const normalizedSkills = resolvedSkills.map((skill) =>
          skill.toLowerCase(),
        );
        const mappedCandidates = employees.map((employee) => {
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
          const experienceLabel = experienceValue
            ? `${experienceValue}+`
            : "N/A";
          const languages = employee.skills?.programmingLanguages?.length
            ? employee.skills.programmingLanguages.join(", ")
            : "N/A";

          const customSkillNames =
            employee.skillNames?.map((skill) => skill.toLowerCase()) ?? [];
          const matchedSkills = normalizedSkills.filter((skill) =>
            customSkillNames.includes(skill),
          );
          const matchScore = Math.min(
            100,
            60 + experienceValue * 4 + matchedSkills.length * 6,
          );
          const badge = matchScore >= 90 ? "Premium" : "Rising Star";
          const availability = employee.assignment?.assigned
            ? "2 Weeks"
            : "Immediate";
          const strengths = matchedSkills.length
            ? matchedSkills.map((skill) => `Experience with ${skill}`)
            : ["Profile aligned with current filters."];

          // Generar skills del candidato para el badge
          const candidateSkills: Skill[] = (employee.skillNames ?? []).map((skillName) => ({
            name: skillName,
            level: 4, // Nivel default, podrías mejorarlo con datos reales
            category: "Tech Stack",
          }));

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
            image:
              employee.profileImage ??
              employee.avatarUrl ??
              "/vercel.svg",
            verified: false,
            rationale: matchedSkills.length
              ? `Matches requested skills: ${matchedSkills.join(", ")}.`
              : "Matches experience and level requirements.",
            strengths,
            projects: [],
            skills: candidateSkills,
          } as Candidate;
        });

        setCandidates(mappedCandidates);
      } catch (error) {
        console.error("Failed to load employees:", error);
        setCandidates([]);
        setErrorMessage(
          "No se pudieron cargar los empleados. Revisa los filtros o los índices de Firestore.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    runSearch();
  }, [resolvedSkills, resolvedLevel, resolvedMinYearsExperience]);

  // Todas las skills disponibles de todos los candidatos
  const allAvailableSkills = useMemo(() => {
    const skillsMap = new Map<string, Skill>();
    candidates.forEach((candidate) => {
      candidate.skills.forEach((skill) => {
        if (!skillsMap.has(skill.name)) {
          skillsMap.set(skill.name, skill);
        }
      });
    });
    return Array.from(skillsMap.values());
  }, []);

  const badgeClassMap = useMemo<Record<Candidate["badge"], string>>(
    () => ({
      Premium:
        "bg-blue-50 dark:bg-blue-900/30 text-[var(--ntt-blue)] border-blue-100 dark:border-blue-800/50",
      "Rising Star":
        "bg-amber-50 dark:bg-amber-900/30 text-amber-600 border-amber-100 dark:border-amber-800/50",
    }),
    []
  );

  const availabilityCardClassMap = useMemo<
    Record<Candidate["availability"], string>
  >(
    () => ({
      Immediate:
        "bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100/50 dark:border-emerald-800/30",
      "2 Weeks":
        "bg-amber-50/50 dark:bg-amber-900/10 border-amber-100/50 dark:border-amber-800/30",
    }),
    []
  );

  const availabilityLabelClassMap = useMemo<
    Record<Candidate["availability"], string>
  >(
    () => ({
      Immediate:
        "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30",
      "2 Weeks": "text-amber-600 bg-amber-50 dark:bg-amber-900/30",
    }),
    []
  );

  const activeCandidate =
    candidates.find((candidate) => candidate.id === activeCandidateId) ??
    candidates[0] ??
    null;

  const openModal = (candidateId: string) => {
    setActiveCandidateId(candidateId);
    setIsModalOpen(true);
  };

  // Verificar si una skill del candidato hace match con las skills requeridas
  const isSkillMatched = (skillName: string): boolean => {
    return requiredSkills.some(
      (reqSkill) => reqSkill.name.toLowerCase() === skillName.toLowerCase()
    );
  };

  // Manejar la aplicación de cambios del modal de refine
  const handleApplySkills = (updatedSkills: Skill[]) => {
    setRequiredSkills(updatedSkills);
    // Aquí podrías agregar lógica para re-analizar los matches con IA
    console.log("Updated skills:", updatedSkills);
  };

  return (
    <div className="bg-[#FDFDFF] dark:bg-[#080B14] text-slate-900 dark:text-slate-100 min-h-screen pt-16">
      <div className="sticky top-16 w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 border-b border-slate-200 dark:border-slate-800/50 z-40">
          <div className="max-w-[1600px] mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Context:
                </span>
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  {resolvedContextTitle}
                </span>
              </div>
              <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
              <div className="flex flex-wrap gap-2">
                {resolvedSkills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-1 bg-blue-50/80 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/30 rounded-lg flex items-center gap-2"
                  >
                    <span className="text-[10px] font-bold text-[var(--ntt-blue)] dark:text-blue-300 uppercase">
                      {skill}
                    </span>
                  </div>
                ))}
                <div className="px-3 py-1 bg-indigo-50/80 dark:bg-indigo-900/20 border border-indigo-100/50 dark:border-indigo-800/30 rounded-lg flex items-center gap-2">
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-300 uppercase">
                    Level: {resolvedLevel}
                  </span>
                </div>
                <div className="px-3 py-1 bg-emerald-50/80 dark:bg-emerald-900/20 border border-emerald-100/50 dark:border-emerald-800/30 rounded-lg flex items-center gap-2">
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-300 uppercase">
                    Min XP: {resolvedMinYearsExperience} yrs
                  </span>
                </div>
                <button
                  onClick={() => setIsRefineModalOpen(true)}
                  className="overflow-hidden px-3 py-1 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg flex items-center gap-1.5 hover:bg-white dark:hover:bg-slate-800 transition-colors group">
                  <span className="material-symbols-outlined inline-block origin-center text-[14px] text-slate-400 transition-transform transition-colors duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:rotate-90 group-hover:text-[var(--ntt-blue)]">
                    add
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase transition-colors duration-200 group-hover:text-[var(--ntt-blue)]">
                    Refine
                  </span>
                </button>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-800/30">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                LIVE AI ANALYSIS
              </div>
            </div>
          </div>
        </div>

        <main className="w-full flex flex-col relative pt-8">
          <div className="max-w-[1440px] mx-auto w-full px-8 mb-12 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
                Top-Tier AI Matches
              </h1>
              <p className="text-slate-500 font-medium mt-1">
                Based on high-throughput banking requirement matrix
              </p>
            </div>
            <button className="px-5 py-2 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-lg transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">
                ios_share
              </span>
              Export Results
            </button>
          </div>

          <div className="w-full pb-64">
            <div className="max-w-[1440px] mx-auto px-8 space-y-12">
              {isLoading ? (
                <div className="text-sm text-slate-400">
                  Loading matching employees...
                </div>
              ) : null}
              {errorMessage ? (
                <div className="text-sm text-rose-500">{errorMessage}</div>
              ) : null}
              {!isLoading && !errorMessage && candidates.length === 0 ? (
                <div className="text-sm text-slate-400">
                  No matching employees found.
                </div>
              ) : null}
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="glass-panel rounded-[40px] overflow-hidden border-white/40 shadow-xl hover:shadow-2xl transition-all duration-500"
                >
                  <div className="p-10">
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-10">
                      <div className="flex gap-8">
                        <div className="relative shrink-0">
                          <img
                            alt={candidate.name}
                            className="w-28 h-28 rounded-3xl object-cover shadow-2xl ring-4 ring-white dark:ring-slate-800"
                            src={candidate.image}
                          />
                          {candidate.verified ? (
                            <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-8 h-8 rounded-xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                              <span className="material-symbols-outlined text-white text-base font-bold">
                                verified
                              </span>
                            </div>
                          ) : (
                            <div className="absolute -bottom-1 -right-1 bg-amber-400 w-8 h-8 rounded-xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                              <span className="material-symbols-outlined text-white text-base font-bold">
                                bolt
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="pt-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                              {candidate.name}
                            </h3>
                            <span
                              className={`px-2 py-0.5 text-[9px] font-black rounded-md uppercase tracking-widest border ${badgeClassMap[candidate.badge]}`}
                            >
                              {candidate.badge}
                            </span>
                          </div>
                          <p className="text-lg font-bold text-[var(--ntt-blue)] mb-3">
                            {candidate.role}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {candidate.skills.map((skill) => (
                              <SkillBadge
                                key={skill.name}
                                name={skill.name}
                                level={skill.level}
                                isMatched={isSkillMatched(skill.name)}
                                variant="compact"
                              />
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                              <span className="material-symbols-outlined text-base text-slate-400">
                                location_on
                              </span>{" "}
                              {candidate.location}
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                              <span className="material-symbols-outlined text-base text-slate-400">
                                work_history
                              </span>{" "}
                              {candidate.experience} Years
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                              <span className="material-symbols-outlined text-base text-slate-400">
                                language
                              </span>{" "}
                              {candidate.languages}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="lg:text-right">
                        <div className="inline-flex flex-col items-center p-5 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800">
                          <div className="text-5xl font-black text-[var(--ntt-blue)] leading-none">
                            {candidate.matchScore}
                            <span className="text-2xl">%</span>
                          </div>
                          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">
                            AI Match Score
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                      <div className="lg:col-span-8 space-y-8">
                        <div className="ai-rationale-gradient border border-blue-100/30 dark:border-blue-900/10 rounded-[32px] p-8 relative overflow-hidden">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="p-1.5 bg-[var(--ntt-blue)] text-white rounded-lg">
                              <span className="material-symbols-outlined text-xl">
                                neurology
                              </span>
                            </div>
                            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                              AI Match Rationale
                            </h4>
                          </div>
                          <div className="space-y-6">
                            <p className="text-xl font-semibold text-slate-800 dark:text-slate-200 leading-snug italic">
                              &quot;{candidate.rationale}&quot;
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div>
                                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 bg-[var(--ntt-blue)] rounded-full"></span>{" "}
                                  Technical Edge
                                </h5>
                                <ul className="space-y-4">
                                  {candidate.strengths.map((strength, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-3 text-slate-600 dark:text-slate-400"
                                    >
                                      <span className="material-symbols-outlined text-emerald-500 text-xl">
                                        check_circle
                                      </span>
                                      <span className="text-sm font-medium">
                                        {strength}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-4 space-y-8">
                        <div>
                          <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-4">
                            Core Experience
                          </h4>
                          <div className="space-y-4">
                            {candidate.projects.map((project, i) => (
                              <div
                                key={i}
                                className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:border-blue-200 transition-all group"
                              >
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700">
                                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-[var(--ntt-blue)]">
                                      {i === 0
                                        ? "account_balance"
                                        : "security"}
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

                        <div
                          className={`p-6 border rounded-[28px] ${
                            availabilityCardClassMap[candidate.availability]
                          }`}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <h5 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-600 dark:text-slate-300">
                              Availability
                            </h5>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                availabilityLabelClassMap[
                                  candidate.availability
                                ]
                              }`}
                            >
                              {candidate.availability}
                            </span>
                          </div>
                          <div className="flex flex-col gap-2.5">
                            <button
                              onClick={() => openModal(candidate.id)}
                              className="w-full py-4 bg-[var(--ntt-blue)] text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-500/30 hover:scale-[1.02] transition-transform"
                            >
                              Schedule Interview
                            </button>
                            <Link href={`/search-match/candidate/${candidate.id}`}>
                              <button className="w-full py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-xs hover:bg-slate-50 transition-all">
                                Full Dossier
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <div className="fixed bottom-8 left-0 w-full z-50 px-8 pointer-events-none">
          <div className="max-w-3xl mx-auto pointer-events-auto">
            <div className="glass-panel rounded-[32px] shadow-2xl border-white/20 p-1.5 group transition-all focus-within:ring-4 focus-within:ring-blue-500/10">
              <div className="flex items-center gap-3 px-4 py-2">
                <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                  <span className="material-symbols-outlined text-2xl">
                    attach_file
                  </span>
                </button>
                <input
                  className="flex-1 bg-transparent border-none focus:ring-0 text-base font-medium placeholder:text-slate-400 text-slate-700 dark:text-slate-200 outline-none"
                  placeholder="Ask AI to refine these matches or add constraints..."
                  type="text"
                />
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                    <span className="material-symbols-outlined text-2xl">
                      mic
                    </span>
                  </button>
                  <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>
                  <button className="w-12 h-12 bg-[var(--ntt-blue)] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-105 transition-all">
                    <span className="material-symbols-outlined text-xl">
                      auto_awesome
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .ai-rationale-gradient {
            background: linear-gradient(
              135deg,
              rgba(0, 96, 223, 0.04) 0%,
              rgba(0, 96, 223, 0.01) 100%
            );
          }
        `}</style>
        {activeCandidate ? (
          <ScheduleInterviewModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            candidateId={activeCandidate.id}
            candidateName={activeCandidate.name}
            candidateRole={activeCandidate.role}
            candidateImage={activeCandidate.image}
          />
        ) : null}
        <RefineSkillsModal
          isOpen={isRefineModalOpen}
          onClose={() => setIsRefineModalOpen(false)}
          selectedSkills={requiredSkills}
          availableSkills={allAvailableSkills}
          onApply={handleApplySkills}
        />
        <div className="fixed top-0 right-0 h-full w-4 bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>
        <div className="fixed top-0 left-0 h-full w-4 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>
      </div>
  );
}
