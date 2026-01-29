"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { DeveloperNavbar } from "./_components/DeveloperNavbar";
import { ProfileCard } from "./_components/ProfileCard";
import { SkillsPanel } from "./_components/SkillsPanel";
import { ProjectExperiencePanel } from "./_components/ProjectExperiencePanel";
import { SkillEvolutionHub } from "./_components/SkillEvolutionHub";
import { AnalysisModal } from "./_components/Modals/AnalysisModal";
import { ReviewModal } from "./_components/Modals/ReviewModal";
import { SkillsModal } from "./_components/Modals/SkillsModal";
import { AddSkillModal } from "./_components/Modals/AddSkillModal";
import { AddProjectModal } from "./_components/Modals/AddProjectModal";
import {
  ModalState,
  ProjectExperience,
  SkillCategoryOption,
  SkillTag,
} from "./_types";

type EmployeeDoc = {
  id: string;
  fullName?: string;
  name?: string;
  role?: string;
  profileImage?: string;
  avatarUrl?: string;
  bio?: string;
  projectExperience?: {
    id?: string;
    title?: string;
    duration?: string;
    start?: Timestamp | Date | string;
    end?: Timestamp | Date | string;
    startDate?: Timestamp | Date | string;
    endDate?: Timestamp | Date | string;
    industry?: string;
    description?: string;
    logoUrl?: string;
    autoSynced?: boolean;
  }[];
  skills?: {
    primaryStack?: { name?: string; level?: number };
    databases?: { name?: string; level?: number };
    cloud?: { name?: string; level?: number };
    tools?: { name?: string; level?: number };
    frameworks?: { name?: string; level?: number };
    programmingLanguages?: string[];
    customSkills?: SkillTag[];
    timeLine?: {
      title?: string;
      summary?: string;
    };
  };
  updatedAt?: Timestamp | Date | string;
  lastActive?: Timestamp | Date | string;
};

const primarySkills: SkillTag[] = [
  { name: "Java EE", level: 5, category: "primary" },
  { name: "Spring Boot", level: 5, category: "primary" },
  { name: "Golang", level: 4, category: "primary" },
  { name: "Kafka", level: 4, category: "primary" },
  { name: "PostgreSQL", level: 4, category: "primary" },
  { name: "Redis", level: 3, category: "primary" },
];

const cloudSkills: SkillTag[] = [];

const frameworkSkills: SkillTag[] = [
  { name: "React", level: 4, category: "framework" },
  { name: "Next.js", level: 3, category: "framework" },
  { name: "Express", level: 3, category: "framework" },
  { name: "Vue.js", level: 2, category: "framework" },
];

const defaultSkillCategories: SkillCategoryOption[] = [];

type CategoryDoc = {
  name?: string;
  label?: string;
  title?: string;
  value?: string;
  slug?: string;
  order?: number;
};

export default function DeveloperPage() {
  const searchParams = useSearchParams();
  const employeeId = searchParams.get("id") ?? searchParams.get("employeeId");
  const [employee, setEmployee] = useState<EmployeeDoc | null>(null);
  const [isEmployeeLoading, setIsEmployeeLoading] = useState(
    Boolean(employeeId),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState<ModalState>("none");
  const [feedback, setFeedback] = useState("");
  const [evidenceText, setEvidenceText] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillTag | null>(null);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState(1);
  const [newSkillCategory, setNewSkillCategory] =
    useState<SkillTag["category"]>("primary");
  const [skillCategories, setSkillCategories] = useState<
    SkillCategoryOption[]
  >(defaultSkillCategories);

  useEffect(() => {
    if (!employeeId) {
      setEmployee(null);
      setIsEmployeeLoading(false);
      return;
    }

    setIsEmployeeLoading(true);
    const employeeRef = doc(db, "employees", employeeId);
    const unsubscribe = onSnapshot(employeeRef, (snapshot) => {
      if (!snapshot.exists()) {
        setEmployee(null);
        setIsEmployeeLoading(false);
        return;
      }

      setEmployee({ ...(snapshot.data() as EmployeeDoc) });
      setIsEmployeeLoading(false);

    });

    return () => unsubscribe();
  }, [employeeId]);

  useEffect(() => {
    const categoriesRef = collection(db, "category");
    const unsubscribe = onSnapshot(
      categoriesRef,
      (snapshot) => {
        if (snapshot.empty) {
          setSkillCategories(defaultSkillCategories);
          return;
        }

        const next = snapshot.docs
          .map((docSnap) => {
            const data = docSnap.data() as CategoryDoc;
            const value = String(data.value ?? data.slug ?? docSnap.id);
            const label = String(data.title);
            const order =
              typeof data.order === "number" ? data.order : Number.POSITIVE_INFINITY;
            return { value, label, order };
          })
          .sort((a, b) => {
            if (a.order !== b.order) return a.order - b.order;
            return a.label.localeCompare(b.label);
          })
          .map(({ value, label }) => ({ value, label }));

        setSkillCategories(next.length ? next : defaultSkillCategories);
      },
      (error) => {
        console.error("Failed to load skill categories:", error);
        setSkillCategories(defaultSkillCategories);
      },
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!skillCategories.length) return;
    setNewSkillCategory((current) =>
      skillCategories.some((category) => category.value === current)
        ? current
        : skillCategories[0].value,
    );
  }, [skillCategories]);

  const derivedSkills = useMemo(() => {
    if (!employee?.skills) {
      return {
        primary: primarySkills,
        cloud: cloudSkills,
        framework: frameworkSkills,
      };
    }

    const toSkillTag = (
      name: string | undefined,
      level: number | undefined,
      category: SkillTag["category"],
    ) =>
      name
        ? {
            name,
            level: Math.min(5, Math.max(1, level ?? 3)),
            category,
          }
        : null;

    const primary = [
      toSkillTag(
        employee.skills.primaryStack?.name,
        employee.skills.primaryStack?.level,
        "primary",
      ),
      toSkillTag(
        employee.skills.databases?.name,
        employee.skills.databases?.level,
        "primary",
      ),
      toSkillTag(
        employee.skills.tools?.name,
        employee.skills.tools?.level,
        "primary",
      ),
    ].filter(Boolean) as SkillTag[];

    const cloud = [
      toSkillTag(
        employee.skills.cloud?.name,
        employee.skills.cloud?.level,
        "cloud",
      ),
    ].filter(Boolean) as SkillTag[];

    const framework = [
      toSkillTag(
        employee.skills.frameworks?.name,
        employee.skills.frameworks?.level,
        "framework",
      ),
    ].filter(Boolean) as SkillTag[];

    return {
      primary: primary.length ? primary : primarySkills,
      cloud: cloud.length ? cloud : cloudSkills,
      framework: framework.length ? framework : frameworkSkills,
    };
  }, [employee]);
  const derivedSkillsWithCustom = useMemo(() => {
    if (!employee?.skills?.customSkills?.length) return derivedSkills;

    const clampLevel = (level?: number) =>
      Math.min(5, Math.max(1, level ?? 3));

    const normalizeCustom = (skills: SkillTag[]) =>
      skills.map((skill) => ({
        ...skill,
        level: clampLevel(skill.level),
      }));

    const custom = normalizeCustom(employee.skills.customSkills);

    const mergeSkills = (base: SkillTag[], category: SkillTag["category"]) => {
      const merged = [...base, ...custom.filter((s) => s.category === category)];
      const seen = new Set<string>();
      return merged.filter((skill) => {
        const key = `${skill.category}:${skill.name.toLowerCase()}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    };

    return {
      primary: mergeSkills(derivedSkills.primary, "primary"),
      cloud: mergeSkills(derivedSkills.cloud, "cloud"),
      framework: mergeSkills(derivedSkills.framework, "framework"),
    };
  }, [derivedSkills, employee]);

  const skillsCount = useMemo(() => {
    if (!employee?.skills) return 0;
    const combined = [
      ...derivedSkillsWithCustom.primary,
      ...derivedSkillsWithCustom.cloud,
      ...derivedSkillsWithCustom.framework,
    ];
    const seen = new Set<string>();
    combined.forEach((skill) =>
      seen.add(`${skill.category}:${skill.name.toLowerCase()}`),
    );
    return seen.size;
  }, [derivedSkillsWithCustom, employee]);

  const derivedProjects = useMemo(() => {
    const raw = employee?.projectExperience;
    if (!raw || raw.length === 0) return [];

    const toDate = (value?: Timestamp | Date | string) => {
      if (!value) return null;
      if (value instanceof Timestamp) return value.toDate();
      if (value instanceof Date) return value;
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    };

    const formatMonthYear = (date: Date) =>
      date.toLocaleDateString("en-US", { month: "short", year: "numeric" });

    const diffInMonths = (start: Date, end: Date) => {
      let months =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
      if (end.getDate() >= start.getDate()) {
        months += 1;
      }
      return Math.max(1, months);
    };

    const formatDuration = (project: {
      duration?: string;
      start?: Timestamp | Date | string;
      end?: Timestamp | Date | string;
      startDate?: Timestamp | Date | string;
      endDate?: Timestamp | Date | string;
    }) => {
      const start = toDate(project.start) ?? toDate(project.startDate);
      const end = toDate(project.end) ?? toDate(project.endDate);

      if (start && end) {
        const months = diffInMonths(start, end);
        return `${months} month${months === 1 ? "" : "s"}`;
      }
      if (start) {
        return `${formatMonthYear(start)} - Presente`;
      }
      return project.duration ?? "N/A";
    };

    const normalizeProject = (project: {
      id?: string;
      title?: string;
      duration?: string;
      start?: Timestamp | Date | string;
      end?: Timestamp | Date | string;
      startDate?: Timestamp | Date | string;
      endDate?: Timestamp | Date | string;
      industry?: string;
      description?: string;
      logoUrl?: string;
      autoSynced?: boolean;
    }): ProjectExperience => ({
      id: project.id ?? `project-${Math.random().toString(36).slice(2, 9)}`,
      title: project.title ?? "Project Experience",
      duration: formatDuration(project),
      industry: project.industry ?? "General",
      description: project.description ?? "No project description provided.",
      logoUrl: project.logoUrl?.trim() || "/vercel.svg",
      autoSynced: project.autoSynced,
    });

    return raw.map((project) => normalizeProject(project ?? {}));
  }, [employee]);

  const profileName = employee?.fullName ?? employee?.name;
  const profileRole = employee?.role;
  const profileAvatar = employee?.profileImage ?? employee?.avatarUrl;
  const profileAbout = employee?.bio ?? employee?.skills?.timeLine?.summary;
  const reviewDraft = {
    label: "Draft Entry",
    date: "May 24, 2024",
    title: "Technical Evidence: Real-time Distributed Cache Implementation",
    summary:
      "Analysis of repository documentation confirms Ana successfully implemented a robust Redis-based caching layer. The implementation resulted in a 45% latency reduction. Demonstrated advanced mastery in React Server Components for seamless state synchronization across distributed environments.",
    potentialGainXp: 145,
  };

  const handleStartAnalysis = () => {
    if (evidenceText.trim() || uploadedFile) {
      setModalState("analyzing");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleSendReviewFeedback = async (status?: string) => {
    const message = feedback.trim();
    if (!employeeId) return;

    try {
      await addDoc(collection(db, "reviewModal"), {
        employeeId,
        ...(message ? { feedback: message } : {}),
        status: status ?? "sent",
        draft: reviewDraft,
        createdAt: serverTimestamp(),
      });
      setFeedback("");
    } catch (error) {
      console.error("Failed to save review feedback:", error);
      alert("No se pudo guardar el feedback.");
    }
  };

  const handleApprove = async () => {
    await handleSendReviewFeedback("approved");
    setModalState("none");
    setEvidenceText("");
    setUploadedFile(null);
    // Logic to approve and sync
  };

  const handleDiscard = () => {
    setModalState("none");
    setFeedback("");
    setEvidenceText("");
    setUploadedFile(null);
  };

  const handleAnalysisComplete = () => {
    setModalState("reviewing");
  };

  const handleAddSkill = (category?: SkillTag["category"]) => {
    if (category) {
      setNewSkillCategory(category);
    }
    setModalState("addSkill");
  };

  const handleSelectSkill = (skill: SkillTag) => {
    setSelectedSkill(skill);
    setNewSkillLevel(skill.level);
    setNewSkillCategory(skill.category);
    setNewSkillName(skill.name);
    handleAddSkill();
  };

  const resetSkillForm = () => {
    setModalState("none");
    setSelectedSkill(null);
    setNewSkillName("");
    setNewSkillLevel(1);
  };

  const handleSaveSkill = async () => {
    const name = (selectedSkill?.name ?? newSkillName).trim();
    if (!name || !employeeId) return;

    const category = (selectedSkill?.category ?? newSkillCategory).trim();
    if (!category) return;
    const level = Math.min(5, Math.max(1, newSkillLevel));
    const nextSkill: SkillTag = { name, level, category };

    const existing = employee?.skills?.customSkills ?? [];
    const matchIndex = existing.findIndex(
      (skill) =>
        skill.name.toLowerCase() === name.toLowerCase() &&
        skill.category === category,
    );

    const updatedSkills =
      matchIndex >= 0
        ? existing.map((skill, index) =>
            index === matchIndex ? { ...skill, ...nextSkill } : skill,
          )
        : [...existing, nextSkill];

    try {
      await updateDoc(doc(db, "employees", employeeId), {
        "skills.customSkills": updatedSkills,
      });
      setModalState("skills");
      setSelectedSkill(null);
      setNewSkillName("");
      setNewSkillLevel(1);
    } catch (error) {
      console.error("Failed to add skill:", error);
      alert("No se pudo guardar el skill.");
    }
  };

  const SkeletonBlock = ({ className }: { className: string }) => (
    <div
      className={`animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/80 ${className}`}
    />
  );

  const SkeletonSidebar = () => (
    <div className="flex flex-col gap-8">
      <div className="rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/60 p-6">
        <div className="flex items-center gap-4 mb-6">
          <SkeletonBlock className="h-16 w-16 rounded-2xl" />
          <div className="flex-1 space-y-3">
            <SkeletonBlock className="h-4 w-3/4" />
            <SkeletonBlock className="h-3 w-1/2" />
          </div>
        </div>
        <SkeletonBlock className="h-3 w-full mb-2" />
        <SkeletonBlock className="h-3 w-5/6 mb-2" />
        <SkeletonBlock className="h-3 w-2/3" />
      </div>

      <div className="rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/60 p-6">
        <div className="flex items-center justify-between mb-6">
          <SkeletonBlock className="h-3 w-1/3" />
          <SkeletonBlock className="h-8 w-20" />
        </div>
        <div className="flex flex-wrap gap-2">
          <SkeletonBlock className="h-8 w-24" />
          <SkeletonBlock className="h-8 w-20" />
          <SkeletonBlock className="h-8 w-28" />
          <SkeletonBlock className="h-8 w-24" />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/60 p-6 space-y-4">
        <SkeletonBlock className="h-3 w-2/5" />
        <div className="space-y-3">
          <SkeletonBlock className="h-20 w-full rounded-3xl" />
          <SkeletonBlock className="h-20 w-full rounded-3xl" />
        </div>
      </div>
    </div>
  );

  const SkeletonMain = () => (
    <div className="rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/60 p-8 space-y-6">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-4 w-1/3" />
        <SkeletonBlock className="h-10 w-40" />
      </div>
      <SkeletonBlock className="h-64 w-full rounded-3xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SkeletonBlock className="h-24 w-full rounded-3xl" />
        <SkeletonBlock className="h-24 w-full rounded-3xl" />
      </div>
    </div>
  );

  return (
    <>
      {/* Navigation */}
      <DeveloperNavbar />

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <div className="lg:w-[420px] shrink-0 flex flex-col gap-8 sticky top-28">
            {isEmployeeLoading ? (
              <SkeletonSidebar />
            ) : employee ? (
              <ProfileCard
                key={employee.id}
                name={profileName}
                role={profileRole}
                avatarUrl={profileAvatar}
                about={profileAbout}
              />
            ) : null}

            {!isEmployeeLoading && employee?.skills ? (
              <SkillsPanel
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                primarySkills={derivedSkillsWithCustom.primary}
                cloudSkills={derivedSkillsWithCustom.cloud}
                frameworkSkills={derivedSkillsWithCustom.framework}
                skillsCount={skillsCount}
                onAddSkill={() => handleAddSkill()}
                onViewAll={() => setModalState("skills")}
              />
            ) : null}

            {!isEmployeeLoading ? (
              <ProjectExperiencePanel
                projectExperiences={derivedProjects}
                onAddProject={() => setModalState("addProject")}
              />
            ) : null}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col gap-8 min-w-0">
            {isEmployeeLoading ? (
              <SkeletonMain />
            ) : (
              <SkillEvolutionHub
                evidenceText={evidenceText}
                setEvidenceText={setEvidenceText}
                uploadedFile={uploadedFile}
                onFileUpload={handleFileUpload}
                onStartAnalysis={handleStartAnalysis}
                employeeId={employeeId}
              />
            )}
          </div>
        </div>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed top-0 right-0 h-full w-4 bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>
      <div className="fixed top-0 left-0 h-full w-4 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>

      {/* Modals */}
      <AnalysisModal
        isOpen={modalState === "analyzing"}
        onClose={() => setModalState("none")}
        onAnalysisComplete={handleAnalysisComplete}
      />

      <ReviewModal
        isOpen={modalState === "reviewing"}
        feedback={feedback}
        setFeedback={setFeedback}
        onSend={() => handleSendReviewFeedback()}
        onApprove={handleApprove}
        onDiscard={handleDiscard}
        draft={reviewDraft}
      />

      <SkillsModal
        isOpen={modalState === "skills"}
        onClose={() => setModalState("none")}
        onAddSkill={handleAddSkill}
        onSelectSkill={handleSelectSkill}
        primarySkills={derivedSkillsWithCustom.primary}
        cloudSkills={derivedSkillsWithCustom.cloud}
        frameworkSkills={derivedSkillsWithCustom.framework}
      />

      <AddSkillModal
        isOpen={modalState === "addSkill"}
        onClose={resetSkillForm}
        selectedSkill={selectedSkill}
        newSkillName={newSkillName}
        setNewSkillName={setNewSkillName}
        newSkillLevel={newSkillLevel}
        setNewSkillLevel={setNewSkillLevel}
        newSkillCategory={newSkillCategory}
        setNewSkillCategory={setNewSkillCategory}
        categories={skillCategories}
        onDelete={() => {
          // Delete logic
          setModalState("skills");
          setSelectedSkill(null);
        }}
        onSave={handleSaveSkill}
      />

      <AddProjectModal
        isOpen={modalState === "addProject"}
        onClose={() => setModalState("none")}
        onSave={() => setModalState("none")}
      />
    </>
  );
}
