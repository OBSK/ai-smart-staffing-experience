import Modal from "../../../../components/Modal";

interface ReviewModalProps {
  isOpen: boolean;
  feedback: string;
  setFeedback: (value: string) => void;
  onSend: () => void;
  onApprove: () => void;
  onDiscard: () => void;
  draft: {
    label: string;
    date: string;
    title: string;
    summary: string;
    potentialGainXp: number;
  };
}

export function ReviewModal({
  isOpen,
  feedback,
  setFeedback,
  onSend,
  onApprove,
  onDiscard,
  draft,
}: ReviewModalProps) {
  const isSendDisabled = feedback.trim().length === 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onDiscard}
      maxWidth="max-w-4xl"
      showCloseButton={false}
    >
      <div className="w-full max-h-[95vh] rounded-[32px] shadow-2xl flex flex-col relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
        {/* Decorative Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--ntt-blue)] opacity-5 blur-[80px] pointer-events-none"></div>

        {/* Header */}
        <div className="p-8 pb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="material-symbols-outlined text-white text-2xl">
                auto_awesome
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                AI Evidence Analysis
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                Automated Proficiency Verification & Insight Extraction
              </p>
            </div>
          </div>
          <button
            onClick={onDiscard}
            className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-400"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 pt-6 space-y-12">
          {/* Extracted Insights */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                Extracted Insights
              </span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Skill Evolution Card */}
              <div className="content-card rounded-2xl p-6 hover:border-[var(--ntt-blue)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                    Skill Evolution
                  </span>
                  <div className="w-7 h-7 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-base text-[var(--ntt-blue)]">
                      trending_up
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                    React
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-slate-400">L3</span>
                    <span className="material-symbols-outlined text-slate-300">
                      east
                    </span>
                    <span className="font-black text-white bg-[var(--ntt-blue)] px-3 py-1 rounded-lg text-sm shadow-md shadow-blue-500/20">
                      L4
                    </span>
                  </div>
                </div>
              </div>

              {/* New Skill Detected Card */}
              <div className="content-card rounded-2xl p-6 hover:border-[var(--success-green)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                    New Skill Detected
                  </span>
                  <div className="w-7 h-7 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-base text-[var(--success-green)]">
                      add_circle
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                    Redis
                  </div>
                  <span className="font-black text-white bg-[var(--success-green)] px-3 py-1 rounded-lg text-sm shadow-md shadow-emerald-500/20">
                    L2 (Certified)
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Timeline Preview */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                Timeline Preview
              </span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
            </div>
            <div className="content-card rounded-[24px] p-8 border-dashed border-2">
              <div className="flex justify-between items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/50 text-[10px] font-black text-[var(--ntt-blue)] rounded uppercase tracking-wider">
                      {draft.label}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {draft.date}
                    </span>
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug mb-3">
                    {draft.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {draft.summary}
                  </p>
                </div>
                <div className="shrink-0">
                  <div className="px-5 py-2.5 bg-blue-50 dark:bg-blue-900/40 rounded-2xl text-xs font-black text-[var(--ntt-blue)] border border-blue-200 dark:border-blue-800 flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-tighter opacity-70 mb-0.5">
                      Potential Gain
                    </span>
                    <span className="text-base">+{draft.potentialGainXp} XP</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Feedback Input */}
          <div className="relative pt-4">
            <div className="relative bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-1 shadow-md focus-within:border-transparent focus-within:ring-0 transition-all flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 ml-1">
                <span className="material-symbols-outlined text-xl text-slate-400">
                  chat_bubble
                </span>
              </div>
              <input
                className="w-full bg-transparent border-none text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-0 focus:border-transparent placeholder-slate-400 py-4"
                placeholder="Need adjustments? Tell the AI to refine its analysis..."
                type="text"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <button
                onClick={onSend}
                disabled={isSendDisabled}
                className={`p-3 rounded-xl text-white mr-1 transition-all shadow-lg shadow-blue-500/10 ${
                  isSendDisabled
                    ? "bg-slate-300 cursor-not-allowed"
                    : "bg-[var(--ntt-blue)] hover:bg-blue-700"
                }`}
              >
                <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              AI Analysis v4.2 • High Confidence Score (98%)
            </p>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              onClick={onDiscard}
              className="flex-1 sm:flex-none px-8 py-4 text-sm font-extrabold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
            >
              Discard
            </button>
            <button
              onClick={onApprove}
              className="flex-1 sm:flex-none px-10 py-4 text-sm font-black text-white bg-[var(--ntt-blue)] hover:bg-blue-700 rounded-[18px] shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3"
            >
              Approve & Sync Profile
              <span className="material-symbols-outlined text-xl">sync</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
