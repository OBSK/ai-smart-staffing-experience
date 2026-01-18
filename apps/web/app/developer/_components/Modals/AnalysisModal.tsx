import { useEffect } from "react";
import Modal from "../../../../components/Modal";

interface AnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete: () => void;
}

export function AnalysisModal({ isOpen, onClose, onAnalysisComplete }: AnalysisModalProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onAnalysisComplete();
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onAnalysisComplete]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-2xl"
      showCloseButton={false}
    >
      <div className="w-full rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
        {/* Header */}
        <div className="p-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--ntt-blue)] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="material-symbols-outlined text-white text-2xl">
                auto_awesome
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                AI Evidence Analysis
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mt-0.5">
                Automated Proficiency Verification
              </p>
            </div>
          </div>
          <button
            className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-400"
            disabled
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Main Content with AI Orb */}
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
              Processing evidence and extracting technical insights...
            </p>
            <div className="flex flex-col items-center gap-2">
              <p className="text-sm text-slate-400 dark:text-slate-500 font-normal">
                Analyzing code complexity and architectural patterns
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
                Neural Mapping
              </span>
              <span className="text-[10px] font-bold text-[var(--ntt-blue)] uppercase tracking-[0.2em]">
                Analyzing...
              </span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
