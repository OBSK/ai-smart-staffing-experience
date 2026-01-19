"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import ScheduleInterviewModal from "../../components/ScheduleInterviewModal";

export default function CandidateDetailPage() {
  const params = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock candidate data - en producción vendría de una API
  const candidate = {
    id: params.id,
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    location: "New York, USA",
    experience: "14+",
    matchScore: 98,
    refId: "#AW-98",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    rationale:
      "Alexander represents a unique intersection of high-throughput architecture and strict financial compliance. Our analysis indicates a 99% alignment with your 'Banking Infrastructure Overhaul' project, specifically regarding the migration from legacy monoliths to event-driven microservices.",
    strengths: [
      "Advanced Kafka Event Streaming Architecture",
      "Regulatory Compliance (PCI-DSS, GDPR, SOC2)",
      "Hybrid Cloud Security Orchestration",
    ],
    optimizations: [
      "Exposure to proprietary front-end frameworks",
      "Direct team management of >50 FTEs",
    ],
    skills: {
      primary: ["Java EE", "Spring Boot", "Golang", "Apache Kafka", "Node.js", "Redis"],
      cloud: ["AWS EKS", "Terraform", "Kubernetes", "Docker", "Azure AD", "Jenkins CI/CD"],
      frameworks: ["React", "Hibernate", "GraphQL", "Next.js", "PostgreSQL", "JUnit 5"],
    },
    projects: [
      {
        title: "Global Payments Engine",
        role: "Infrastructure Lead",
        period: "2021 - Present",
        outcome:
          "Reduced system latency by 40% while doubling transaction throughput for a Top-5 global bank.",
        tags: ["KAFKA", "JAVA", "AWS", "DOCKER"],
        status: "active",
      },
      {
        title: "Zero-Trust Migration",
        role: "Principal Architect",
        period: "2018 - 2021",
        outcome:
          "Architected security framework for 4,000+ nodes, achieving zero breach incidents over 36 months.",
        tags: ["TERRAFORM", "GO", "KUBERNETES"],
        status: "completed",
      },
      {
        title: "FinTech API Gateway",
        role: "Senior Engineer",
        period: "2015 - 2018",
        tags: ["NODE.JS", "REDIS", "POSTGRESQL"],
        status: "completed",
      },
    ],
  };

  return (
    <div className="text-slate-900 dark:text-slate-100 min-h-screen pt-20 selection:bg-blue-100 overflow-x-hidden bg-gradient-radial">
      <main className="max-w-[1600px] mx-auto px-10 pb-32 pt-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-[55%] flex flex-col gap-8">
              <section className="glass-panel rounded-[40px] p-10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <div className="relative">
                      <img
                        alt="Candidate"
                        className="w-32 h-32 rounded-[32px] object-cover shadow-2xl ring-8 ring-white dark:ring-slate-900/50"
                        src={candidate.image}
                      />
                      <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-10 h-10 rounded-2xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-xl">
                        <span className="material-symbols-outlined text-white text-xl">
                          verified
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ntt-blue)] bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-md">
                          Candidate Ref: {candidate.refId}
                        </span>
                      </div>
                      <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                        {candidate.name}
                      </h1>
                      <p className="text-xl font-medium text-slate-500">
                        {candidate.role}
                      </p>
                      <div className="flex gap-4 mt-6">
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                          <span className="material-symbols-outlined text-lg">
                            location_on
                          </span>{" "}
                          {candidate.location}
                        </span>
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                          <span className="material-symbols-outlined text-lg">
                            history
                          </span>{" "}
                          {candidate.experience} Years Exp.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle
                          className="text-slate-100 dark:text-slate-800"
                          cx="64"
                          cy="64"
                          fill="transparent"
                          r="58"
                          stroke="currentColor"
                          strokeWidth="10"
                        ></circle>
                        <circle
                          className="text-[var(--ntt-blue)]"
                          cx="64"
                          cy="64"
                          fill="transparent"
                          r="58"
                          stroke="currentColor"
                          strokeDasharray="364.4"
                          strokeDashoffset="7.28"
                          strokeWidth="10"
                        ></circle>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-black text-[var(--ntt-blue)]">
                          {candidate.matchScore}
                          <span className="text-lg">%</span>
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-4">
                      AI Match Score
                    </span>
                  </div>
                </div>
              </section>

              <section className="glass-panel rounded-[40px] p-10 ai-rationale-gradient border-blue-100/50">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-[var(--ntt-blue)] text-2xl">
                      neurology
                    </span>
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                      AI Strategic Rationale
                    </h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Deep Profile Analysis for Banking Overhaul
                    </p>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                      {candidate.rationale}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white/50 dark:bg-slate-900/50 rounded-3xl border border-white dark:border-slate-800/50">
                      <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ntt-blue)] mb-4">
                        Core Strengths
                      </h4>
                      <ul className="space-y-3">
                        {candidate.strengths.map((strength, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm font-medium text-slate-600 dark:text-slate-400"
                          >
                            <span className="material-symbols-outlined text-emerald-500 text-lg">
                              check_circle
                            </span>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-6 bg-white/50 dark:bg-slate-900/50 rounded-3xl border border-white dark:border-slate-800/50">
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-600 mb-4">
                        Optimization Areas
                      </h4>
                      <ul className="space-y-3">
                        {candidate.optimizations.map((opt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm font-medium text-slate-600 dark:text-slate-400"
                          >
                            <span className="material-symbols-outlined text-amber-500 text-lg">
                              trending_up
                            </span>
                            {opt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="glass-panel rounded-[40px] p-10 shadow-sm border-slate-200/40">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 bg-slate-500/10 rounded-2xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-700 dark:text-slate-300 text-2xl">
                      terminal
                    </span>
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                      Technical Proficiency
                    </h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Validated Skill Ecosystem
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="flex flex-col gap-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)] border-b border-blue-100 dark:border-blue-900/50 pb-3">
                      Primary Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.primary.map((skill) => (
                        <span
                          key={skill}
                          className="skill-tag skill-tag-primary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 border-b border-emerald-100 dark:border-emerald-900/50 pb-3">
                      Cloud & DevOps
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.cloud.map((skill) => (
                        <span key={skill} className="skill-tag skill-tag-cloud">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-600 border-b border-purple-100 dark:border-purple-900/50 pb-3">
                      Frameworks
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.frameworks.map((skill) => (
                        <span
                          key={skill}
                          className="skill-tag skill-tag-framework"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:w-[45%] flex flex-col">
              <section className="glass-panel rounded-[40px] p-10 h-full flex flex-col overflow-hidden">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-emerald-600 text-2xl">
                        verified_user
                      </span>
                    </div>
                    <div>
                      <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                        Project Evidence
                      </h2>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        Quantified Professional Impact
                      </p>
                    </div>
                  </div>
                  <span className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">
                    {candidate.projects.length} Projects Total
                  </span>
                </div>
                <div className="custom-scrollbar overflow-y-auto pr-4 flex-1 space-y-12 relative timeline-line">
                  {candidate.projects.map((project, i) => (
                    <div key={i} className="relative pl-12">
                      <div
                        className={`absolute left-1.5 top-0 w-5 h-5 bg-white dark:bg-slate-900 border-4 ${
                          i === 0
                            ? "border-[var(--ntt-blue)]"
                            : "border-slate-300 dark:border-slate-700"
                        } rounded-full z-10 ${i === 0 ? "shadow-lg" : ""}`}
                      ></div>
                      <div
                        className={`flex flex-col gap-4 ${
                          i === candidate.projects.length - 1 ? "opacity-60" : ""
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                              {project.title}
                            </h3>
                            <p
                              className={`text-xs font-bold uppercase tracking-wider mt-1 ${
                                i === 0 || i === 1
                                  ? "text-[var(--ntt-blue)]"
                                  : "text-slate-400"
                              }`}
                            >
                              {project.role} • {project.period}
                            </p>
                          </div>
                        </div>
                        {project.outcome && (
                          <div
                            className={`p-5 ${
                              i === 0
                                ? "bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/30"
                                : "bg-slate-50/50 dark:bg-slate-800/20 border border-slate-200/30"
                            } rounded-2xl`}
                          >
                            <span
                              className={`text-[10px] font-black uppercase tracking-widest mb-2 block ${
                                i === 0
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-slate-400"
                              }`}
                            >
                              Quantified Outcome
                            </span>
                            <p className="text-base font-bold text-slate-800 dark:text-slate-200">
                              &quot;{project.outcome}&quot;
                            </p>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-500"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>

        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-6">
          <div className="glass-panel rounded-[32px] p-3 shadow-2xl border-white/50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 pl-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm">
                <img
                  alt="Small Avatar"
                  className="w-full h-full object-cover"
                  src={candidate.image}
                />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 dark:text-white">
                  {candidate.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">
                    Available Now
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-10 py-4 text-sm font-bold text-white bg-[var(--ntt-blue)] hover:bg-blue-600 rounded-3xl shadow-xl shadow-blue-500/30 transition-transform transform-gpu hover:-translate-y-0.5 flex items-center gap-3"
              >
                <span className="material-symbols-outlined text-xl">
                  calendar_today
                </span>
                Request Interview
              </button>
            </div> 
          </div>
        </div>

        <ScheduleInterviewModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          candidateName={candidate.name}
          candidateRole={candidate.role}
          candidateImage={candidate.image}
        />

        <style jsx>{`
          .bg-gradient-radial {
            background: radial-gradient(
              circle at top right,
              #f0f7ff 0%,
              #f8fafc 50%,
              #ffffff 100%
            );
          }
          .dark .bg-gradient-radial {
            background: radial-gradient(
              circle at top right,
              #0f172a 0%,
              #0b0f1a 100%
            );
          }
          .ai-rationale-gradient {
            background: linear-gradient(
              135deg,
              rgba(0, 96, 223, 0.08) 0%,
              rgba(0, 96, 223, 0.02) 100%
            );
          }
          .timeline-line::before {
            content: "";
            @apply absolute left-4 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            @apply bg-slate-200 dark:bg-slate-800 rounded-full;
          }
        `}</style>
      </div>
  );
}
