"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { ModalState, SkillTag, ProjectExperience } from "./_types";

const primarySkills: SkillTag[] = [
  { name: "Java EE", level: 5, category: "primary" },
  { name: "Spring Boot", level: 5, category: "primary" },
  { name: "Golang", level: 4, category: "primary" },
  { name: "Kafka", level: 4, category: "primary" },
  { name: "PostgreSQL", level: 4, category: "primary" },
  { name: "Redis", level: 3, category: "primary" },
];

const cloudSkills: SkillTag[] = [
  { name: "AWS EKS", level: 4, category: "cloud" },
  { name: "Terraform", level: 3, category: "cloud" },
  { name: "Docker", level: 4, category: "cloud" },
  { name: "Kubernetes", level: 3, category: "cloud" },
  { name: "CI/CD", level: 4, category: "cloud" },
];

const frameworkSkills: SkillTag[] = [
  { name: "React", level: 4, category: "framework" },
  { name: "Next.js", level: 3, category: "framework" },
  { name: "Express", level: 3, category: "framework" },
  { name: "Vue.js", level: 2, category: "framework" },
];

const projectExperiences: ProjectExperience[] = [
  {
    id: "1",
    title: "Financial Nexus Cloud",
    duration: "14 Months",
    industry: "Fintech",
    description:
      "Lead architect for a multi-region Kafka deployment handling over 1M events per second. Reduced latency by 45%.",
    logoUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBK5tW2djJO00AtuitYDtmloh66U_QG1c4hlhOOSDeNd1BsX4PxePSnUSNPK1uT_0PT2rekIWes2-tcHsPWtO4yf3GmsMBU0oVo9Z1Pnc9-RGA5oaf2Cy2OPqRoc1MAS56_jCZWV0XBYna49j41pRTZaO0vYaTSmexlsoutBUoBCpC2NK20ckSkyPWXAo9aKStlbbDeC09xY7PyOQG055Dv6_IOmoMfGsrTVPOOVQ1atZ035lkyEjZ0g9D2Bc-LFG2Aa_9cafifmIU",
    autoSynced: true,
  },
  {
    id: "2",
    title: "Global Logistics Hub",
    duration: "8 Months",
    industry: "Supply Chain",
    description:
      "Engineered a React-based monitoring dashboard for real-time cargo tracking with advanced filtering and mapping.",
    logoUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAy4vQxq3zTflkMrBK2Z0KstTfSYs3AtEo-RWvWVgoloSwPcG3CuET6kwoAl_WsfPaBFAx3yYEvKcc2CzxLa8uycb0Yz5DvFHy5mzAN6oa7bhskAbR1Gyhz7KDcsvcVi2d3YcdtWeGaB7hwH33xMKG_GSxPou9b9Fby9YOCINrIYlcm-B6sflfhqO4GlpuEGG9cE4kXBoCICoE2QPBryKs8rBiQVTOMIfTeZxr5p1zlkP9PtOwTveD8S7QT0iac9I8inwbaoyUecQk",
    autoSynced: false,
  },
  {
    id: "3",
    title: "HealthTech AI API",
    duration: "6 Months",
    industry: "Healthcare",
    description:
      "Developed secure HIPAA-compliant microservices using Node.js and AWS Lambda. Integrated external AI models.",
    logoUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEArxrg_xmwq0--v_ubR8ek8p8nDxySaffnN5ivXzjK4gzk4RlHGhtp4qxKOOI0O_A_zO6BikcgSVzIVAfxwguDIwMQHm8PNHX0Pdibzz3ISdoSeYlkIC122Xvduy4KaJYG7ZaMad9Re5LVBs1cwTo5rMuQZLczKr62f-F76v7zCFtajGfqdjKsM3zm1o-lwnDe1BS_k7y-w6zeNiwHQqU1ttRU0nlYKemdX7XrGK7-SzqxZpxaC9VwZGdnvBvBx0ZTzlmIaaGF4c",
    autoSynced: false,
  },
];

export default function DeveloperPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState<ModalState>("none");
  const [feedback, setFeedback] = useState("");
  const [evidenceText, setEvidenceText] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillTag | null>(null);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState(1);
  const [newSkillCategory, setNewSkillCategory] = useState<
    "primary" | "cloud" | "framework"
  >("primary");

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

  const handleApprove = () => {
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

  const handleAddSkill = (category?: "primary" | "cloud" | "framework") => {
    if (category) {
      setNewSkillCategory(category);
    }
    setModalState("addSkill");
  };

  const handleSelectSkill = (skill: SkillTag) => {
    setSelectedSkill(skill);
    handleAddSkill();
  };

  const resetSkillForm = () => {
    setModalState("none");
    setSelectedSkill(null);
    setNewSkillName("");
    setNewSkillLevel(1);
  };

  return (
    <>
      {/* Navigation */}
      <DeveloperNavbar />

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <div className="lg:w-[420px] shrink-0 flex flex-col gap-8 sticky top-28">
            <ProfileCard />

            <SkillsPanel
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              primarySkills={primarySkills}
              cloudSkills={cloudSkills}
              frameworkSkills={frameworkSkills}
              onAddSkill={() => handleAddSkill()}
              onViewAll={() => setModalState("skills")}
            />

            <ProjectExperiencePanel
              projectExperiences={projectExperiences}
              onAddProject={() => setModalState("addProject")}
            />
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col gap-8 min-w-0">
            <SkillEvolutionHub
              evidenceText={evidenceText}
              setEvidenceText={setEvidenceText}
              uploadedFile={uploadedFile}
              onFileUpload={handleFileUpload}
              onStartAnalysis={handleStartAnalysis}
            />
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
        onApprove={handleApprove}
        onDiscard={handleDiscard}
      />

      <SkillsModal
        isOpen={modalState === "skills"}
        onClose={() => setModalState("none")}
        onAddSkill={handleAddSkill}
        onSelectSkill={handleSelectSkill}
        primarySkills={primarySkills}
        cloudSkills={cloudSkills}
        frameworkSkills={frameworkSkills}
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
        onDelete={() => {
          // Delete logic
          setModalState("skills");
          setSelectedSkill(null);
        }}
        onSave={() => {
          // Save logic
          setModalState("skills");
          setSelectedSkill(null);
          setNewSkillName("");
          setNewSkillLevel(1);
        }}
      />

      <AddProjectModal
        isOpen={modalState === "addProject"}
        onClose={() => setModalState("none")}
        onSave={() => setModalState("none")}
      />
    </>
  );
}
