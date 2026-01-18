"use client";

import { useState } from "react";
import Link from "next/link";

type Candidate = {
  id: string;
  name: string;
  role: string;
  image: string;
  status: "pending" | "unassigned" | "on-project";
  matchScore: number;
  dateAdded: string;
  skills: string[];
};

const initialCandidates: Candidate[] = [
  {
    id: "alexander-wright",
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    status: "on-project",
    matchScore: 98,
    dateAdded: "Jan 12, 2024",
    skills: ["AWS", "Terraform", "Kubernetes"],
  },
  {
    id: "elena-rodriguez",
    name: "Elena Rodriguez",
    role: "Lead Systems Architect",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAneh6vvaWliYMsjTcAJ29pJKiA70x5I5CEyHqhFgKZUO1Ryfr8YOhuYefdLuglcvEnnYwGTarphdO-nYk4SP5U9h2mMYYpa8kA74z8Y_63bskwftAxGTC42vHZqA1DeGwMQV_KyAIwazdXB4HKque4akg7tUsZ3uqqis1dwngR76bUmqf4qlecCXV6t2f14y-iLvmlDCRp7sQnZFp_OihlrscHsUYDGByjXyQIaOS4UJPBNmtB__4eJd2VQR5lD5zlzRGms0QpP_s",
    status: "pending",
    matchScore: 94,
    dateAdded: "Jan 10, 2024",
    skills: ["Azure", "DevOps", "Python"],
  },
  {
    id: "michael-kim",
    name: "Michael Kim",
    role: "Cybersecurity Lead",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw",
    status: "unassigned",
    matchScore: 91,
    dateAdded: "Jan 8, 2024",
    skills: ["Security", "Compliance", "SIEM"],
  },
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    role: "Data Engineer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJqhtloPhQWM35agwvyxuRdwXB4EoVhGp_MXPS5VzTNAowASdZu4dyy0EFsrUnQn_tk9Ln7Q0_Ya-L6C5iEockqHJa4YZ368wQgrOlpH-uI4Qwr8E0mkMvan7N1RkWRa6klnjGPipOCYMN4T4CRmmZv3v9JgmSE4i28oblNCNl-xcBZveGmwvfp2FgzszJKue-9dOOHMBo2Z330TD3dG5aZVXPVlPEckJOeDug_y4x56nWiDASB53trApJjtIdCrVvaWETg-H2-Sk",
    status: "unassigned",
    matchScore: 86,
    dateAdded: "Jan 5, 2024",
    skills: ["Spark", "Python", "SQL"],
  },
  {
    id: "james-wilson",
    name: "James Wilson",
    role: "DevOps Lead",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCog1Ey54uvU5U9FXbUIMjNRg2sb5NL2LKQismLTkrTy1ciRNwr5O07AOLL-rWHtPPWvVh1a3mvMp53SfGySMCJ5cz1lLeu3H54qAZADP1_uThT9K3f2-D36TBvQGXR57qfAHTSTy-R8SAp30YqMuPSBvTzsXQyEKpUQJg1wUCz53djspkYwUGoFslUBr_J5d4Gvg_z07LMoUCt1KT5QVotw-Pregt9RrkMgdPGujAGomFfQnCsNz2ueZUhhRkiHvYV1JaSiskhps",
    status: "on-project",
    matchScore: 97,
    dateAdded: "Dec 28, 2023",
    skills: ["CI/CD", "Docker", "GitOps"],
  },
  {
    id: "ana-martinez",
    name: "Ana Martinez",
    role: "Full Stack Developer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw",
    status: "pending",
    matchScore: 89,
    dateAdded: "Dec 20, 2023",
    skills: ["React", "Node.js", "TypeScript"],
  },
];

type FilterStatus = "all" | "pending" | "unassigned" | "on-project" | "top-match";

export default function TalentPoolPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newCandidate, setNewCandidate] = useState({
    email: "",
    name: "",
    role: "",
    image: "",
    status: "unassigned" as Candidate['status'],
    matchScore: 85,
    dateAdded: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    skillsStr: "",
  });

  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = newCandidate.skillsStr.split(",").map((s) => s.trim()).filter(Boolean);
    const id = `${newCandidate.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;

    const created: Candidate = {
      id,
      name: newCandidate.name || "New Candidate",
      role: newCandidate.role || "Unknown Role",
      image: newCandidate.image || "https://via.placeholder.com/150",
      status: newCandidate.status,
      matchScore: Number(newCandidate.matchScore),
      dateAdded: newCandidate.dateAdded,
      skills,
    };

    setCandidates((prev) => [created, ...prev]);
    setNewCandidate({ email: "", name: "", role: "", image: "", status: "unassigned", matchScore: 85, dateAdded: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), skillsStr: "" });
    setIsAddOpen(false);
  };

  const handleCopyShare = async () => {
    const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/ssx.ai/share/v1/9a2b8e4` : `/ssx.ai/share/v1/9a2b8e4`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Copied!");
    } catch (err) {
      alert("Failed to copy");
    }
  };

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    switch (activeFilter) {
      case "pending":
        return c.status === "pending";
      case "unassigned":
        return c.status === "unassigned";
      case "on-project":
        return c.status === "on-project";
      case "top-match":
        return c.matchScore >= 95;
      default:
        return true;
    }
  });

  const toggleSelectAll = () => {
    if (selectedCandidates.length === filteredCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredCandidates.map((c) => c.id));
    }
  };

  const toggleCandidate = (id: string) => {
    setSelectedCandidates((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const statusBadges = {
    pending: "badge-pending",
    unassigned: "badge-unassigned",
    "on-project": "badge-onproject",
  };

  const statusLabels = {
    pending: "Pending",
    unassigned: "Unassigned",
    "on-project": "On Project",
  };

  const statusDots = {
    pending: "bg-amber-500",
    unassigned: "bg-slate-400",
    "on-project": "bg-blue-500",
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8 lg:py-10 pb-48">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Management
            </span>
            <span className="text-slate-300">/</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ntt-blue)] bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-md">
              Smart Data Table
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Global Candidate Pool</h1>
          <p className="text-slate-500 text-sm mt-2 font-medium">
            AI-powered dense view for efficient talent management and matching.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Shared avatars */}
          <div className="flex -space-x-3 overflow-hidden mr-4">
            <img
              alt=""
              className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M"
            />
            <img
              alt=""
              className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAneh6vvaWliYMsjTcAJ29pJKiA70x5I5CEyHqhFgKZUO1Ryfr8YOhuYefdLuglcvEnnYwGTarphdO-nYk4SP5U9h2mMYYpa8kA74z8Y_63bskwftAxGTC42vHZqA1DeGwMQV_KyAIwazdXB4HKque4akg7tUsZ3uqqis1dwngR76bUmqf4qlecCXV6t2f14y-iLvmlDCRp7sQnZFp_OihlrscHsUYDGByjXyQIaOS4UJPBNmtB__4eJd2VQR5lD5zlzRGms0QpP_s"
            />
            <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900 bg-slate-100 dark:bg-slate-800 items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-400">
              +24
            </div>
          </div>

          <div className="relative">
            <a className="share-btn-glass px-5 py-2.5 text-sm font-bold rounded-full flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:scale-[1.02]" href="#share-popover">
              <span className="material-symbols-outlined text-lg">share</span>
              Share Search Link
            </a>

            <style>{`#share-popover{display:none;} #share-popover:target{display:block;}`}</style>

            <div id="share-popover" className="hidden absolute top-full right-0 mt-4 w-80 glass-panel rounded-2xl shadow-2xl border-white/20 p-5 z-[60]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Share with Client</h3>
                <a className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" href="#">
                  <span className="material-symbols-outlined text-lg">close</span>
                </a>
              </div>
              <p className="text-[11px] text-slate-500 mb-4 leading-relaxed font-medium">Generate a private workspace link for clients to view this AI-filtered pool without needing an account.</p>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800">
                <input className="bg-transparent border-none focus:ring-0 text-xs text-slate-500 font-mono flex-1 px-1" readOnly type="text" value="ssx.ai/share/v1/9a2b8e4" />
                <button onClick={handleCopyShare} className="bg-[var(--ntt-blue)] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:brightness-110 transition-all">Copy Link</button>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-[var(--ntt-blue)] text-sm">security</span>
                <span className="text-[10px] font-bold text-slate-400">Link expires in 7 days</span>
              </div>
            </div>
          </div>

          <button onClick={() => setIsAddOpen(true)} className="px-6 py-2.5 text-sm font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:shadow-lg hover:border-blue-200 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">add</span>
            Add Candidate
          </button>
        </div>
      </header>

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={`filter-chip ${activeFilter === "all" ? "active" : "inactive"}`}
          >
            All Candidates
            <span className="bg-blue-400/20 px-1.5 rounded-md text-[10px]">{candidates.length}</span>
          </button>
          <button
            onClick={() => setActiveFilter("pending")}
            className={`filter-chip ${activeFilter === "pending" ? "active" : "inactive"}`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Pending
          </button>
          <button
            onClick={() => setActiveFilter("unassigned")}
            className={`filter-chip ${activeFilter === "unassigned" ? "active" : "inactive"}`}
          >
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            Unassigned
          </button>
          <button
            onClick={() => setActiveFilter("on-project")}
            className={`filter-chip ${activeFilter === "on-project" ? "active" : "inactive"}`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            On Project
          </button>
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2" />
          <button
            onClick={() => setActiveFilter("top-match")}
            className={`filter-chip ${activeFilter === "top-match" ? "active" : "inactive"}`}
          >
            <span className="material-symbols-outlined text-sm">stars</span>
            Top Match
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <span className="material-symbols-outlined text-slate-400 text-lg">search</span>
            </span>
            <input
              type="text"
              placeholder="Search candidates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:ring-2 focus:ring-[var(--ntt-blue)] focus:border-transparent outline-none transition-all w-64"
            />
          </div>
          <button className="p-2 text-slate-400 hover:text-[var(--ntt-blue)] transition-colors bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
            <span className="material-symbols-outlined text-xl">view_column</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-[var(--ntt-blue)] transition-colors bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
            <span className="material-symbols-outlined text-xl">sort</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-900/40 border-b border-slate-200/50 dark:border-slate-700/50">
                <th className="w-12 pl-6 lg:pl-8 py-5">
                  <input
                    type="checkbox"
                    checked={selectedCandidates.length === filteredCandidates.length && filteredCandidates.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-[var(--ntt-blue)] focus:ring-[var(--ntt-blue)]"
                  />
                </th>
                <th className="px-4 py-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                  Candidate
                </th>
                <th className="px-4 py-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                  Status
                </th>
                <th className="px-4 py-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                  AI Match Score
                </th>

                <th className="px-4 py-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 hidden md:table-cell">
                  Date Added
                </th>
                <th className="pl-4 pr-6 lg:pr-8 py-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {filteredCandidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="group hover:bg-blue-50/20 dark:hover:bg-blue-900/5 transition-colors"
                >
                  <td className="pl-6 lg:pl-8 py-4">
                    <input
                      type="checkbox"
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={() => toggleCandidate(candidate.id)}
                      className="rounded border-slate-300 text-[var(--ntt-blue)] focus:ring-[var(--ntt-blue)]"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        alt={candidate.name}
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-white dark:ring-slate-800 shadow-sm"
                        src={candidate.image}
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100 text-sm group-hover:text-[var(--ntt-blue)] transition-colors">
                          {candidate.name}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium">
                          {candidate.role}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`status-badge ${statusBadges[candidate.status]}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusDots[candidate.status]}`} />
                      {statusLabels[candidate.status]}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            candidate.matchScore >= 95
                              ? "bg-emerald-500"
                              : candidate.matchScore >= 85
                              ? "bg-[var(--ntt-blue)]"
                              : "bg-amber-500"
                          }`}
                          style={{ width: `${candidate.matchScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {candidate.matchScore}%
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className="text-sm text-slate-500">{candidate.dateAdded}</span>
                  </td>
                  <td className="pl-4 pr-6 lg:pr-8 py-4 text-right">
                    <Link
                      href={`/developer?id=${candidate.id}`}
                      className="text-[var(--ntt-blue)] hover:underline text-xs font-bold"
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Candidate Modal (HTML exact) */}
      {isAddOpen && (
        <div className="modal-overlay">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden border border-white">
            <div className="px-8 pt-8 pb-6 flex items-center justify-between border-b border-slate-100">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Add New Candidate</h2>
                <p className="text-sm text-slate-500 mt-1">Populate the talent pool with AI insights.</p>
              </div>
              <button onClick={() => setIsAddOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-400">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address <span className="text-red-500">*</span></label>
                <input required value={newCandidate.email} onChange={(e) => setNewCandidate((p) => ({ ...p, email: e.target.value }))} className="form-input" placeholder="alexander.wright@company.com" type="email" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                  <input value={newCandidate.name} onChange={(e) => setNewCandidate((p) => ({ ...p, name: e.target.value }))} className="form-input" placeholder="Alexander Wright" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Primary Role</label>
                  <input value={newCandidate.role} onChange={(e) => setNewCandidate((p) => ({ ...p, role: e.target.value }))} className="form-input" placeholder="Cloud Architect" type="text" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">CV or Portfolio</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 hover:border-[var(--ntt-blue)] transition-all group cursor-pointer">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-[var(--ntt-blue)] transition-colors mb-3">
                    <span className="material-symbols-outlined text-3xl">upload_file</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700">Click to upload or drag and drop</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">PDF, DOCX up to 10MB</p>
                </div>
              </div>
              <div className="px-8 py-6 bg-slate-50 flex items-center justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-6 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Cancel</button>
                <button className="bg-[var(--ntt-blue)] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">auto_awesome</span>
                  Add &amp; Analyze with AI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Share Popover (HTML: #share-popover) */}
      <style>{`#share-popover{display:none;} #share-popover:target{display:block;}`}</style>
      <div id="share-popover" className="hidden absolute top-full right-[180px] mt-4 w-80 glass-panel rounded-2xl shadow-2xl border-white/20 p-5 z-[60]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Share with Client</h3>
          <a className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" href="#">
            <span className="material-symbols-outlined text-lg">close</span>
          </a>
        </div>
        <p className="text-[11px] text-slate-500 mb-4 leading-relaxed font-medium">Generate a private workspace link for clients to view this AI-filtered pool without needing an account.</p>
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800">
          <input className="bg-transparent border-none focus:ring-0 text-xs text-slate-500 font-mono flex-1 px-1" readOnly type="text" value="ssx.ai/share/v1/9a2b8e4" />
          <button onClick={handleCopyShare} className="bg-[var(--ntt-blue)] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:brightness-110 transition-all">Copy Link</button>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <span className="material-symbols-outlined text-[var(--ntt-blue)] text-sm">security</span>
          <span className="text-[10px] font-bold text-slate-400">Link expires in 7 days</span>
        </div>
      </div>

      {/* AI Search Bar (Footer: Query AI) */}
      <div className="fixed bottom-10 left-0 w-full z-40 px-10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel rounded-[24px] shadow-2xl border-white/40 p-1 group transition-all focus-within:ring-4 focus-within:ring-blue-500/10">
            <div className="flex items-center gap-4 px-5 py-3">
              <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-[var(--ntt-blue)]">
                <span className="material-symbols-outlined text-xl">auto_awesome</span>
              </div>
              <input className="flex-1 bg-transparent border-none focus:ring-0 text-base font-medium placeholder:text-slate-400 text-slate-700 dark:text-slate-200" placeholder="Ask AI: 'Show me developers with 90%+ match score'..." type="text" />
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-[var(--ntt-blue)] transition-colors">
                  <span className="material-symbols-outlined text-2xl">mic</span>
                </button>
                <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>
                <button className="bg-[var(--ntt-blue)] text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-all text-sm">
                  Query AI
                </button>
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-6">
            <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-xs text-[var(--ntt-blue)]">bolt</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Quick Filters</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-xs text-[var(--ntt-blue)]">auto_fix_high</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Auto-Label Pool</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-xs text-[var(--ntt-blue)]">history</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Search History</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
