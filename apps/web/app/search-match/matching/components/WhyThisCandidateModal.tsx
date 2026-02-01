"use client";

import { useState, useEffect } from "react";
import Modal from "../../../../components/Modal";
import type { Candidate } from "../types";
import {
  CANDIDATE_RATIONALE_AGENT_PROMPT,
  buildCandidateRationalePrompt,
  extractRationaleFromResponse,
  type CandidateRationaleInput,
  type CandidateRationaleOutput,
} from "../../../../lib/candidateRationaleAgent";

type WhyThisCandidateModalProps = {
  isOpen: boolean;
  onClose: () => void;
  candidate: Candidate | null;
};

const LLM_ENDPOINT = process.env.NEXT_PUBLIC_LLM_ENDPOINT || "http://localhost:3001/llm";

export default function WhyThisCandidateModal({
  isOpen,
  onClose,
  candidate,
}: WhyThisCandidateModalProps) {
  const [rationale, setRationale] = useState<CandidateRationaleOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (isOpen && candidate) {
      generateRationale();
    } else {
      // Reset state when modal closes
      setRationale(null);
      setError("");
    }
  }, [isOpen, candidate]);

  const generateRationale = async () => {
    if (!candidate) return;

    setIsLoading(true);
    setError("");
    setRationale(null);

    try {
      // Get context from sessionStorage
      const mainRequirement = sessionStorage.getItem("mainRequirement") || "";
      const questionsJson = sessionStorage.getItem("discoveryQuestions") || "[]";
      const skillsJson = sessionStorage.getItem("discoveredSkills") || "[]";

      const questions = JSON.parse(questionsJson);
      const discoveredSkills = JSON.parse(skillsJson);

      // Build the input for the agent
      const input: CandidateRationaleInput = {
        mainRequirement,
        questions,
        discoveredSkills: discoveredSkills.map((s: any) => ({
          name: s.name,
          category: s.category,
          importance_score: s.importance_score || s.weight,
          target_level: s.target_level || s.level,
          agnostic: s.agnostic,
        })),
        candidate: {
          name: candidate.name,
          role: candidate.role,
          yearsExperience: typeof candidate.experience === 'string'
            ? parseInt(candidate.experience) || 0
            : candidate.experience || 0,
          matchScore: candidate.matchScore,
          skills: candidate.skills,
          projects: candidate.projects,
        },
      };

      const userPrompt = buildCandidateRationalePrompt(input);

      // Call LLM
      const response = await fetch(LLM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: CANDIDATE_RATIONALE_AGENT_PROMPT },
            { role: "user", content: userPrompt },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`LLM API error: ${response.statusText}`);
      }

      const data = await response.json();
      const assistantMessage = data.messages[data.messages.length - 1];
      const extractedRationale = extractRationaleFromResponse(assistantMessage.content);

      if (extractedRationale) {
        setRationale(extractedRationale);
      } else {
        throw new Error("Failed to parse AI response");
      }
    } catch (err) {
      console.error("Error generating rationale:", err);
      setError("Failed to generate explanation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "exceeds":
        return "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20";
      case "meets":
        return "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20";
      case "below":
        return "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20";
      default:
        return "text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/20";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "exceeds":
        return "Excede expectativas";
      case "meets":
        return "Cumple expectativas";
      case "below":
        return "Por debajo";
      default:
        return status;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-5xl" showCloseButton={!isLoading}>
      <div className="w-full rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
        {/* Header */}
        <div className="p-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="material-symbols-outlined text-white text-2xl">
                auto_awesome
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                AI Candidate Analysis
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                {candidate?.name} • Match Score: {candidate?.matchScore}%
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        {isLoading && (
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
                Analyzing candidate alignment with requirements...
              </p>
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-slate-400 dark:text-slate-500 font-normal">
                  Evaluating skills, experience, and project history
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
                  Deep Analysis
                </span>
                <span className="text-[10px] font-bold text-[var(--ntt-blue)] uppercase tracking-[0.2em]">
                  Processing...
                </span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-8">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-red-500 text-xl">error</span>
                <div>
                  <h3 className="font-bold text-red-900 dark:text-red-100 mb-1">Error</h3>
                  <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                  <button
                    onClick={generateRationale}
                    className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {rationale && !isLoading && (
          <div className="overflow-y-auto max-h-[70vh] custom-scrollbar">
            {/* Introduction - Main Selling Point */}
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-900/10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
                  <span className="material-symbols-outlined text-white text-2xl">
                    person_celebrate
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                    ¿Por qué {candidate?.name}?
                  </h3>
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p className="text-base font-normal text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {rationale.introduction}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Expertise */}
            <div className="p-8 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">
                  workspace_premium
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                  Dominio Técnico
                </h3>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none mb-6">
                <p className="text-base font-normal text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {rationale.technicalExpertise}
                </p>
              </div>

              {/* Skills Snapshot - Visual Complement */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
                {rationale.skillsSnapshot.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      skill.status === "exceeds"
                        ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10"
                        : skill.status === "meets"
                        ? "border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-900/10"
                        : "border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/10"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h4>
                      {skill.status === "exceeds" && (
                        <span className="material-symbols-outlined text-emerald-600 text-sm">
                          trending_up
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {skill.candidateLevel}/5
                      </span>
                      <span>vs</span>
                      <span>{skill.targetLevel}/5</span>
                    </div>
                    {skill.yearsExperience && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {skill.yearsExperience} años exp.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Highlights */}
            <div className="p-8 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-blue-600 text-2xl">
                  military_tech
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                  Experiencia Comprobada
                </h3>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none mb-6">
                <p className="text-base font-normal text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {rationale.experienceHighlights}
                </p>
              </div>

              {/* Key Projects - Visual Complement */}
              {rationale.keyProjects.length > 0 && (
                <div className="space-y-3 mt-6">
                  {rationale.keyProjects.map((project, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {project.name}
                        </h4>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap ml-3">
                          {project.period}
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-2">
                        {project.role}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Unique Value */}
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-br from-purple-50/30 to-transparent dark:from-purple-900/10">
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-purple-600 text-2xl">
                  stars
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                  Valor Diferenciado
                </h3>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-base font-normal text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {rationale.uniqueValue}
                </p>
              </div>
            </div>

            {/* Considerations (if any) */}
            {rationale.considerations && (
              <div className="p-8 bg-amber-50/30 dark:bg-amber-900/10">
                <div className="flex items-center gap-3 mb-5">
                  <span className="material-symbols-outlined text-amber-600 text-2xl">
                    info
                  </span>
                  <h3 className="text-base font-black text-amber-900 dark:text-amber-100 tracking-tight">
                    Consideraciones
                  </h3>
                </div>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <p className="text-base font-normal text-amber-900 dark:text-amber-100 leading-relaxed whitespace-pre-line">
                    {rationale.considerations}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        {!isLoading && (
          <div className="sticky bottom-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-700/50 px-8 py-4">
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm transition-colors"
              >
                Close
              </button>
              {candidate && (
                <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-sm transition-all shadow-lg shadow-blue-500/25">
                  Schedule Interview
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

