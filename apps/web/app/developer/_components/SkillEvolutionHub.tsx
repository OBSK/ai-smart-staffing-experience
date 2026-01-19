interface SkillEvolutionHubProps {
  evidenceText: string;
  setEvidenceText: (text: string) => void;
  uploadedFile: File | null;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onStartAnalysis: () => void;
}

export function SkillEvolutionHub({
  evidenceText,
  setEvidenceText,
  uploadedFile,
  onFileUpload,
  onStartAnalysis,
}: SkillEvolutionHubProps) {
  return (
    <section className="glass-panel rounded-[40px] p-10 flex flex-col min-h-[900px]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-[var(--ntt-blue)] text-2xl">
              neurology
            </span>
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Skill Evolution Hub
            </h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              AI-Powered Performance Feedback Loop
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
            AI Sync Active
          </span>
        </div>
      </div>

      {/* Evidence Upload Section */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-blue-500/5 blur-2xl rounded-[32px]"></div>
        <div className="relative bg-white dark:bg-slate-900 border border-blue-100/50 dark:border-slate-800 rounded-[32px] p-4 shadow-xl">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <textarea
                className="flex-1 bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-0 focus:border-transparent py-2 resize-none min-h-[100px]"
                placeholder="Paste work evidence, PR links, or project results..."
                value={evidenceText}
                onChange={(e) => setEvidenceText(e.target.value)}
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800/50 gap-4">
              <label className="flex items-center gap-2 group cursor-pointer border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all focus-within:border-transparent focus-within:ring-0 focus-within:outline-none flex-1">
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.doc,.js,.ts,.jsx,.tsx,.py,.java,.go"
                  onChange={onFileUpload}
                />
                <span className="material-symbols-outlined text-slate-400 group-hover:text-[var(--ntt-blue)]">
                  upload_file
                </span>
                <div className="text-[10px] text-slate-500 font-medium">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    {uploadedFile ? uploadedFile.name : "Upload Evidence"}
                  </span>
                  <p className="text-[9px] text-slate-400 italic">
                    {uploadedFile
                      ? `${(uploadedFile.size / 1024).toFixed(1)} KB`
                      : "Supports PDF, DOCX or Source Code"}
                  </p>
                </div>
              </label>
              <button
                onClick={onStartAnalysis}
                disabled={!evidenceText.trim() && !uploadedFile}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg ${
                  evidenceText.trim() || uploadedFile
                    ? "bg-[var(--ntt-blue)] text-white hover:bg-blue-600 shadow-blue-500/20"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-none"
                }`}
              >
                Analyze & Update
                <span className="material-symbols-outlined text-lg">
                  auto_awesome
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 custom-scrollbar overflow-y-auto pr-4 timeline-line relative">
        <div className="mb-8 ml-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
            Skill Growth Timeline
          </h3>
        </div>
        <div className="space-y-10">
          {/* Recent Entry */}
          <div className="relative ml-10">
            <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-[var(--ntt-blue)] flex items-center justify-center z-10 shadow-sm">
              <span className="material-symbols-outlined text-sm text-[var(--ntt-blue)] font-bold">
                trending_up
              </span>
            </div>
            <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                    Recently Processed
                  </span>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                    Kafka Consumer Refactoring for 50k TPS
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Refactored legacy consumers to handle high-throughput
                    batching on Production.
                  </p>
                </div>
                <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-[10px] font-black text-[var(--ntt-blue)] border border-blue-100 dark:border-blue-800">
                  +120 XP
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-3 px-4 py-2 bg-[var(--ntt-blue)] text-white rounded-2xl text-[10px] font-bold shadow-md shadow-blue-500/20">
                  <span className="opacity-80">Apache Kafka</span>
                  <span className="font-black flex items-center gap-2">
                    L4{" "}
                    <span className="material-symbols-outlined text-sm">
                      trending_flat
                    </span>{" "}
                    L5
                  </span>
                  <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                    Level Up
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl text-[10px] font-bold border border-slate-200 dark:border-slate-700">
                  <span>Distributed Systems</span>
                  <span className="material-symbols-outlined text-sm text-emerald-500">
                    add_task
                  </span>
                  <span>Mastery +12%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Historical Entry 1 */}
          <div className="relative ml-10">
            <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-500 flex items-center justify-center z-10 shadow-sm">
              <span className="material-symbols-outlined text-sm text-emerald-500 font-bold">
                verified
              </span>
            </div>
            <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                    Oct 24, 2023
                  </span>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                    Infrastructure-as-Code Migration
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Converted manual AWS setup to modular Terraform scripts for
                    multiple environments.
                  </p>
                </div>
                <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-[10px] font-black text-emerald-600 border border-emerald-100 dark:border-emerald-800">
                  +210 XP
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-emerald-500/20">
                  <span className="opacity-80">Terraform</span>
                  <span className="font-black flex items-center gap-2">
                    L2{" "}
                    <span className="material-symbols-outlined text-sm">
                      trending_flat
                    </span>{" "}
                    L3
                  </span>
                  <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                    Level Up
                  </span>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-emerald-500/20">
                  <span className="opacity-80">AWS EKS</span>
                  <span className="font-black flex items-center gap-2">
                    L3{" "}
                    <span className="material-symbols-outlined text-sm">
                      trending_flat
                    </span>{" "}
                    L4
                  </span>
                  <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                    Level Up
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Historical Entry 2 */}
          <div className="relative ml-10">
            <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-purple-500 flex items-center justify-center z-10 shadow-sm">
              <span className="material-symbols-outlined text-sm text-purple-500 font-bold">
                insights
              </span>
            </div>
            <div className="bg-white/40 dark:bg-slate-900/40 border border-white dark:border-slate-800 rounded-[32px] p-6 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all opacity-80">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                    Oct 12, 2023
                  </span>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                    Next.js 14 App Router Optimization
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Documentation submission for performance tuning React Server
                    Components.
                  </p>
                </div>
                <div className="px-3 py-1 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-[10px] font-black text-purple-600 border border-purple-100 dark:border-purple-800">
                  +85 XP
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-3 px-4 py-2 bg-purple-600 text-white rounded-2xl text-[10px] font-bold shadow-md shadow-purple-500/20">
                  <span className="opacity-80">React</span>
                  <span className="font-black flex items-center gap-2">
                    L3{" "}
                    <span className="material-symbols-outlined text-sm">
                      trending_flat
                    </span>{" "}
                    L4
                  </span>
                  <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded-md uppercase">
                    Level Up
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
