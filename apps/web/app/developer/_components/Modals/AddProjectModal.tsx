import Modal from "../../../../components/Modal";

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export function AddProjectModal({
  isOpen,
  onClose,
  onSave,
}: AddProjectModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <div className="w-full rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Add Project Experience
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Share details about your project work and achievements
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Project Title
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
              placeholder="e.g., E-commerce Platform Redesign"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Duration */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Duration
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
                placeholder="e.g., 6 Months"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Industry
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
                placeholder="e.g., E-commerce"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Project Description
            </label>
            <textarea
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)] resize-none"
              rows={4}
              placeholder="Describe your role, responsibilities, and key achievements..."
            />
          </div>

          {/* Logo URL */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Client Logo URL (Optional)
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-[var(--ntt-blue)] focus:border-[var(--ntt-blue)]"
              placeholder="https://example.com/logo.png"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-8 py-3 text-sm font-bold text-white bg-[var(--ntt-blue)] hover:bg-blue-600 rounded-2xl transition-all"
          >
            Add Project
          </button>
        </div>
      </div>
    </Modal>
  );
}
