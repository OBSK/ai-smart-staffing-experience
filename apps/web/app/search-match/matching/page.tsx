"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
import SearchHeader from "./components/SearchHeader";
import SearchInput from "./components/SearchInput";
import CandidateCard from "./components/CandidateCard";

const defaultSkills: string[] = [];

type MatchingPageProps = {
  skills?: string[];
  level?: string;
  minYearsExperience?: number;
  contextTitle?: string;
};

async function fetchEmployeesBySkillsAndExperience(
  firestore: Firestore,
  { skills, level, minYearsExperience }: QueryFilters,
) {
  const employeesRef = collection(firestore, "employees");

  // Separar skills normales de categorías (desde sessionStorage sabemos cuáles son agnostic)
  const storedSkills = sessionStorage.getItem("discoveredSkills");
  let normalSkills: string[] = [];
  let categorySkills: string[] = [];

  if (storedSkills) {
    try {
      const parsedSkills = JSON.parse(storedSkills);
      console.log(parsedSkills)
      normalSkills = parsedSkills
        .filter((s: any) => !s.agnostic)
        .map((s: any) => String(s.name).toLowerCase());
      categorySkills = parsedSkills
        .filter((s: any) => s.agnostic)
        .map((s: any) => String(s.category || s.name).toLowerCase());
    } catch (e) {
      // Si falla el parsing, usar las skills que vienen por parámetro
      normalSkills = skills.map((s) => s.toLowerCase());
    }
  } else {
    // No hay discoveredSkills guardadas: considerar todas las skills como normales
    normalSkills = skills.map((s) => s.toLowerCase());
  }

  // Normalize inputs
  normalSkills = normalSkills.map((s) => s.toLowerCase()).filter(Boolean);
  categorySkills = categorySkills.map((s) => s.toLowerCase()).filter(Boolean);

  console.log("Normal Skills:", normalSkills);
  console.log("Category Skills:", categorySkills);

  // 1) Hacer UNA consulta para obtener IDs y campos minimalistas
  // Nota: se asume que el dataset no es tan grande o que el usuario quiere esta estrategia
  const minimalSnapshot = await getDocs(query(employeesRef));

  const matchedIds: string[] = [];

  minimalSnapshot.forEach((docSnap) => {
    const data = docSnap.data() as any;
    const employeeNames: string[] = (data.skillNames || []).map((n: string) => String(n).toLowerCase());

    const employeeCategories: string[] = ((data.skills && data.skills.customSkills) || []).map((c: any) => String(c.category || c.name).toLowerCase());

    const hasNameMatch = normalSkills.length > 0 ? normalSkills.some((s) => employeeNames.includes(s)) : false;
    const hasCategoryMatch = categorySkills.length > 0 ? categorySkills.some((c) => employeeCategories.includes(c)) : false;

    if (hasNameMatch || hasCategoryMatch) {
      matchedIds.push(docSnap.id);
    }
  });

  if (matchedIds.length === 0) return [];

  // 2) Traer los documentos completos por chunks usando where(documentId(), 'in', idsChunk)
  const chunkSize = 10; // Firestore 'in' supports up to 10
  const finalEmployees: Employee[] = [];

  for (let i = 0; i < matchedIds.length; i += chunkSize) {
    const chunkIds = matchedIds.slice(i, i + chunkSize);
    const q = query(employeesRef, where(documentId(), "in", chunkIds));
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Omit<Employee, "id">;
      finalEmployees.push({ ...data, id: docSnap.id });
    });
  }

  return finalEmployees;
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
    null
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

  // Load skills from sessionStorage if available
  useEffect(() => {
    const storedSkills = sessionStorage.getItem("discoveredSkills");
    if (storedSkills) {
      try {
        const parsedSkills = JSON.parse(storedSkills);
        setRequiredSkills(parsedSkills);
        // Clear after loading to avoid stale data
        // localStorage.removeItem("discoveredSkills");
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
  const isSkillMatched = (skillName: string): boolean => {
    const name = skillName.toLowerCase();

    // Primero: comparar con las skills seleccionadas (desde el modal / sessionStorage)
    if (requiredSkills && requiredSkills.length > 0) {
      if (requiredSkills.some((reqSkill) => String(reqSkill.name).toLowerCase() === name)) return true;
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
