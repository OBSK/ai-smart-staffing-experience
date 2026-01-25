interface ProfileCardProps {
  name?: string;
  role?: string;
  avatarUrl?: string;
  about?: string;
}

export function ProfileCard({ name, role, avatarUrl, about }: ProfileCardProps) {
  const displayName = name ?? "Ana Martínez";
  const displayRole = role ?? "Senior Full-Stack Architect";
  const displayAvatar =
    avatarUrl ??
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M";
  const displayAbout =
    about ??
    "Passionate about building scalable cloud architectures and high-performance event-driven systems. Expert in navigating complex migrations.";

  return (
    <section className="glass-panel rounded-[40px] p-8 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="relative flex flex-col gap-6">
        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer">
            <img
              alt="Developer"
              className="w-20 h-20 rounded-[24px] object-cover shadow-2xl ring-4 ring-white dark:ring-slate-900/50"
              src={displayAvatar}
            />
            <div className="absolute inset-0 bg-black/20 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white">edit</span>
            </div>
          </div>
          <div className="flex-1">
            <input
              className="bg-transparent border-none p-0 text-2xl font-black text-slate-900 dark:text-white tracking-tight focus:ring-0 w-full mb-1"
              type="text"
              defaultValue={displayName}
            />
            <input
              className="bg-transparent border-none p-0 text-sm font-medium text-slate-500 focus:ring-0 w-full"
              type="text"
              defaultValue={displayRole}
            />
          </div>
        </div>
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">
            About Me
          </label>
          <textarea
            className="w-full h-24 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-slate-600 dark:text-slate-300 text-xs leading-relaxed focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] resize-none"
            defaultValue={displayAbout}
          />
        </div>
      </div>
    </section>
  );
}
