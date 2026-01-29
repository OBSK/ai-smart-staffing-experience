"use client";

import SkillBadge from "./SkillBadge";
import AIRationalePanel from "./AIRationalePanel";
import ProjectExperienceList from "./ProjectExperienceList";
import AvailabilityCard from "./AvailabilityCard";
import type { Candidate } from "../types";

type CandidateCardProps = {
  candidate: Candidate;
  isSkillMatched: (skillName: string) => boolean;
  onScheduleClick: (candidateId: string) => void;
};

const badgeClassMap: Record<Candidate["badge"], string> = {
  Premium:
    "bg-blue-50 dark:bg-blue-900/30 text-[var(--ntt-blue)] border-blue-100 dark:border-blue-800/50",
  "Rising Star":
    "bg-amber-50 dark:bg-amber-900/30 text-amber-600 border-amber-100 dark:border-amber-800/50",
};

export default function CandidateCard({
  candidate,
  isSkillMatched,
  onScheduleClick,
}: CandidateCardProps) {
  return (
    <div className="glass-panel rounded-[40px] overflow-hidden border-white/40 shadow-xl hover:shadow-2xl transition-all duration-500">
      <div className="p-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-10">
          <div className="flex gap-8">
            <div className="relative shrink-0">
              <img
                alt={candidate.name}
                className="w-28 h-28 rounded-3xl object-cover shadow-2xl ring-4 ring-white dark:ring-slate-800"
                src={candidate.image}
              />
              {candidate.verified ? (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-8 h-8 rounded-xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-white text-base font-bold">
                    verified
                  </span>
                </div>
              ) : (
                <div className="absolute -bottom-1 -right-1 bg-amber-400 w-8 h-8 rounded-xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-white text-base font-bold">
                    bolt
                  </span>
                </div>
              )}
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {candidate.name}
                </h3>
                <span
                  className={`px-2 py-0.5 text-[9px] font-black rounded-md uppercase tracking-widest border ${badgeClassMap[candidate.badge]}`}
                >
                  {candidate.badge}
                </span>
              </div>
              <p className="text-lg font-bold text-[var(--ntt-blue)] mb-3">
                {candidate.role}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {candidate.skills.map((skill) => (
                  <SkillBadge
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    isMatched={isSkillMatched(skill.name)}
                    variant="compact"
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base text-slate-400">
                    location_on
                  </span>{" "}
                  {candidate.location}
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base text-slate-400">
                    work_history
                  </span>{" "}
                  {candidate.experience} Years
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base text-slate-400">
                    language
                  </span>{" "}
                  {candidate.languages}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:text-right">
            <div className="inline-flex flex-col items-center p-5 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800">
              <div className="text-5xl font-black text-[var(--ntt-blue)] leading-none">
                {candidate.matchScore}
                <span className="text-2xl">%</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">
                AI Match Score
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <AIRationalePanel
              rationale={candidate.rationale}
              strengths={candidate.strengths}
            />
          </div>

          <div className="lg:col-span-4 space-y-8">
            <ProjectExperienceList projects={candidate.projects} />
            <AvailabilityCard
              availability={candidate.availability}
              candidateId={candidate.id}
              onScheduleClick={() => onScheduleClick(candidate.id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
