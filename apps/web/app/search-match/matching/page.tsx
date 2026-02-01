"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  query,
  where,
  documentId,
  type Firestore,
} from "firebase/firestore";
import ScheduleInterviewModal from "../components/ScheduleInterviewModal";
import { db } from "../../../lib/firebase";
import RefineSkillsModal, { Skill } from "./components/RefineSkillsModal";
import WhyThisCandidateModal from "./components/WhyThisCandidateModal";
import type { Employee, Candidate, QueryFilters } from "./types";
import { mapEmployeeToCandidate } from "./utils/mapEmployeeToCandidate";
import { calculateMatchScore } from "./utils/calculateMatchScore";
import SearchHeader from "./components/SearchHeader";
import CandidateCard from "./components/CandidateCard";

async function fetchEmployeesBySkillsAndExperience(
  firestore: Firestore,
  { skills, level, minYearsExperience }: QueryFilters,
) {
  const employeesRef = collection(firestore, "employees");

  // Obtener skills requeridas para calcular el score
  const storedSkills = sessionStorage.getItem("discoveredSkills");
  let requiredSkills: Skill[] = [];

  if (storedSkills) {
    try {
      requiredSkills = JSON.parse(storedSkills);
    } catch (e) {
      console.error("Failed to parse required skills:", e);
    }
  }

  // 1) Obtener TODOS los empleados con campos mínimos para calcular el score
  const minimalSnapshot = await getDocs(query(employeesRef));

  // 2) Calcular score para cada empleado sin traer datos completos
  const employeesWithScores: Array<{ id: string; score: number; data: any }> = [];

  minimalSnapshot.forEach((docSnap) => {
    const data = docSnap.data() as any;
    const employeeId = docSnap.id;

    // Debug: mostrar solo el primer empleado con detalles de skills
    if (employeesWithScores.length === 0 && data.skills && data.skills.length > 0) {
      console.log(`📋 [Firebase Sample] First 3 skills from ${data.name || data.fullName}:`,
        data.skills.slice(0, 3).map((s: any) => ({
          name: s.name,
          category: s.category,
          level: s.level
        }))
      );
    }

    // Crear un objeto Employee mínimo para calcular el score
    const minimalEmployee: Employee = {
      id: employeeId,
      skillNames: data.skillNames || [],
      skills: data.skills || [],
      name: data.name || data.fullName || "",
      profileImage: data.profileImage || data.avatarUrl || "",
      location: data.location || {},
      role: data.role || "",
      yearsExperience: data.yearsExperience || 0,
      availability: data.availability || "",
      assignment: data.assignment || { assigned: false, client: null },
    };

    // Calcular score usando la función existente
    const { matchScore } = calculateMatchScore(
      minimalEmployee,
      requiredSkills,
      skills
    );

    employeesWithScores.push({
      id: employeeId,
      score: matchScore,
      data: data, // Guardar los datos para uso posterior
    });
  });

  // 3) Devolver TODOS los empleados con sus datos completos
  // (el filtrado por score > 35% se puede hacer en el componente si es necesario)
  const allEmployees: Employee[] = employeesWithScores.map(emp => ({
    ...emp.data,
    id: emp.id
  }));

  return allEmployees;
}

export default function MatchingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefineModalOpen, setIsRefineModalOpen] = useState(false);
  const [isWhyCandidateModalOpen, setIsWhyCandidateModalOpen] = useState(false);
  const [activeCandidateId, setActiveCandidateId] = useState<string | null>(
    null
  );
  const [whyCandidateData, setWhyCandidateData] = useState<Candidate | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [allCandidatesIncludingFiltered, setAllCandidatesIncludingFiltered] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [forceRefresh, setForceRefresh] = useState(false);

  // Default values (will be overridden by sessionStorage if available)
  const [resolvedSkills, setResolvedSkills] = useState<string[]>([]);
  const [resolvedLevel] = useState(3);
  const [resolvedMinYearsExperience] = useState(5);
  const [resolvedContextTitle] = useState("Matching Context");

  // Skills requeridas por el proyecto (con matching AI)
  const [requiredSkills, setRequiredSkills] = useState<Skill[]>([]);

  // Load skills from sessionStorage if available
  useEffect(() => {
    const storedSkills = sessionStorage.getItem("discoveredSkills");
    if (storedSkills) {
      try {
        const parsedSkills = JSON.parse(storedSkills);
        setRequiredSkills(parsedSkills);

        // Extract skill names for the search query
        const skillNames = parsedSkills.map((s: any) => {
          const isAgnostic = s.agnostic === true || s.agnostic === 'true';
          return isAgnostic ? s.category : s.name;
        });
        setResolvedSkills(skillNames);

        // Clear after loading to avoid stale data
        // sessionStorage.removeItem("discoveredSkills");
      } catch (error) {
        console.error("Failed to parse discovered skills:", error);
      }
    }
  }, []);

  useEffect(() => {
    const runSearch = async () => {
      // Verificar si ya tenemos candidatos cacheados (al volver de detalle)
      // Solo usar caché si NO estamos forzando un refresh
      if (candidates.length > 0 && !isLoading && !forceRefresh) {
        console.log("✅ Using cached candidates, skipping Firebase fetch");
        return;
      }

      // Resetear forceRefresh después de usarlo
      if (forceRefresh) {
        setForceRefresh(false);
      }

      setIsLoading(true);
      setErrorMessage(null);
      try {
        const employees = await fetchEmployeesBySkillsAndExperience(db, {
          skills: resolvedSkills,
          level: resolvedLevel,
          minYearsExperience: resolvedMinYearsExperience,
        });

        const mappedCandidates = employees.map((employee) =>
          mapEmployeeToCandidate(employee, requiredSkills, resolvedSkills, isSkillMatched)
        );

        // Filtrar candidatos con score > 35%
        const filteredCandidates = mappedCandidates.filter((candidate) => candidate.matchScore > 35);

        // Ordenar candidatos de mayor a menor por matchScore
        const sortedCandidates = filteredCandidates.sort((a, b) => b.matchScore - a.matchScore);

        // Guardar TODOS los candidatos (incluyendo los filtrados)
        setAllCandidatesIncludingFiltered(sortedCandidates);

        setCandidates(sortedCandidates);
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
  }, [resolvedSkills, resolvedLevel, resolvedMinYearsExperience, requiredSkills]);

  // Todas las skills disponibles de todos los candidatos (incluyendo los filtrados por 35%)
  const allAvailableSkills = useMemo(() => {
    const skillsMap = new Map<string, Skill>();
    allCandidatesIncludingFiltered.forEach((candidate) => {
      candidate.skills.forEach((skill) => {
        if (!skillsMap.has(skill.name)) {
          skillsMap.set(skill.name, skill);
        }
      });
    });
    const result = Array.from(skillsMap.values());
    console.log("🎯 [page.tsx] All available skills from candidates:", result);
    return result;
  }, [allCandidatesIncludingFiltered]);

  const activeCandidate =
    candidates.find((candidate) => candidate.id === activeCandidateId) ??
    candidates[0] ??
    null;

  const openModal = (candidateId: string) => {
    setActiveCandidateId(candidateId);
    setIsModalOpen(true);
  };

  const handleWhyThisCandidate = (candidate: Candidate) => {
    setWhyCandidateData(candidate);
    setIsWhyCandidateModalOpen(true);
  };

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

  // Verificar si una skill del candidato hace match con las skills requeridas o con los tags de búsqueda
  // Si el candidato tiene un alias (ej: "ReactJS"), esto debe contar como match de la skill principal (ej: "React")
  const isSkillMatched = (skillName: string): boolean => {
    const normalizedName = normalizeSkillName(skillName);

    // Primero: comparar con las skills seleccionadas (desde el modal / sessionStorage)
    if (requiredSkills && requiredSkills.length > 0) {
      for (const reqSkill of requiredSkills) {
        // Comparar con el nombre de la skill principal
        if (normalizeSkillName(reqSkill.name) === normalizedName) return true;

        // Si la skill del candidato es un alias de esta skill requerida, también es match
        if ((reqSkill as any).aliases && Array.isArray((reqSkill as any).aliases)) {
          if ((reqSkill as any).aliases.some((alias: string) => normalizeSkillName(alias) === normalizedName)) {
            return true;
          }
        }
      }
    }

    // Segundo: comparar con los tags que vienen por query (resolvedSkills)
    if (resolvedSkills && resolvedSkills.length > 0) {
      if (resolvedSkills.some((s) => normalizeSkillName(s) === normalizedName)) return true;
    }

    return false;
  };

  // Función helper para obtener el display name de una skill
  const getSkillDisplayName = (skillName: string): string => {
    if (!requiredSkills || requiredSkills.length === 0) return skillName;

    const matchedSkill = requiredSkills.find(
      (s) => normalizeSkillName(s.name) === normalizeSkillName(skillName)
    );

    // Si encontramos la skill y es agnostic, mostrar la categoría
    if (matchedSkill && (matchedSkill as any).agnostic) {
      return (matchedSkill as any).category || skillName;
    }

    return skillName;
  };

  // Manejar la aplicación de cambios del modal de refine
  const handleApplySkills = (updatedSkills: Skill[]) => {
    // Actualizar las skills requeridas
    setRequiredSkills(updatedSkills);

    // Guardar en sessionStorage para persistencia
    sessionStorage.setItem("discoveredSkills", JSON.stringify(updatedSkills));

    // Extraer nombres de skills para la búsqueda
    const skillNames = updatedSkills.map((s) => {
      const isAgnostic = (s as any).agnostic === true || (s as any).agnostic === 'true';
      return isAgnostic ? s.category : s.name;
    });
    setResolvedSkills(skillNames);

    // Forzar refresh para que se ejecute la búsqueda nuevamente
    setForceRefresh(true);

    console.log("✅ Skills updated and search will re-run with:", skillNames);
  };

  return (
    <div className="bg-[#FDFDFF] dark:bg-[#080B14] text-slate-900 dark:text-slate-100 min-h-screen pt-16">
      <SearchHeader
        contextTitle={resolvedContextTitle}
        skills={resolvedSkills}
        level={resolvedLevel}
        minYearsExperience={resolvedMinYearsExperience}
        onRefineClick={() => setIsRefineModalOpen(true)}
        getSkillDisplayName={getSkillDisplayName}
      />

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
              <>
                {/* Skeleton Loader */}
                {[1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className="glass-panel rounded-[40px] overflow-hidden border-white/40 shadow-xl animate-pulse"
                  >
                    <div className="p-10">
                      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-10">
                        <div className="flex gap-8 flex-1">
                          {/* Avatar skeleton */}
                          <div className="w-28 h-28 rounded-3xl bg-slate-200 dark:bg-slate-800 shrink-0" />

                          <div className="pt-1 flex-1">
                            {/* Name skeleton */}
                            <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded-lg mb-3" />
                            {/* Role skeleton */}
                            <div className="h-5 w-32 bg-slate-200 dark:bg-slate-800 rounded-lg mb-4" />
                            {/* Skills skeleton */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {[1, 2, 3, 4, 5].map((i) => (
                                <div
                                  key={i}
                                  className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded-lg"
                                />
                              ))}
                            </div>
                            {/* Meta info skeleton */}
                            <div className="flex gap-6">
                              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
                              <div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded" />
                              <div className="h-4 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
                            </div>
                          </div>
                        </div>

                        {/* Match score skeleton */}
                        <div className="inline-flex flex-col items-center p-5 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800">
                          <div className="w-20 h-16 bg-slate-200 dark:bg-slate-800 rounded-lg mb-2" />
                          <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Left column skeleton */}
                        <div className="lg:col-span-8 space-y-6">
                          <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                          <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                        </div>

                        {/* Right column skeleton */}
                        <div className="lg:col-span-4 space-y-6">
                          <div className="h-40 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                          <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : null}
            {errorMessage ? (
              <div className="glass-panel rounded-3xl p-8 border-rose-200 dark:border-rose-900/30">
                <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
                  <span className="material-symbols-outlined text-2xl">error</span>
                  <p className="font-medium">{errorMessage}</p>
                </div>
              </div>
            ) : null}
            {!isLoading && !errorMessage && candidates.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center">
                <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-4 block">
                  search_off
                </span>
                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">
                  No Matches Found
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Try adjusting your search criteria or refining your skills requirements.
                </p>
              </div>
            ) : null}
            {!isLoading && candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                isSkillMatched={isSkillMatched}
                onScheduleClick={openModal}
                onWhyThisCandidate={handleWhyThisCandidate}
              />
            ))}
          </div>
        </div>
      </main>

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
      <WhyThisCandidateModal
        isOpen={isWhyCandidateModalOpen}
        onClose={() => setIsWhyCandidateModalOpen(false)}
        candidate={whyCandidateData}
      />
      <div className="fixed top-0 right-0 h-full w-4 bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>
      <div className="fixed top-0 left-0 h-full w-4 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>
    </div>
  );
}
