"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SkillBadge from "./SkillBadge";
import type { Candidate } from "../types";

type CandidateCardProps = {
  candidate: Candidate;
  isSkillMatched: (skillName: string) => boolean;
  onScheduleClick: (candidateId: string) => void;
  onWhyThisCandidate: (candidate: Candidate) => void;
};

export default function CandidateCard({
  candidate,
  isSkillMatched,
  onScheduleClick,
  onWhyThisCandidate,
}: CandidateCardProps) {
  const router = useRouter();

  candidate.badge = "verified"

  const getBadgeIcon = () => {
    if (candidate.badge === "Premium") {
      return "verified";
    }
    if (candidate.badge === "Rising Star") {
      return "bolt";
    }
    return "verified";
  };

  const getBadgeClass = () => {
    if (candidate.badge === "Premium") {
      return "bg-emerald-500";
    }
    if (candidate.badge === "Rising Star") {
      return "bg-amber-400";
    }
    return "bg-emerald-500";
  };

  const getBadgeLabelClass = () => {
    if (candidate.badge === "Premium") {
      return "bg-blue-50 dark:bg-blue-900/30 text-[var(--ntt-blue)] border-blue-100 dark:border-blue-800/50";
    }
    if (candidate.badge === "Rising Star") {
      return "bg-amber-50 dark:bg-amber-900/30 text-amber-600 border-amber-100 dark:border-amber-800/50";
    }
    return "bg-blue-50 dark:bg-blue-900/30 text-[var(--ntt-blue)] border-blue-100 dark:border-blue-800/50";
  };

  return (
    <div className="glass-panel rounded-[32px] overflow-hidden border-white/40 shadow-sm hover:shadow-xl transition-all duration-500 group">
      <div className="p-8">
        <div className="flex items-center justify-between gap-8">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative shrink-0">
              <img
                alt={candidate.name}
                className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-2 ring-white dark:ring-slate-800"
                src={candidate.image}
              />
              <div className={`absolute -bottom-1 -right-1 ${getBadgeClass()} w-6 h-6 rounded-lg border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-lg`}>
                <span className="material-symbols-outlined text-white text-[12px] font-bold">
                  {getBadgeIcon()}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-none">
                  {candidate.name}
                </h3>
                {candidate.badge && (
                  <span className={`px-1.5 py-0.5 text-[8px] font-black rounded-md uppercase tracking-widest border ${getBadgeLabelClass()}`}>
                    {candidate.badge}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-[var(--ntt-blue)]">
                {candidate.role}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {candidate.skills.slice(0, 10).map((skill) => {
                  const matched = isSkillMatched(skill.name);
                  const skillLevel = Number(skill.level) || 1; // Asegurar que sea número
                  const getLevelLabel = (level: number) => {
                    if (level <= 2) return "Junior";
                    if (level <= 3) return "Mid";
                    if (level <= 4) return "Senior";
                    return "Expert";
                  };

                  return (
                    <div
                      key={skill.name}
                      className={`flex items-center ${
                        matched
                          ? "bg-emerald-50/50 dark:bg-emerald-900/20 border border-emerald-500/20"
                          : "bg-slate-50/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                      } rounded-lg px-2 py-0.5 gap-1.5`}
                    >
                      <div className={`w-1.5 h-1.5 ${matched ? "bg-emerald-500" : "bg-slate-400"} rounded-full`}></div>
                      <span className={`text-[10px] font-bold ${matched ? "text-slate-700 dark:text-slate-200" : "text-slate-500 dark:text-slate-400"} uppercase`}>
                        {skill.name}
                      </span>
                      <span className={`text-[9px] font-black ${matched ? "text-emerald-600 dark:text-emerald-400 bg-emerald-100/50 dark:bg-emerald-900/50" : "text-slate-500 dark:text-slate-500 bg-slate-100/50 dark:bg-slate-800/50"} px-1 rounded`}>
                        {getLevelLabel(skillLevel)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-10">
            <div className="text-center">
              <div className="flex items-baseline justify-center">
                <span className="text-3xl font-black text-[var(--ntt-blue)] tracking-tighter">
                  {candidate.matchScore}
                </span>
                <span className="text-xs font-bold text-[var(--ntt-blue)]">%</span>
              </div>
              <div className="text-[8px] font-black uppercase tracking-widest text-slate-400">
                Match
              </div>
            </div>
            <button
              onClick={() => onWhyThisCandidate(candidate)}
              className="ai-button-gradient px-6 py-3 rounded-2xl flex items-center gap-2.5 shadow-lg shadow-blue-500/30 hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-500/40 transition-all group/btn"
            >
              <span className="material-symbols-outlined text-lg text-white group-hover/btn:rotate-12 transition-transform">
                auto_awesome
              </span>
              <span className="text-xs font-bold tracking-wide text-white">Why this candidate?</span>
            </button>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onScheduleClick(candidate.id)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-[10px] font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                Schedule
              </button>
              <button
                onClick={() => {
                  // Guardar información del candidato en sessionStorage
                  sessionStorage.setItem(`candidate_${candidate.id}`, JSON.stringify(candidate));
                  // Navegar a la página de detalle
                  router.push(`/search-match/candidate/${candidate.id}`);
                }}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-bold text-slate-500 hover:text-[var(--ntt-blue)] transition-colors flex items-center justify-center gap-2"
              >
                Full Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
