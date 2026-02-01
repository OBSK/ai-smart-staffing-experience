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
import type { Employee, Candidate, QueryFilters } from "./types";
import { mapEmployeeToCandidate } from "./utils/mapEmployeeToCandidate";
import { calculateMatchScore } from "./utils/calculateMatchScore";
import SearchHeader from "./components/SearchHeader";
import SearchInput from "./components/SearchInput";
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
      console.log("Required skills for scoring:", requiredSkills);
    } catch (e) {
      console.error("Failed to parse required skills:", e);
    }
  }

  // 1) Obtener TODOS los empleados con campos mínimos para calcular el score
  const minimalSnapshot = await getDocs(query(employeesRef));

  // 2) Calcular score para cada empleado sin traer datos completos
  const employeesWithScores: Array<{ id: string; score: number }> = [];

  minimalSnapshot.forEach((docSnap) => {
    const data = docSnap.data() as any;
    const employeeId = docSnap.id;

    // Crear un objeto Employee mínimo para calcular el score
    const minimalEmployee: Employee = {
      id: employeeId,
      skillNames: data.skillNames || [],
      skills: data.skills || { customSkills: [] },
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
    });
  });

  // 3) Filtrar solo los que tengan score > 35%
  const filteredIds = employeesWithScores
    .filter((emp) => emp.score > 35)
    .map((emp) => emp.id);

  console.log(
    `Filtered ${filteredIds.length} employees with score > 35% from ${employeesWithScores.length} total`
  );

  if (filteredIds.length === 0) {
    console.log("No employees with score > 35% found");
    return [];
  }

  // 4) Traer los documentos completos solo para los filtrados
  const chunkSize = 10; // Firestore 'in' supports up to 10
  const finalEmployees: Employee[] = [];

  for (let i = 0; i < filteredIds.length; i += chunkSize) {
    const chunkIds = filteredIds.slice(i, i + chunkSize);
    const q = query(employeesRef, where(documentId(), "in", chunkIds));
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Omit<Employee, "id">;
      finalEmployees.push({ ...data, id: docSnap.id });
    });
  }

  return finalEmployees;
}

export default function MatchingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefineModalOpen, setIsRefineModalOpen] = useState(false);
  const [activeCandidateId, setActiveCandidateId] = useState<string | null>(
    null
  );
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Default values (will be overridden by sessionStorage if available)
  const [resolvedSkills, setResolvedSkills] = useState<string[]>([]);
  const [resolvedLevel] = useState("Senior");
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

        // Ordenar candidatos de mayor a menor por matchScore
        const sortedCandidates = mappedCandidates.sort((a, b) => b.matchScore - a.matchScore);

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
  }, [candidates]);

  const activeCandidate =
    candidates.find((candidate) => candidate.id === activeCandidateId) ??
    candidates[0] ??
    null;

  const openModal = (candidateId: string) => {
    setActiveCandidateId(candidateId);
    setIsModalOpen(true);
  };

  // Verificar si una skill del candidato hace match con las skills requeridas o con los tags de búsqueda
  // Si el candidato tiene un alias (ej: "ReactJS"), esto debe contar como match de la skill principal (ej: "React")
  const isSkillMatched = (skillName: string): boolean => {
    const name = skillName.toLowerCase();

    // Primero: comparar con las skills seleccionadas (desde el modal / sessionStorage)
    if (requiredSkills && requiredSkills.length > 0) {
      for (const reqSkill of requiredSkills) {
        // Comparar con el nombre de la skill principal
        if (String(reqSkill.name).toLowerCase() === name) return true;

        // Si la skill del candidato es un alias de esta skill requerida, también es match
        if ((reqSkill as any).aliases && Array.isArray((reqSkill as any).aliases)) {
          if ((reqSkill as any).aliases.some((alias: string) => String(alias).toLowerCase() === name)) {
            return true;
          }
        }
      }
    }

    // Segundo: comparar con los tags que vienen por query (resolvedSkills)
    if (resolvedSkills && resolvedSkills.length > 0) {
      if (resolvedSkills.some((s) => String(s).toLowerCase() === name)) return true;
    }

    return false;
  };

  // Función helper para obtener el display name de una skill
  const getSkillDisplayName = (skillName: string): string => {
    if (!requiredSkills || requiredSkills.length === 0) return skillName;

    const matchedSkill = requiredSkills.find(
      (s) => String(s.name).toLowerCase() === String(skillName).toLowerCase()
    );

    // Si encontramos la skill y es agnostic, mostrar la categoría
    if (matchedSkill && (matchedSkill as any).agnostic) {
      return (matchedSkill as any).category || skillName;
    }

    return skillName;
  };

  // Función helper para obtener el nivel de una skill
  const getSkillLevel = (skillName: string): number => {
    if (!requiredSkills || requiredSkills.length === 0) return 1;

    const matchedSkill = requiredSkills.find(
      (s) => String(s.name).toLowerCase() === String(skillName).toLowerCase()
    );

    return matchedSkill?.level || 1;
  };

  // Manejar la aplicación de cambios del modal de refine
  const handleApplySkills = (updatedSkills: Skill[]) => {
    setRequiredSkills(updatedSkills);
    // Aquí podrías agregar lógica para re-analizar los matches con IA
    console.log("Updated skills:", updatedSkills);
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
        getSkillLevel={getSkillLevel}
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
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                isSkillMatched={isSkillMatched}
                onScheduleClick={openModal}
              />
            ))}
          </div>
        </div>
      </main>

      <SearchInput />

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
