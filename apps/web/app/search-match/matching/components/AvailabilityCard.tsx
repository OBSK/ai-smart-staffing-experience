"use client";

import Link from "next/link";

type Availability = "Immediate" | "2 Weeks";

type AvailabilityCardProps = {
  availability: Availability;
  candidateId: string;
  onScheduleClick: () => void;
};

const availabilityCardClassMap: Record<Availability, string> = {
  Immediate:
    "bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100/50 dark:border-emerald-800/30",
  "2 Weeks":
    "bg-amber-50/50 dark:bg-amber-900/10 border-amber-100/50 dark:border-amber-800/30",
};

const availabilityLabelClassMap: Record<Availability, string> = {
  Immediate: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30",
  "2 Weeks": "text-amber-600 bg-amber-50 dark:bg-amber-900/30",
};

export default function AvailabilityCard({
  availability,
  candidateId,
  onScheduleClick,
}: AvailabilityCardProps) {
  return (
    <div
      className={`p-6 border rounded-[28px] ${availabilityCardClassMap[availability]}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-600 dark:text-slate-300">
          Availability
        </h5>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded ${availabilityLabelClassMap[availability]}`}
        >
          {availability}
        </span>
      </div>
      <div className="flex flex-col gap-2.5">
        <button
          onClick={onScheduleClick}
          className="w-full py-4 bg-[var(--ntt-blue)] text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-500/30 hover:scale-[1.02] transition-transform"
        >
          Schedule Interview
        </button>
        <Link href={`/search-match/candidate/${candidateId}`}>
          <button className="w-full py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-xs hover:bg-slate-50 transition-all">
            Full Dossier
          </button>
        </Link>
      </div>
    </div>
  );
}
