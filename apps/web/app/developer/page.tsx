"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

type SkillTag = {
  name: string;
  level: number;
  category: "primary" | "cloud" | "framework";
};

type ModalState = "none" | "analyzing" | "reviewing";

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

export default function DeveloperPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState<ModalState>("none");
  const [feedback, setFeedback] = useState("");
  const [evidenceText, setEvidenceText] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Auto-redirect from analyzing to reviewing after 8 seconds
  useEffect(() => {
    if (modalState === "analyzing") {
      const timer = setTimeout(() => {
        setModalState("reviewing");
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [modalState]);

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
    // Aquí iría la lógica para aprobar y sincronizar
  };

  const handleDiscard = () => {
    setModalState("none");
    setFeedback("");
    setEvidenceText("");
    setUploadedFile(null);
  };

  const renderLevelIndicator = (level: number) => (
    <div className="level-indicator">
      {[1, 2, 3, 4, 5].map((dot) => (
        <div
          key={dot}
          className={`level-dot ${dot <= level ? "active" : ""}`}
        />
      ))}
    </div>
  );

  const renderSkillTag = (skill: SkillTag) => (
    <div key={skill.name} className={`skill-tag skill-tag-${skill.category}`}>
      <span>{skill.name}</span>
      {renderLevelIndicator(skill.level)}
    </div>
  );

  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 w-full bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 z-50">
        <div className="max-w-[1600px] mx-auto px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[var(--ntt-blue)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <span className="material-symbols-outlined text-2xl">hub</span>
              </div>
              <span className="font-bold text-xl tracking-tight">SSX-AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a className="nav-link active" href="#">
                My Profile
              </a>
              <a className="nav-link" href="#">
                Project Opportunities
              </a>
              <a className="nav-link" href="#">
                Growth Insights
              </a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button
              className="text-slate-400 hover:text-[var(--ntt-blue)] transition-all"
              onClick={() => document.documentElement.classList.toggle("dark")}
            >
              <span className="material-symbols-outlined">contrast</span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Ana Martínez
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  Senior Developer
                </p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm">
                <img
                  alt="User"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <div className="lg:w-[420px] shrink-0 flex flex-col gap-8 sticky top-28">
            {/* Profile Card */}
            <section className="glass-panel rounded-[40px] p-8 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="relative flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="relative group cursor-pointer">
                    <img
                      alt="Developer"
                      className="w-20 h-20 rounded-[24px] object-cover shadow-2xl ring-4 ring-white dark:ring-slate-900/50"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M"
                    />
                    <div className="absolute inset-0 bg-black/20 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="material-symbols-outlined text-white">
                        edit
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <input
                      className="bg-transparent border-none p-0 text-2xl font-black text-slate-900 dark:text-white tracking-tight focus:ring-0 w-full mb-1"
                      type="text"
                      defaultValue="Ana Martínez"
                    />
                    <input
                      className="bg-transparent border-none p-0 text-sm font-medium text-slate-500 focus:ring-0 w-full"
                      type="text"
                      defaultValue="Senior Full-Stack Architect"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">
                    About Me
                  </label>
                  <textarea
                    className="w-full h-24 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-slate-600 dark:text-slate-300 text-xs leading-relaxed focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] resize-none"
                    defaultValue="Passionate about building scalable cloud architectures and high-performance event-driven systems. Expert in navigating complex migrations."
                  />
                </div>
              </div>
            </section>

            {/* Skills Panel */}
            <section className="glass-panel rounded-[40px] p-6 shadow-sm flex flex-col max-h-[calc(100vh-450px)]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-500/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-700 dark:text-slate-300 text-lg">
                      terminal
                    </span>
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                      Technical Proficiency
                    </h2>
                    <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      54 Skills Tracked
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative mb-6">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                  search
                </span>
                <input
                  className="w-full bg-slate-50/50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] placeholder-slate-400 transition-all"
                  placeholder="Search technologies..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
                {/* Primary Stack */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between sticky top-0 bg-[var(--glass-bg)] backdrop-blur-md z-10 py-1">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                      Primary Stack
                    </h4>
                    <button className="text-[9px] font-bold text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                      Show All (12)
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {primarySkills.map(renderSkillTag)}
                    <button className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 hover:text-[var(--ntt-blue)] hover:border-[var(--ntt-blue)] transition-all flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">
                        add
                      </span>
                    </button>
                  </div>
                </div>

                {/* Cloud & DevOps */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between sticky top-0 bg-[var(--glass-bg)] backdrop-blur-md z-10 py-1">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-600">
                      Cloud & DevOps
                    </h4>
                    <button className="text-[9px] font-bold text-slate-400 hover:text-emerald-600 transition-colors">
                      Show All (18)
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cloudSkills.map(renderSkillTag)}
                    <button className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 hover:text-emerald-600 hover:border-emerald-600 transition-all flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">
                        add
                      </span>
                    </button>
                  </div>
                </div>

                {/* Frameworks */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between sticky top-0 bg-[var(--glass-bg)] backdrop-blur-md z-10 py-1">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-600">
                      Frameworks
                    </h4>
                    <button className="text-[9px] font-bold text-slate-400 hover:text-purple-600 transition-colors">
                      Show All (24)
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {frameworkSkills.map(renderSkillTag)}
                    <button className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 hover:text-purple-600 hover:border-purple-600 transition-all flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col gap-8 min-w-0">
            <section className="glass-panel rounded-[40px] p-10 flex flex-col min-h-[900px]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-[var(--ntt-blue)] text-2xl">
                      neurology
                    </span>
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                      Skill Evolution Hub
                    </h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      AI-Powered Performance Feedback Loop
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                    AI Sync Active
                  </span>
                </div>
              </div>

              {/* Evidence Upload Section */}
              <div className="relative mb-12">
                <div className="absolute inset-0 bg-blue-500/5 blur-2xl rounded-[32px]"></div>
                <div className="relative bg-white dark:bg-slate-900 border border-blue-100/50 dark:border-slate-800 rounded-[32px] p-4 shadow-xl">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-4">
                      <textarea
                        className="flex-1 bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-0 focus:border-transparent py-2 resize-none min-h-[100px]"
                        placeholder="Paste work evidence, PR links, or project results..."
                        value={evidenceText}
                        onChange={(e) => setEvidenceText(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800/50 gap-4">
                      <label className="flex items-center gap-2 group cursor-pointer border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all focus-within:border-transparent focus-within:ring-0 focus-within:outline-none flex-1">
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.docx,.doc,.js,.ts,.jsx,.tsx,.py,.java,.go"
                          onChange={handleFileUpload}
                        />
                        <span className="material-symbols-outlined text-slate-400 group-hover:text-[var(--ntt-blue)]">
                          upload_file
                        </span>
                        <div className="text-[10px] text-slate-500 font-medium">
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            {uploadedFile ? uploadedFile.name : "Upload Evidence"}
                          </span>
                          <p className="text-[9px] text-slate-400 italic">
                            {uploadedFile ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : "Supports PDF, DOCX or Source Code"}
                          </p>
                        </div>
                      </label>
                      <button
                        onClick={handleStartAnalysis}
                        disabled={!evidenceText.trim() && !uploadedFile}
                        className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg ${
                          evidenceText.trim() || uploadedFile
                            ? "bg-[var(--ntt-blue)] text-white hover:bg-blue-600 shadow-blue-500/20"
                            : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-none"
                        }`}
                      >
                        Analyze & Update
                        <span className="material-symbols-outlined text-lg">
                          auto_awesome
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="flex-1 custom-scrollbar overflow-y-auto pr-4 timeline-line relative">
                <div className="mb-8 ml-10">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                    Skill Growth Timeline
                  </h3>
                </div>
                <div className="space-y-10">
                  {/* Recent Entry */}
                  <div className="relative ml-10">
                    <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-[var(--ntt-blue)] flex items-center justify-center z-10 shadow-sm">
                      <span className="material-symbols-outlined text-sm text-[var(--ntt-blue)] font-bold">
                        trending_up
                      </span>
                    </div>
                    <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all group">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                            Recently Processed
                          </span>
                          <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                            Kafka Consumer Refactoring for 50k TPS
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Refactored legacy consumers to handle
                            high-throughput batching on Production.
                          </p>
                        </div>
                        <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-[10px] font-black text-[var(--ntt-blue)] border border-blue-100 dark:border-blue-800">
                          +120 XP
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-3 px-4 py-2 bg-[var(--ntt-blue)] text-white rounded-2xl text-[10px] font-bold shadow-md shadow-blue-500/20">
                          <span className="opacity-80">Apache Kafka</span>
                          <span className="font-black flex items-center gap-2">
                            L4{" "}
                            <span className="material-symbols-outlined text-sm">
                              trending_flat
                            </span>{" "}
                            L5
                          </span>
                          <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                            Level Up
                          </span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl text-[10px] font-bold border border-slate-200 dark:border-slate-700">
                          <span>Distributed Systems</span>
                          <span className="material-symbols-outlined text-sm text-emerald-500">
                            add_task
                          </span>
                          <span>Mastery +12%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Historical Entry 1 */}
                  <div className="relative ml-10">
                    <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-500 flex items-center justify-center z-10 shadow-sm">
                      <span className="material-symbols-outlined text-sm text-emerald-500 font-bold">
                        verified
                      </span>
                    </div>
                    <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                            Oct 24, 2023
                          </span>
                          <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                            Infrastructure-as-Code Migration
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Converted manual AWS setup to modular Terraform
                            scripts for multiple environments.
                          </p>
                        </div>
                        <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-[10px] font-black text-emerald-600 border border-emerald-100 dark:border-emerald-800">
                          +210 XP
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-emerald-500/20">
                          <span className="opacity-80">Terraform</span>
                          <span className="font-black flex items-center gap-2">
                            L2{" "}
                            <span className="material-symbols-outlined text-sm">
                              trending_flat
                            </span>{" "}
                            L3
                          </span>
                          <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                            Level Up
                          </span>
                        </div>
                        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-emerald-500/20">
                          <span className="opacity-80">AWS EKS</span>
                          <span className="font-black flex items-center gap-2">
                            L3{" "}
                            <span className="material-symbols-outlined text-sm">
                              trending_flat
                            </span>{" "}
                            L4
                          </span>
                          <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                            Level Up
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Historical Entry 2 */}
                  <div className="relative ml-10">
                    <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-purple-500 flex items-center justify-center z-10 shadow-sm">
                      <span className="material-symbols-outlined text-sm text-purple-500 font-bold">
                        insights
                      </span>
                    </div>
                    <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all opacity-80">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                            Oct 12, 2023
                          </span>
                          <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                            Next.js 14 App Router Optimization
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Documentation submission for performance tuning
                            React Server Components.
                          </p>
                        </div>
                        <div className="px-3 py-1 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-[10px] font-black text-purple-600 border border-purple-100 dark:border-purple-800">
                          +85 XP
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-3 px-4 py-2 bg-purple-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-purple-500/20">
                          <span className="opacity-80">React</span>
                          <span className="font-black flex items-center gap-2">
                            L3{" "}
                            <span className="material-symbols-outlined text-sm">
                              trending_flat
                            </span>{" "}
                            L4
                          </span>
                          <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                            Level Up
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed top-0 right-0 h-full w-4 bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>
      <div className="fixed top-0 left-0 h-full w-4 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>

      {/* Analyzing Modal */}
      {modalState === "analyzing" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden bg-[var(--modal-overlay)]">
          <div className="w-full max-w-2xl rounded-[32px] shadow-2xl flex flex-col relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
            {/* Header */}
            <div className="p-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--ntt-blue)] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <span className="material-symbols-outlined text-white text-2xl">
                    auto_awesome
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    AI Evidence Analysis
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                    Automated Proficiency Verification
                  </p>
                </div>
              </div>
              <button
                className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-400"
                disabled
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Main Content with AI Orb */}
            <div className="flex-1 p-16 flex flex-col items-center justify-center space-y-14 bg-white dark:bg-slate-900">
              {/* AI Orb Animation */}
              <div className="ai-orb-container mb-4">
                <div className="ai-orb-ring-outer"></div>
                <div className="ai-orb-ring-inner"></div>
                <div className="ai-orb-ring"></div>
                <div className="ai-orb"></div>
              </div>

              {/* Status Text */}
              <div className="text-center space-y-4 max-w-md">
                <p className="text-xl font-medium text-slate-800 dark:text-slate-200 tracking-tight leading-relaxed">
                  Processing evidence and extracting technical insights...
                </p>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-slate-400 dark:text-slate-500 font-normal">
                    Analyzing code complexity and architectural patterns
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-sm">
                <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                  <div className="absolute inset-y-0 left-0 bg-[var(--ntt-blue)] rounded-full animate-progress shadow-[0_0_12px_var(--ntt-blue)]"></div>
                </div>
                <div className="flex justify-between mt-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                    Neural Mapping
                  </span>
                  <span className="text-[10px] font-bold text-[var(--ntt-blue)] uppercase tracking-[0.2em]">
                    Analyzing...
                  </span>
                </div>
              </div>
            </div>


          </div>
        </div>
      )}

      {/* Review Modal */}
      {modalState === "reviewing" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden bg-[var(--modal-overlay)]">
          <div className="w-full max-w-4xl max-h-[95vh] rounded-[32px] shadow-2xl flex flex-col relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
            {/* Decorative Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--ntt-blue)] opacity-5 blur-[80px] pointer-events-none"></div>

            {/* Header */}
            <div className="p-8 pb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <span className="material-symbols-outlined text-white text-2xl">
                    auto_awesome
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    AI Evidence Analysis
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                    Automated Proficiency Verification & Insight Extraction
                  </p>
                </div>
              </div>
              <button
                onClick={handleDiscard}
                className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-400"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 pt-6 space-y-12">
              {/* Extracted Insights */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                    Extracted Insights
                  </span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Skill Evolution Card */}
                  <div className="content-card rounded-2xl p-6 hover:border-[var(--ntt-blue)]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                        Skill Evolution
                      </span>
                      <div className="w-7 h-7 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-base text-[var(--ntt-blue)]">
                          trending_up
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                        React
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-400">
                          L3
                        </span>
                        <span className="material-symbols-outlined text-slate-300">
                          east
                        </span>
                        <span className="font-black text-white bg-[var(--ntt-blue)] px-3 py-1 rounded-lg text-sm shadow-md shadow-blue-500/20">
                          L4
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* New Skill Detected Card */}
                  <div className="content-card rounded-2xl p-6 hover:border-[var(--success-green)]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                        New Skill Detected
                      </span>
                      <div className="w-7 h-7 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-base text-[var(--success-green)]">
                          add_circle
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                        Redis
                      </div>
                      <span className="font-black text-white bg-[var(--success-green)] px-3 py-1 rounded-lg text-sm shadow-md shadow-emerald-500/20">
                        L2 (Certified)
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Timeline Preview */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                    Timeline Preview
                  </span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
                </div>
                <div className="content-card rounded-[24px] p-8 border-dashed border-2">
                  <div className="flex justify-between items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/50 text-[10px] font-black text-[var(--ntt-blue)] rounded uppercase tracking-wider">
                          Draft Entry
                        </span>
                        <span className="text-[11px] font-bold text-slate-400">
                          May 24, 2024
                        </span>
                      </div>
                      <h4 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug mb-3">
                        Technical Evidence: Real-time Distributed Cache
                        Implementation
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Analysis of repository documentation confirms Ana
                        successfully implemented a robust Redis-based caching
                        layer. The implementation resulted in a 45% latency
                        reduction. Demonstrated advanced mastery in React Server
                        Components for seamless state synchronization across
                        distributed environments.
                      </p>
                    </div>
                    <div className="shrink-0">
                      <div className="px-5 py-2.5 bg-blue-50 dark:bg-blue-900/40 rounded-2xl text-xs font-black text-[var(--ntt-blue)] border border-blue-200 dark:border-blue-800 flex flex-col items-center">
                        <span className="text-[10px] uppercase tracking-tighter opacity-70 mb-0.5">
                          Potential Gain
                        </span>
                        <span className="text-base">+145 XP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Feedback Input */}
              <div className="relative pt-4">
                <div className="relative bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-1 shadow-md focus-within:border-transparent focus-within:ring-0 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 ml-1">
                    <span className="material-symbols-outlined text-xl text-slate-400">
                      chat_bubble
                    </span>
                  </div>
                  <input
                    className="w-full bg-transparent border-none text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-0 focus:border-transparent placeholder-slate-400 py-4"
                    placeholder="Need adjustments? Tell the AI to refine its analysis..."
                    type="text"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />
                  <button className="p-3 bg-[var(--ntt-blue)] hover:bg-blue-700 rounded-xl text-white mr-1 transition-all shadow-lg shadow-blue-500/10">
                    <span className="material-symbols-outlined text-xl">
                      send
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  AI Analysis v4.2 • High Confidence Score (98%)
                </p>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={handleDiscard}
                  className="flex-1 sm:flex-none px-8 py-4 text-sm font-extrabold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
                >
                  Discard
                </button>
                <button
                  onClick={handleApprove}
                  className="flex-1 sm:flex-none px-10 py-4 text-sm font-black text-white bg-[var(--ntt-blue)] hover:bg-blue-700 rounded-[18px] shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3"
                >
                  Approve & Sync Profile
                  <span className="material-symbols-outlined text-xl">sync</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
