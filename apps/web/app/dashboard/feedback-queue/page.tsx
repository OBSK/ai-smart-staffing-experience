"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CardSkeleton } from "../components/Skeletons";
import Pagination from "../components/Pagination";

type FeedbackItem = {
  id: string;
  developerName: string;
  developerRole: string;
  developerImage: string;
  projectName: string;
  clientName: string;
  projectEndDate: string;
  clientContact: string;
  status: "awaiting" | "in-progress" | "overdue";
  generatedLink?: string;
};

const feedbackQueue: FeedbackItem[] = [
  {
    id: "1",
    developerName: "Alexander Wright",
    developerRole: "Principal Cloud Architect",
    developerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    projectName: "Banking Core Upgrade",
    clientName: "Banco Corporativo",
    projectEndDate: "Oct 24, 2023",
    clientContact: "Sarah Jenkins",
    status: "awaiting",
  },
  {
    id: "2",
    developerName: "Elena Rodriguez",
    developerRole: "Lead Systems Architect",
    developerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAneh6vvaWliYMsjTcAJ29pJKiA70x5I5CEyHqhFgKZUO1Ryfr8YOhuYefdLuglcvEnnYwGTarphdO-nYk4SP5U9h2mMYYpa8kA74z8Y_63bskwftAxGTC42vHZqA1DeGwMQV_KyAIwazdXB4HKque4akg7tUsZ3uqqis1dwngR76bUmqf4qlecCXV6t2f14y-iLvmlDCRp7sQnZFp_OihlrscHsUYDGByjXyQIaOS4UJPBNmtB__4eJd2VQR5lD5zlzRGms0QpP_s",
    projectName: "TechFlow Infrastructure Migration",
    clientName: "TechFlow Global",
    projectEndDate: "Oct 22, 2023",
    clientContact: "Michael Chen",
    status: "awaiting",
  },
  {
    id: "3",
    developerName: "James Wilson",
    developerRole: "DevOps Lead",
    developerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCog1Ey54uvU5U9FXbUIMjNRg2sb5NL2LKQismLTkrTy1ciRNwr5O07AOLL-rWHtPPWvVh1a3mvMp53SfGySMCJ5cz1lLeu3H54qAZADP1_uThT9K3f2-D36TBvQGXR57qfAHTSTy-R8SAp30YqMuPSBvTzsXQyEKpUQJg1wUCz53djspkYwUGoFslUBr_J5d4Gvg_z07LMoUCt1KT5QVotw-Pregt9RrkMgdPGujAGomFfQnCsNz2ueZUhhRkiHvYV1JaSiskhps",
    projectName: "Retail Cloud Platform",
    clientName: "FashionForward",
    projectEndDate: "Oct 18, 2023",
    clientContact: "Lisa Park",
    status: "in-progress",
  },
  {
    id: "4",
    developerName: "Sarah Chen",
    developerRole: "Data Engineer",
    developerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJqhtloPhQWM35agwvyxuRdwXB4EoVhGp_MXPS5VzTNAowASdZu4dyy0EFsrUnQn_tk9Ln7Q0_Ya-L6C5iEockqHJa4YZ368wQgrOlpH-uI4Qwr8E0mkMvan7N1RkWRa6klnjGPipOCYMN4T4CRmmZv3v9JgmSE4i28oblNCNl-xcBZveGmwvfp2FgzszJKue-9dOOHMBo2Z330TD3dG5aZVXPVlPEckJOeDug_y4x56nWiDASB53trApJjtIdCrVvaWETg-H2-Sk",
    projectName: "Healthcare Data Platform",
    clientName: "MedTech Solutions",
    projectEndDate: "Oct 10, 2023",
    clientContact: "Dr. Amanda Lee",
    status: "overdue",
  },
];

export default function FeedbackQueuePage() {
  const [filter, setFilter] = useState<"all" | "awaiting" | "in-progress" | "overdue">("all");
  const [loading, setLoading] = useState(true);
  const [generatingLink, setGeneratingLink] = useState<string | null>(null);
  const [generatedLinks, setGeneratedLinks] = useState<Record<string, string>>({});
  const [showPopover, setShowPopover] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredItems = feedbackQueue.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, itemsPerPage]);

  const pendingCount = feedbackQueue.filter((i) => i.status === "awaiting").length;
  const overdueCount = feedbackQueue.filter((i) => i.status === "overdue").length;

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const selectAll = () => {
    if (selectedIds.size === filteredItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredItems.map(i => i.id)));
    }
  };

  const handleGenerateLink = (itemId: string, developerName: string) => {
    setGeneratingLink(itemId);
    setTimeout(() => {
      const slug = developerName.toLowerCase().replace(/\s+/g, "_");
      const link = `ssx.ai/eval/${Math.random().toString(36).substr(2, 5)}_${slug}_${Math.floor(Math.random() * 90000) + 10000}`;
      setGeneratedLinks((prev) => ({ ...prev, [itemId]: link }));
      setGeneratingLink(null);
      setShowPopover(itemId);
    }, 1500);
  };

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
  };

  const statusBadges = {
    awaiting: {
      label: "Awaiting Evaluation",
      className: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 border border-amber-100 dark:border-amber-800/30",
      dotClass: "bg-amber-500 animate-pulse",
    },
    "in-progress": {
      label: "Link Sent",
      className: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 border border-blue-100 dark:border-blue-800/30",
      dotClass: "bg-blue-500",
    },
    overdue: {
      label: "Overdue",
      className: "bg-red-50 dark:bg-red-900/20 text-red-600 border border-red-100 dark:border-red-800/30",
      dotClass: "bg-red-500",
    },
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-8 lg:py-10">
      <style>{`
        .glass-popover {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
          border: 1px solid rgba(255, 255, 255, 1);
          box-shadow: 0 25px 50px -12px rgba(0, 86, 210, 0.25);
        }
        .dark .glass-popover {
          background: rgba(15, 23, 42, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
      `}</style>

      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              NTT Manager Dashboard
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
            Pending Feedback Queue
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Manage and track end-of-assignment evaluations for deployed talent.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-600">hourglass_top</span>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                Queue Status
              </p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{pendingCount} Pending</p>
            </div>
          </div>
          <button
            onClick={() => setFilter(filter === "all" ? "awaiting" : "all")}
            className="glass-panel h-12 px-5 rounded-2xl text-slate-600 dark:text-slate-400 hover:text-blue-600 flex items-center gap-2 font-bold transition-all"
          >
            <span className="material-symbols-outlined text-xl">filter_list</span>
            <span className="text-sm">Filter</span>
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2">
          {[
            { key: "all", label: "All", count: feedbackQueue.length },
            { key: "awaiting", label: "Awaiting", count: pendingCount },
            { key: "overdue", label: "Overdue", count: overdueCount },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === tab.key
                  ? "bg-[var(--ntt-blue)] text-white shadow-lg shadow-blue-500/20"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-300"
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-1.5 py-0.5 rounded-md text-[10px] ${
                filter === tab.key
                  ? "bg-white/20"
                  : "bg-slate-100 dark:bg-slate-700"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {filteredItems.length > 0 && (
          <button
            onClick={selectAll}
            className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-2 transition-colors px-4"
          >
            <span className="material-symbols-outlined text-lg">
              {selectedIds.size === filteredItems.length ? "check_box" : "check_box_outline_blank"}
            </span>
            {selectedIds.size === filteredItems.length ? "Deselect All" : "Select All Visible"}
          </button>
        )}
      </div>

      {/* Feedback Cards */}
      <div className="grid gap-6">
        {loading ? (
          <>
            {Array.from({ length: itemsPerPage }).map((_, i) => (
              <div key={i} className="glass-panel rounded-[2.5rem] p-6 lg:p-8 animate-pulse">
                <div className="flex items-center gap-6">
                  <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-700" />
                  <div className="w-20 h-20 rounded-[2rem] bg-slate-200 dark:bg-slate-700" />
                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded" />
                  </div>
                  <div className="h-12 w-48 bg-slate-200 dark:bg-slate-700 rounded-2xl" />
                </div>
              </div>
            ))}
          </>
        ) : paginatedItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl text-slate-400">inbox</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No items found</h3>
            <p className="text-slate-500">There are no feedback items matching your filter.</p>
          </div>
        ) : (
          paginatedItems.map((item) => (
            <div
              key={item.id}
              className={`glass-panel rounded-[2.5rem] p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-0.5 relative ${showPopover === item.id ? "z-50" : "z-10"} ${selectedIds.has(item.id) ? "ring-2 ring-blue-500 bg-blue-50/10 dark:bg-blue-900/5" : ""}`}
            >
              {/* Selection Checkbox */}
              <button
                onClick={() => toggleSelect(item.id)}
                className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all ${selectedIds.has(item.id) ? "bg-blue-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-300 hover:text-blue-500"}`}
              >
                <span className="material-symbols-outlined text-xl">
                  {selectedIds.has(item.id) ? "check_circle" : "radio_button_unchecked"}
                </span>
              </button>

              {/* Developer Info */}
              <div className="flex items-center gap-6 flex-1">
                <div className="relative">
                  <img
                    alt={item.developerName}
                    className="w-16 lg:w-20 h-16 lg:h-20 rounded-[1.5rem] lg:rounded-[2rem] object-cover ring-1 ring-slate-200 dark:ring-slate-800"
                    src={item.developerImage}
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                    <span className="material-symbols-outlined text-[14px] text-white font-bold">check_circle</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {item.developerName}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${statusBadges[item.status].className}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusBadges[item.status].dotClass}`} />
                      {statusBadges[item.status].label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-800 dark:text-white">{item.projectName}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-slate-500">{item.clientName}</span>
                  </p>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex items-center gap-8 lg:gap-16 px-4 lg:px-10 border-l border-slate-200/60 dark:border-slate-800/60">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                    Project End Date
                  </p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{item.projectEndDate}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                    Client Contact
                  </p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{item.clientContact}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="shrink-0 flex items-center gap-4 relative">
                {generatingLink === item.id ? (
                  <button className="px-6 lg:px-8 py-3 lg:py-4 bg-blue-500/10 text-blue-600 border border-blue-200 dark:border-blue-900/50 rounded-2xl font-bold text-sm flex items-center gap-2 ring-4 ring-blue-500/5">
                    <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                    Generating...
                  </button>
                ) : (
                  <button
                    onClick={() => handleGenerateLink(item.id, item.developerName)}
                    className="px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-[var(--ntt-blue)] to-blue-700 text-white rounded-2xl font-bold text-sm flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-500/20"
                  >
                    <span className="material-symbols-outlined text-lg">link</span>
                    Generate Feedback Link
                  </button>
                )}
                <button className="w-12 lg:w-14 h-12 lg:h-14 glass-panel rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>

                {/* Popover */}
                {showPopover === item.id && generatedLinks[item.id] && (
                  <div className="absolute right-0 top-[110%] glass-popover p-8 rounded-[2.5rem] w-[380px] z-50 animate-in fade-in zoom-in duration-200">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em]">Feedback Link Ready</h4>
                      </div>
                      <button
                        onClick={() => setShowPopover(null)}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">close</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mb-4 font-medium">
                      Unique evaluation link for <span className="text-slate-900 dark:text-slate-200 font-bold">{item.developerName}</span>:
                    </p>
                    <div className="bg-slate-100 dark:bg-slate-800/80 rounded-2xl p-4 flex items-center gap-3 mb-6 border border-slate-200 dark:border-slate-700">
                      <span className="text-[11px] font-mono font-medium text-slate-600 dark:text-slate-400 truncate flex-1">
                        {generatedLinks[item.id]}
                      </span>
                      <button
                        onClick={() => handleCopyLink(generatedLinks[item.id]!)}
                        className="bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-600 text-[10px] font-bold uppercase hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">content_copy</span>
                        Copy
                      </button>
                    </div>
                    <div className="space-y-3">
                      <button className="w-full py-4 bg-[var(--ntt-blue)] text-white rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-lg shadow-blue-500/20">
                        <span className="material-symbols-outlined text-xl">send</span>
                        Email to Client
                      </button>
                      <button className="w-full py-3 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">
                        View Preview
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {!loading && filteredItems.length > 0 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={filteredItems.length}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-16 text-center">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">
          Powered by NTT DATA AI Core
        </p>
        <p className="text-xs text-slate-400">
          Automated feedback tracking and talent performance analytics
        </p>
      </div>

      {/* Fixed bottom action bar (HTML) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-8 z-40">
        <div
          className={`glass-morphism rounded-[3rem] px-12 py-6 shadow-2xl border border-white/60 flex items-center justify-between transition-all duration-500 ${selectedIds.size > 0 ? "border-blue-400 ring-4 ring-blue-500/10 scale-[1.02]" : ""}`}
          style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center gap-16">
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                {selectedIds.size > 0 ? "Selection Active" : "Queue Sync Status"}
              </p>
              <div className="flex items-center gap-2">
                {selectedIds.size > 0 ? (
                  <p className="text-sm font-black text-blue-600">{selectedIds.size} Selected</p>
                ) : (
                  <>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200"></div>
                      <div className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-800 bg-slate-100"></div>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Active Now</p>
                  </>
                )}
              </div>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Remaining</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{pendingCount} Evaluations</p>
            </div>
          </div>

          {selectedIds.size > 0 ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedIds(new Set())}
                className="px-6 py-3 text-slate-500 hover:text-red-500 font-bold text-sm transition-colors"
              >
                Cancel
              </button>
              <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all animate-in fade-in slide-in-from-right-4">
                <span className="material-symbols-outlined text-lg">send</span>
                Send Bulk Invitations ({selectedIds.size})
              </button>
            </div>
          ) : (
            <button className="px-8 py-3 bg-[var(--ntt-blue)] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all">
              <span className="material-symbols-outlined text-lg">auto_awesome</span>
              AI Queue Assist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
