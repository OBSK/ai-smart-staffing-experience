"use client";

import { useRouter } from "next/navigation";

type Developer = {
  id: string;
  name: string;
  role: string;
  image: string;
  badge: "star" | "bolt" | "verified_user";
  badgeColor: string;
};

const developers: Developer[] = [
  {
    id: "alexander-wright",
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    badge: "star",
    badgeColor: "bg-emerald-500",
  },
  {
    id: "elena-rodriguez",
    name: "Elena Rodriguez",
    role: "Lead Systems Architect",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAneh6vvaWliYMsjTcAJ29pJKiA70x5I5CEyHqhFgKZUO1Ryfr8YOhuYefdLuglcvEnnYwGTarphdO-nYk4SP5U9h2mMYYpa8kA74z8Y_63bskwftAxGTC42vHZqA1DeGwMQV_KyAIwazdXB4HKque4akg7tUsZ3uqqis1dwngR76bUmqf4qlecCXV6t2f14y-iLvmlDCRp7sQnZFp_OihlrscHsUYDGByjXyQIaOS4UJPBNmtB__4eJd2VQR5lD5zlzRGms0QpP_s",
    badge: "bolt",
    badgeColor: "bg-amber-400",
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen",
    role: "Security Compliance Lead",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw",
    badge: "verified_user",
    badgeColor: "bg-indigo-500",
  },
];

export default function ProjectEvaluationPage() {
  const router = useRouter();

  const handleDeveloperClick = (developerId: string) => {
    router.push(`/feedback/evaluate/${developerId}`);
  };

  return (
    <main className="max-w-5xl mx-auto px-8 pt-20 pb-32 relative z-10">
      <header className="text-center mb-24">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-blue-50/50 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/30 rounded-full">
          <span className="w-2 h-2 bg-[var(--ntt-blue)] rounded-full"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ntt-blue)]">
            Post-Project Evaluation
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
          Project Excellence Feedback
        </h1>
        <p className="text-lg text-slate-500 font-medium mb-12">
          Reviewing results for{" "}
          <span className="text-slate-900 dark:text-white font-bold">
            Banking Infrastructure Overhaul
          </span>
        </p>
        <div className="max-w-2xl mx-auto">
          <div className="glass-panel rounded-3xl p-6 flex items-center gap-6 shadow-sm border-blue-100/30">
            <div className="w-12 h-12 bg-[var(--ntt-blue)] rounded-2xl flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-2xl">
                auto_awesome
              </span>
            </div>
            <div className="text-left">
              <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                How was your experience with the team?
              </p>
              <p className="text-sm text-slate-500">
                Your feedback helps us continuously calibrate AI matching for
                future initiatives.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {developers.map((dev) => (
          <button
            key={dev.id}
            onClick={() => handleDeveloperClick(dev.id)}
            className="dev-card glass-panel rounded-[40px] p-8 text-center group transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 hover:bg-white dark:hover:bg-slate-800/80"
          >
            <div className="relative w-32 h-32 mx-auto mb-8">
              <img
                alt={dev.name}
                className="w-full h-full rounded-[32px] object-cover ring-4 ring-white dark:ring-slate-800 shadow-xl"
                src={dev.image}
              />
              <div
                className={`absolute -bottom-2 -right-2 ${dev.badgeColor} w-10 h-10 rounded-2xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg`}
              >
                <span className="material-symbols-outlined text-white text-xl">
                  {dev.badge}
                </span>
              </div>
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-[var(--ntt-blue)] transition-colors">
              {dev.name}
            </h3>
            <p className="text-sm font-bold text-[var(--ntt-blue)] uppercase tracking-wider mb-8">
              {dev.role}
            </p>
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-[var(--ntt-blue)] transition-colors flex items-center justify-center gap-2">
                Begin Feedback
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-24 text-center">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">
          Powered by NTT DATA AI Core
        </p>
        <p className="text-xs text-slate-400">
          All feedback is encrypted and used for professional development
          purposes.
        </p>
      </div>
    </main>
  );
}
