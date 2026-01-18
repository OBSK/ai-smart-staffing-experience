"use client";

import Link from "next/link";

type Project = {
  id: string;
  name: string;
  client: string;
  location: string;
  icon: string;
  iconColor: string;
  status: "matching" | "interviews" | "staffed";
  statusLabel: string;
  matchingPrecision: number;
  approvalStages: { current: number; total: number };
  topMatches: {
    id: string;
    name: string;
    role: string;
    matchScore: number;
    image: string;
    verified: boolean;
  }[];
};

const projects: Project[] = [
  {
    id: "banking-infrastructure",
    name: "Banking Infrastructure Overhaul",
    client: "Banco Corporativo",
    location: "Madrid, Spain",
    icon: "account_balance",
    iconColor: "text-indigo-600",
    status: "matching",
    statusLabel: "AI Matching Phase",
    matchingPrecision: 84,
    approvalStages: { current: 3, total: 5 },
    topMatches: [
      {
        id: "marc-volstok",
        name: "Marc Volstok",
        role: "Cloud Architect",
        matchScore: 98,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJqhtloPhQWM35agwvyxuRdwXB4EoVhGp_MXPS5VzTNAowASdZu4dyy0EFsrUnQn_tk9Ln7Q0_Ya-L6C5iEockqHJa4YZ368wQgrOlpH-uI4Qwr8E0mkMvan7N1RkWRa6klnjGPipOCYMN4T4CRmmZv3v9JgmSE4i28oblNCNl-xcBZveGmwvfp2FgzszJKue-9dOOHMBo2Z330TD3dG5aZVXPVlPEckJOeDug_y4x56nWiDASB53trApJjtIdCrVvaWETg-H2-Sk",
        verified: true,
      },
      {
        id: "elena-rossi",
        name: "Elena Rossi",
        role: "Security Eng",
        matchScore: 94,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCog1Ey54uvU5U9FXbUIMjNRg2sb5NL2LKQismLTkrTy1ciRNwr5O07AOLL-rWHtPPWvVh1a3mvMp53SfGySMCJ5cz1lLeu3H54qAZADP1_uThT9K3f2-D36TBvQGXR57qfAHTSTy-R8SAp30YqMuPSBvTzsXQyEKpUQJg1wUCz53djspkYwUGoFslUBr_J5d4Gvg_z07LMoUCt1KT5QVotw-Pregt9RrkMgdPGujAGomFfQnCsNz2ueZUhhRkiHvYV1JaSiskhps",
        verified: false,
      },
    ],
  },
  {
    id: "retail-cloud",
    name: "Retail Cloud Migration",
    client: "FashionForward Group",
    location: "London, UK",
    icon: "shopping_cart",
    iconColor: "text-emerald-600",
    status: "interviews",
    statusLabel: "Final Interviews",
    matchingPrecision: 100,
    approvalStages: { current: 5, total: 5 },
    topMatches: [
      {
        id: "james-wilson",
        name: "James Wilson",
        role: "DevOps Lead",
        matchScore: 97,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
        verified: true,
      },
    ],
  },
  {
    id: "healthcare-platform",
    name: "Healthcare Data Platform",
    client: "MedTech Solutions",
    location: "Berlin, Germany",
    icon: "health_and_safety",
    iconColor: "text-rose-600",
    status: "matching",
    statusLabel: "Processing Requirements",
    matchingPrecision: 42,
    approvalStages: { current: 1, total: 5 },
    topMatches: [],
  },
];

const stats = {
  activeProjects: projects.length,
  inMatching: projects.filter((p) => p.status === "matching").length,
  approvalQueue: 1,
};

function ProjectCard({ project }: { project: Project }) {
  const statusColors = {
    matching: "bg-blue-50 dark:bg-blue-900/30 text-[var(--ntt-blue)]",
    interviews: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600",
    staffed: "bg-purple-50 dark:bg-purple-900/30 text-purple-600",
  };

  const progressColor = project.status === "interviews" ? "bg-emerald-500" : "bg-[var(--ntt-blue)]";
  const stageColor = project.approvalStages.current === project.approvalStages.total 
    ? "bg-emerald-500" 
    : "bg-amber-500";

  return (
    <div
      className={`glass-panel rounded-[2.5rem] p-8 lg:p-10 shadow-sm relative overflow-hidden transition-all hover:shadow-xl hover:shadow-blue-500/5 group ${
        project.status === "matching" ? "border-l-4 border-l-[var(--ntt-blue)]" : ""
      }`}
    >
      <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Project Info */}
        <div className="flex-1">
          <div className="flex items-start gap-4 mb-6 lg:mb-8">
            <div className="w-14 h-14 lg:w-16 lg:h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm shrink-0">
              <span className={`material-symbols-outlined text-2xl lg:text-3xl ${project.iconColor}`}>
                {project.icon}
              </span>
            </div>
            <div className="min-w-0">
              <span className={`status-pill px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[project.status]}`}>
                {project.statusLabel}
              </span>
              <h3 className="text-xl lg:text-3xl font-extrabold mt-1 tracking-tight text-slate-900 dark:text-white truncate">
                {project.name}
              </h3>
              <p className="text-sm text-slate-500 font-medium">
                {project.client} • {project.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 mt-6 lg:mt-10">
            {/* Matching Status */}
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Matching Status</span>
                <span className={project.matchingPrecision === 100 ? "text-emerald-500" : "text-[var(--ntt-blue)]"}>
                  {project.matchingPrecision}% {project.matchingPrecision === 100 ? "Filled" : "Precision"}
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${progressColor} rounded-full transition-all duration-500`}
                  style={{ width: `${project.matchingPrecision}%` }}
                />
              </div>
            </div>

            {/* Approval Queue */}
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Approval Queue</span>
                <span className={project.approvalStages.current === project.approvalStages.total ? "text-emerald-500" : "text-amber-500"}>
                  {project.approvalStages.current} of {project.approvalStages.total} Stages
                </span>
              </div>
              <div className="flex gap-1.5">
                {Array.from({ length: project.approvalStages.total }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full ${
                      i < project.approvalStages.current ? stageColor : "bg-slate-100 dark:bg-slate-800"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Matches */}
        {project.topMatches.length > 0 && (
          <div className="lg:w-80 xl:w-96 flex flex-col border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 pt-6 lg:pt-0 lg:pl-8 xl:pl-12">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4 lg:mb-6">
              Top AI Matches
            </span>
            <div className="space-y-3 lg:space-y-4">
              {project.topMatches.map((match) => (
                <div
                  key={match.id}
                  className="flex items-center gap-3 lg:gap-4 bg-white/50 dark:bg-slate-900/30 p-3 rounded-2xl border border-white/50 dark:border-slate-800 transition-all hover:translate-x-1 cursor-pointer"
                >
                  <img
                    alt={match.name}
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl object-cover border-2 border-white dark:border-slate-700 shadow-sm"
                    src={match.image}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{match.name}</p>
                    <p className="text-[11px] text-slate-500">{match.role} • {match.matchScore}% Match</p>
                  </div>
                  <span className={`material-symbols-outlined text-xl ${match.verified ? "text-emerald-500" : "text-slate-300"}`}>
                    {match.verified ? "verified" : "pending"}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href={`/dashboard/talent-pool?project=${project.id}`}
              className="mt-4 lg:mt-6 text-xs font-bold text-[var(--ntt-blue)] flex items-center gap-2 hover:underline"
            >
              Review all candidates
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 lg:py-12">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8 mb-12 lg:mb-16">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light tracking-tight text-slate-900 dark:text-white">
            Project <span className="font-bold">Command</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Focusing on high-priority delivery metrics.
          </p>
        </div>

        {/* Stats Summary */}
        <div className="flex items-center gap-6 lg:gap-12 bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-2xl px-6 lg:px-8 py-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">
              Active Projects
            </span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              {String(stats.activeProjects).padStart(2, "0")}
            </span>
          </div>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-800" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">
              In Matching
            </span>
            <span className="text-xl font-bold text-[var(--ntt-blue)]">
              {String(stats.inMatching).padStart(2, "0")}
            </span>
          </div>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-800" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">
              Approval Queue
            </span>
            <span className="text-xl font-bold text-amber-500">
              {String(stats.approvalQueue).padStart(2, "0")}
            </span>
          </div>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link
          href="/dashboard/projects/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--ntt-blue)] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Project
        </Link>
        <Link
          href="/dashboard/talent-pool"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-bold hover:shadow-lg hover:border-slate-300 transition-all"
        >
          <span className="material-symbols-outlined text-lg">search</span>
          Search Talent
        </Link>
        <Link
          href="/dashboard/approvals"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-bold hover:shadow-lg hover:border-slate-300 transition-all"
        >
          <span className="material-symbols-outlined text-lg">approval</span>
          Pending Approvals
          <span className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 text-[10px] font-bold rounded-full">
            3
          </span>
        </Link>
      </div>

      {/* Projects Section */}
      <section className="space-y-6 lg:space-y-8">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 px-1">
          Active Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Footer Info */}
      <div className="mt-16 text-center">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">
          Powered by NTT DATA AI Core
        </p>
        <p className="text-xs text-slate-400">
          Real-time project analytics and AI-powered talent matching
        </p>
      </div>
    </div>
  );
}
