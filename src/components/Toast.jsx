import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export function Toast({ toasts, onRemove }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl
              shadow-2xl border text-sm font-medium backdrop-blur-xl max-w-sm
              ${toast.type === 'success'
                ? 'bg-emerald-50/95 dark:bg-emerald-900/90 text-emerald-800 dark:text-emerald-100 border-emerald-200/80 dark:border-emerald-700/60'
                : 'bg-rose-50/95 dark:bg-rose-900/90 text-rose-800 dark:text-rose-100 border-rose-200/80 dark:border-rose-700/60'
              }`}
          >
            {toast.type === 'success'
              ? <CheckCircle size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
              : <AlertCircle size={16} className="text-rose-600 dark:text-rose-400 shrink-0" />
            }
            <span>{toast.message}</span>
            <button
              onClick={() => onRemove(toast.id)}
              className="ml-auto p-0.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X size={12} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// Custom hook for managing toasts
import { useState, useCallback } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}
