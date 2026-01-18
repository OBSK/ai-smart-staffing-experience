export function DeveloperNavbar() {
  return (
    <nav className="sticky top-0 w-full bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 z-50">
      <div className="max-w-[1600px] mx-auto px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[var(--ntt-blue)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <span className="material-symbols-outlined text-2xl">hub</span>
            </div>
            <span className="font-bold text-xl tracking-tight">SSX-AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="nav-link active" href="#">
              My Profile
            </a>
            <a className="nav-link" href="#">
              Project Opportunities
            </a>
            <a className="nav-link" href="#">
              Growth Insights
            </a>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button
            className="text-slate-400 hover:text-[var(--ntt-blue)] transition-all"
            onClick={() => document.documentElement.classList.toggle("dark")}
          >
            <span className="material-symbols-outlined">contrast</span>
          </button>
          <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-800">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Ana Martínez
              </p>
              <p className="text-[10px] text-slate-500 font-medium">
                Senior Developer
              </p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm">
              <img
                alt="User"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9c8Tw1T_4OrIFa6z0P6JT3ken0f4RG2ykSCp1rWT1aM141vkzS-8PRXr1FPlI-9Psr4nJwNC1GzZN3vKICdyMJSrUvmMiDDg3Yl-E62Ab2e6hzJgHjtLaCGBFy0h2t4eCDC_BBwKrM1GIwI3EsDpzeKUUgJaz5PaGdtolqklJ9zX2QM9MuRmGQuHbAi6yfZ4zr4HeUJkE5lsSDBLu7VJvtD_OT8ZGqV9txyl17uqAhjrWqJr6v5GvWdgX0DTmOzFPpZg3-mAwysw"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
