"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type AISignal = {
  id: string;
  icon: string;
  label: string;
};

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    clientOrg: "",
    projectTitle: "",
    internalRef: "",
    startDate: "",
    endDate: "",
    projectScope: "",
  });

  const [aiSignals] = useState<AISignal[]>([
    { id: "1", icon: "psychology", label: "Hybrid Agile" },
    { id: "2", icon: "public", label: "EMEA Region" },
    { id: "3", icon: "groups", label: "Stakeholder Mgmt" },
  ]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit and redirect
      router.push("/dashboard");
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto pt-12 lg:pt-16 px-6 pb-40">
      {/* Header */}
      <div className="mb-12 lg:mb-16 flex flex-col items-center text-center">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
          Initialize New Project
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 lg:mb-12">
          Configure the workspace and seed AI context for optimal matching.
        </p>

        {/* Steps */}
        <div className="flex items-center gap-12 lg:gap-16 w-full max-w-2xl justify-center relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent -z-10" />
          
          {[
            { num: 1, label: "Setup" },
            { num: 2, label: "Talent" },
            { num: 3, label: "Review" },
          ].map((s) => (
            <div key={s.num} className={`flex flex-col items-center gap-3 ${step >= s.num ? "" : "opacity-40"}`}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all ${
                  step > s.num
                    ? "bg-[var(--ntt-blue)] text-white shadow-xl shadow-blue-500/20"
                    : step === s.num
                    ? "bg-[var(--ntt-blue)] text-white shadow-xl shadow-blue-500/20"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {step > s.num ? (
                  <span className="material-symbols-outlined text-sm">check</span>
                ) : (
                  <span className="text-sm font-bold">{s.num}</span>
                )}
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest ${step === s.num ? "text-[var(--ntt-blue)]" : ""}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Signals Bar */}
      <div className="mb-10">
        <div className="glass-panel rounded-2xl p-2 px-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-500 text-xl animate-pulse">insights</span>
            </div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
              AI Extraction Signals
            </span>
          </div>
          <div className="flex-1 flex gap-3 overflow-x-auto no-scrollbar py-2">
            {aiSignals.map((signal) => (
              <div
                key={signal.id}
                className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap bg-blue-500/10 border border-blue-500/20 text-[var(--ntt-blue)] shadow-[0_0_10px_rgba(0,96,223,0.1)]"
              >
                <span className="material-symbols-outlined text-[14px]">{signal.icon}</span>
                {signal.label}
              </div>
            ))}
            <div className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 opacity-40 border-dashed border border-slate-300 dark:border-slate-700 bg-transparent text-slate-400 whitespace-nowrap">
              Listening for more context...
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="grid grid-cols-1 gap-8">
        {/* Step 1: Project Essentials */}
        {step === 1 && (
          <div className="glass-panel rounded-[40px] p-8 lg:p-12 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-8 lg:mb-10">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-[var(--ntt-blue)]">corporate_fare</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Project Essentials</h3>
                <p className="text-xs text-slate-400 font-medium">Core metadata and timeline requirements</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              <div className="col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 ml-1">
                  Client Organization
                </label>
                <input
                  type="text"
                  value={formData.clientOrg}
                  onChange={(e) => handleInputChange("clientOrg", e.target.value)}
                  className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)] text-lg font-medium"
                  placeholder="e.g. BMW Group"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 ml-1">
                  Project Internal Title
                </label>
                <input
                  type="text"
                  value={formData.projectTitle}
                  onChange={(e) => handleInputChange("projectTitle", e.target.value)}
                  className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)]"
                  placeholder="Project Odyssey"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 ml-1">
                  Internal Reference
                </label>
                <input
                  type="text"
                  value={formData.internalRef}
                  onChange={(e) => handleInputChange("internalRef", e.target.value)}
                  className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)] font-mono"
                  placeholder="NTT-2024-089"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-6 ml-1">
                  Engagement Timeline
                </label>
                <div className="grid grid-cols-2 gap-8">
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[10px] uppercase font-black text-slate-400">Start</span>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange("startDate", e.target.value)}
                      className="w-full px-4 pt-8 pb-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)]"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[10px] uppercase font-black text-slate-400">Est. End</span>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange("endDate", e.target.value)}
                      className="w-full px-4 pt-8 pb-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Project Scope */}
        {step === 2 && (
          <div className="glass-panel rounded-[40px] p-8 lg:p-12 relative">
            <div className="flex justify-between items-start mb-8 lg:mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-indigo-500">auto_awesome</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Project Scope & Context</h3>
                  <p className="text-xs text-slate-400 font-medium">Help AI understand talent requirements</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 ml-1">
                Project Description & Requirements
              </label>
              <textarea
                value={formData.projectScope}
                onChange={(e) => handleInputChange("projectScope", e.target.value)}
                className="w-full h-48 px-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-xl outline-none transition-all duration-300 focus:border-[var(--ntt-blue)] focus:bg-white/60 dark:focus:bg-slate-900/60 focus:shadow-[0_0_15px_rgba(0,96,223,0.15)] resize-none"
                placeholder="Describe the project goals, technical requirements, team structure needs, and any specific skills or certifications required..."
              />
            </div>

            <div className="mt-8 p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100/50 dark:border-blue-800/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-[var(--ntt-blue)]">tips_and_updates</span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">AI Tips</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-500">check</span>
                  Include specific technologies and frameworks needed
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-500">check</span>
                  Mention any certifications or compliance requirements
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-500">check</span>
                  Describe team size and seniority levels expected
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="glass-panel rounded-[40px] p-8 lg:p-12 relative">
            <div className="flex items-center gap-4 mb-8 lg:mb-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-emerald-500">fact_check</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Review & Launch</h3>
                <p className="text-xs text-slate-400 font-medium">Confirm project details before AI matching begins</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">Project Summary</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Client</p>
                    <p className="font-bold text-slate-900 dark:text-white">{formData.clientOrg || "Not specified"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Project Title</p>
                    <p className="font-bold text-slate-900 dark:text-white">{formData.projectTitle || "Not specified"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Reference</p>
                    <p className="font-bold font-mono text-slate-900 dark:text-white">{formData.internalRef || "Not specified"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Timeline</p>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {formData.startDate && formData.endDate
                        ? `${formData.startDate} - ${formData.endDate}`
                        : "Not specified"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-200/50 dark:border-emerald-800/30">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-emerald-500">rocket_launch</span>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Once launched, AI will begin analyzing requirements and matching talent from the global pool.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[1000px] px-6 z-40">
        <div className="glass-panel rounded-[24px] shadow-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Step {step} of 3
            </span>
            <div className="h-2 w-32 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--ntt-blue)] rounded-full transition-all"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold hover:shadow-lg transition-all"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-[var(--ntt-blue)] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:bg-blue-600 transition-all flex items-center gap-2"
            >
              {step === 3 ? "Launch Project" : "Continue"}
              <span className="material-symbols-outlined text-lg">
                {step === 3 ? "rocket_launch" : "arrow_forward"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
