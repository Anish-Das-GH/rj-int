import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration ?? 6000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div
      className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-md flex-col gap-2 px-4 sm:px-0"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id || toast.title}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            className="pointer-events-auto overflow-hidden rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {toast.description}
                  </p>
                )}
                {toast.details && toast.details.length > 0 && (
                  <dl className="mt-2 grid grid-cols-1 gap-1 rounded-lg bg-slate-50 p-2.5 text-xs">
                    {toast.details.map((item) => (
                      <div key={item.label} className="flex justify-between gap-2">
                        <dt className="font-medium text-slate-500">
                          {item.label}:
                        </dt>
                        <dd className="truncate font-medium text-slate-800">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Close notification"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
