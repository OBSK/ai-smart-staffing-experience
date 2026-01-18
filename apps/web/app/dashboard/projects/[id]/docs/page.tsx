"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

type ExtractedInsight = {
  category: "skill" | "role" | "domain";
  label: string;
};

export default function ProjectDocsPage() {
  const params = useParams();
  const projectId = params.id as string;

  const [strategicContext, setStrategicContext] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([
    "Cloud_Migration_RFP_v2.pdf",
  ]);
  const [extractedInsights] = useState<ExtractedInsight[]>([
    { category: "skill", label: "Cloud Architecture" },
    { category: "skill", label: "Terraform" },
    { category: "skill", label: "AWS" },
    { category: "role", label: "Principal DevOps" },
    { category: "role", label: "SRE Lead" },
    { category: "domain", label: "Financial Services" },
    { category: "domain", label: "Cybersecurity" },
  ]);

  const categoryStyles = {
    skill: "bg-blue-50/50 text-blue-600 border-blue-200/50 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/30",
    role: "bg-purple-50/50 text-purple-600 border-purple-200/50 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800/30",
    domain: "bg-emerald-50/50 text-emerald-600 border-emerald-200/50 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30",
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    // Handle file drop - in real app would upload files
    const files = Array.from(e.dataTransfer.files);
    setUploadedFiles((prev) => [...prev, ...files.map((f) => f.name)]);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-8 lg:pt-10 pb-32">
      {/* Header */}
      <header className="mb-8 lg:mb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Project Setup</span>
          <span className="text-slate-300">/</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ntt-blue)]">Documentation Hub</span>
        </div>
        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          AI Documentation & Context
        </h1>
        <p className="text-slate-500 text-sm mt-2 font-medium max-w-2xl">
          Upload project briefs and add strategic requirements to train the AI on your specific staffing needs.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[32px] h-[300px] lg:h-[340px] flex flex-col items-center justify-center transition-all duration-500 hover:border-[var(--ntt-blue)] hover:bg-blue-500/5 hover:shadow-[0_0_40px_rgba(0,96,223,0.1)] group cursor-pointer relative overflow-hidden"
            style={{
              background: "radial-gradient(circle at center, rgba(0, 96, 223, 0.03), transparent)",
            }}
          >
            {/* Pulse glow effect */}
            <div className="absolute inset-0 rounded-[32px] pointer-events-none animate-pulse opacity-30 bg-blue-500/5" />
            
            <div className="z-10 text-center">
              <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl text-[var(--ntt-blue)]">cloud_upload</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Drop SOW, RFP or Project Briefs</h3>
              <p className="text-slate-400 text-sm mb-6">PDF, DOCX or TXT files supported (Max 25MB)</p>
              <button className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-bold shadow-sm hover:shadow-md transition-all">
                Browse Files
              </button>
            </div>
            
            {/* Decorative icons */}
            <div className="absolute top-10 right-10 opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-6xl text-slate-400">description</span>
            </div>
            <div className="absolute bottom-10 left-10 opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-6xl text-slate-400">folder_zip</span>
            </div>
          </div>

          {/* Strategic Context */}
          <div className="glass-panel rounded-[32px] p-6 lg:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[var(--ntt-blue)]">lightbulb</span>
                <h2 className="text-lg font-bold">Add Strategic Context</h2>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded">
                Extra Nuance
              </span>
            </div>
            <textarea
              value={strategicContext}
              onChange={(e) => setStrategicContext(e.target.value)}
              className="w-full h-48 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm font-medium placeholder:text-slate-400 focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] transition-all outline-none resize-none"
              placeholder="Describe specific soft skills, cultural fit requirements, or hidden project constraints that aren't in the formal documentation..."
            />
            <div className="flex items-center gap-4 mt-4 text-[11px] font-medium text-slate-400">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
                Tone: Professional
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
                Depth: Strategic
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar - AI Insights */}
        <div className="col-span-12 lg:col-span-4">
          <div className="glass-panel rounded-[32px] h-full flex flex-col shadow-sm lg:sticky lg:top-28 overflow-hidden">
            <div className="p-6 lg:p-8 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-1">
                <span className="material-symbols-outlined text-[var(--ntt-blue)]">auto_awesome</span>
                <h2 className="text-lg font-bold">AI Extracted Insights</h2>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Populating in real-time as you upload</p>
            </div>

            <div className="p-6 lg:p-8 space-y-8 flex-1 overflow-y-auto">
              {/* Skills */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
                  Required Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {extractedInsights
                    .filter((i) => i.category === "skill")
                    .map((insight) => (
                      <div
                        key={insight.label}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border backdrop-blur-md flex items-center gap-1.5 shadow-sm ${categoryStyles[insight.category]}`}
                      >
                        {insight.label}
                      </div>
                    ))}
                  <div className="px-3 py-1.5 rounded-full text-[11px] font-bold border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 opacity-50">
                    Extracting...
                  </div>
                </div>
              </div>

              {/* Roles */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
                  Target Roles
                </h3>
                <div className="flex flex-wrap gap-2">
                  {extractedInsights
                    .filter((i) => i.category === "role")
                    .map((insight) => (
                      <div
                        key={insight.label}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border backdrop-blur-md flex items-center gap-1.5 shadow-sm ${categoryStyles[insight.category]}`}
                      >
                        {insight.label}
                      </div>
                    ))}
                </div>
              </div>

              {/* Domains */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
                  Project Domain
                </h3>
                <div className="flex flex-wrap gap-2">
                  {extractedInsights
                    .filter((i) => i.category === "domain")
                    .map((insight) => (
                      <div
                        key={insight.label}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border backdrop-blur-md flex items-center gap-1.5 shadow-sm ${categoryStyles[insight.category]}`}
                      >
                        {insight.label}
                      </div>
                    ))}
                </div>
              </div>

              {/* Empty State */}
              <div className="pt-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-slate-300">hourglass_empty</span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium leading-relaxed px-6">
                  Upload more documents to refine the extraction accuracy.
                </p>
              </div>
            </div>

            {/* AI Status */}
            <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-bold text-blue-600">AI AGENT ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-800/50 px-6 lg:px-10 py-4 lg:py-6">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active File:</span>
              {uploadedFiles.length > 0 && (
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                  <span className="material-symbols-outlined text-sm text-[var(--ntt-blue)]">description</span>
                  <span className="text-xs font-bold">{uploadedFiles[0]}</span>
                </div>
              )}
            </div>
            <div className="hidden lg:block h-6 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <div className="hidden lg:block text-xs font-medium text-slate-500">
              Processed <span className="text-slate-900 dark:text-slate-100 font-bold">84%</span> of provided context
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold hover:shadow-lg transition-all">
              Save Draft
            </button>
            <button className="px-8 py-3 bg-[var(--ntt-blue)] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:bg-blue-600 transition-all flex items-center gap-2">
              Start AI Matching
              <span className="material-symbols-outlined text-lg">auto_awesome</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
