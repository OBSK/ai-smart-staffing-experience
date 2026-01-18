"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

type Developer = {
  id: string;
  name: string;
  role: string;
  image: string;
  project: string;
  engagement: string;
  phase: string;
};

const developersData: Record<string, Developer> = {
  "alexander-wright": {
    id: "alexander-wright",
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    project: "Banking Infra",
    engagement: "6 Months",
    phase: "2 of 5",
  },
  "elena-rodriguez": {
    id: "elena-rodriguez",
    name: "Elena Rodriguez",
    role: "Lead Systems Architect",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAneh6vvaWliYMsjTcAJ29pJKiA70x5I5CEyHqhFgKZUO1Ryfr8YOhuYefdLuglcvEnnYwGTarphdO-nYk4SP5U9h2mMYYpa8kA74z8Y_63bskwftAxGTC42vHZqA1DeGwMQV_KyAIwazdXB4HKque4akg7tUsZ3uqqis1dwngR76bUmqf4qlecCXV6t2f14y-iLvmlDCRp7sQnZFp_OihlrscHsUYDGByjXyQIaOS4UJPBNmtB__4eJd2VQR5lD5zlzRGms0QpP_s",
    project: "Banking Infra",
    engagement: "6 Months",
    phase: "1 of 5",
  },
  "marcus-chen": {
    id: "marcus-chen",
    name: "Marcus Chen",
    role: "Security Compliance Lead",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw",
    project: "Banking Infra",
    engagement: "6 Months",
    phase: "1 of 5",
  },
};

export default function EvaluateDeveloperPage() {
  const params = useParams();
  const router = useRouter();
  const developerId = params.id as string;
  const developer = developersData[developerId];

  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");

  if (!developer) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Developer not found
          </h1>
          <button
            onClick={() => router.push("/feedback/project-evaluation")}
            className="text-[var(--ntt-blue)] hover:underline"
          >
            Go back to team list
          </button>
        </div>
      </main>
    );
  }

  const handleContinue = () => {
    router.push("/feedback/processing");
  };

  const handleBack = () => {
    router.push("/feedback/project-evaluation");
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-12 flex gap-12 relative z-10">
      <aside className="w-80 shrink-0">
        <div className="sticky top-12">
          <div className="glass-panel rounded-[40px] p-8 shadow-sm border-blue-100/30">
            <div className="relative w-40 h-40 mx-auto mb-8">
              <img
                alt={developer.name}
                className="w-full h-full rounded-[36px] object-cover ring-4 ring-white dark:ring-slate-800 shadow-2xl"
                src={developer.image}
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-10 h-10 rounded-2xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white text-xl">
                  verified
                </span>
              </div>
            </div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">
                {developer.name}
              </h2>
              <p className="text-sm font-bold text-[var(--ntt-blue)] uppercase tracking-wider">
                {developer.role}
              </p>
            </div>
            <div className="space-y-4 pt-8 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Project Context</span>
                <span className="text-slate-900 dark:text-white">
                  {developer.project}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Engagement</span>
                <span className="text-slate-900 dark:text-white">
                  {developer.engagement}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Feedback Phase</span>
                <span className="text-slate-900 dark:text-white italic">
                  {developer.phase}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={handleBack}
            className="mt-6 w-full py-4 flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors text-xs font-black uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-lg">
              arrow_back
            </span>
            Back to Team List
          </button>
        </div>
      </aside>

      <section className="flex-1 flex flex-col gap-8">
        <div className="glass-panel rounded-[48px] p-12 shadow-2xl shadow-blue-500/5 border-blue-100/20 flex-1 flex flex-col">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-[var(--ntt-blue)]">
                <span className="material-symbols-outlined text-xl">
                  auto_awesome
                </span>
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                AI Guided Inquiry
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-8">
              How did {developer.name.split(" ")[0]} handle the cloud migration
              challenges during the Q3 sprint?
            </h3>

            {/* Rating Section */}
            <div className="inline-flex items-center p-3 bg-white/40 dark:bg-slate-800/40 rounded-[24px] border border-white/60 dark:border-slate-700/60 shadow-inner backdrop-blur-md mb-8">
              <div className="flex gap-2 px-4 border-r border-slate-200 dark:border-slate-700 mr-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="material-symbols-outlined text-3xl transition-all hover:scale-110"
                    style={{
                      color:
                        star <= (hoveredRating || rating)
                          ? "#FBBF24"
                          : "#CBD5E1",
                    }}
                  >
                    star
                  </button>
                ))}
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 pr-4">
                Performance Rating
              </span>
            </div>

            {/* Quick Response Options */}
            <div className="mb-8">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 ml-1">
                Quick Response
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Exceeded Expectations",
                  "Met Goals",
                  "Needs Improvement",
                ].map((option) => (
                  <button
                    key={option}
                    className="px-6 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 hover:border-[var(--ntt-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-all hover:text-[var(--ntt-blue)]"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Comment Section */}
          <div className="relative flex-1 flex flex-col">
            <div className="relative group">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-white/20 dark:bg-slate-900/20 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 text-lg text-slate-600 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-600 resize-none leading-relaxed transition-all min-h-[160px] outline-none"
                placeholder="Add detailed comments or context here..."
              />
              <div className="absolute top-4 right-4">
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-[var(--ntt-blue)] hover:bg-blue-50 transition-all">
                  <span className="material-symbols-outlined text-xl">
                    mic
                  </span>
                </button>
              </div>
            </div>

            {/* AI Tags */}
            <div className="py-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/40 text-[var(--ntt-blue)] border border-blue-100 dark:border-blue-800 rounded-2xl text-xs font-bold">
                <span className="material-symbols-outlined text-sm">
                  psychology
                </span>
                Problem Solving
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800 rounded-2xl text-xs font-bold">
                <span className="material-symbols-outlined text-sm">
                  groups
                </span>
                Technical Leadership
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800/60 text-slate-400 border border-slate-100 dark:border-slate-700 rounded-2xl text-xs font-bold italic">
                Capturing...
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-8 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleContinue}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-[1.02] active:scale-[0.98] transition-all font-bold text-sm shadow-xl shadow-slate-900/10"
              >
                Continue Evaluation
                <span className="material-symbols-outlined">
                  keyboard_arrow_right
                </span>
              </button>
              <div className="flex items-center gap-2 text-slate-400 font-medium text-xs">
                <span className="material-symbols-outlined text-sm">info</span>
                AI will summarize your inputs
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3 text-[11px] font-black uppercase tracking-widest text-slate-400">
            <span>Developer Evaluation</span>
            <span className="text-[var(--ntt-blue)] font-bold">
              40% Complete
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--ntt-blue)] rounded-full w-[40%] transition-all duration-700"
              style={{
                boxShadow: "0 0 12px rgba(0, 96, 223, 0.4)",
              }}
            ></div>
          </div>
        </div>
      </section>
    </main>
  );
}
