import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const TONE_EMOJI = {
  funny: '😄',
  romantic: '💕',
  motivational: '⚡',
  aesthetic: '🎨',
  professional: '💼',
};

export default function HistoryPanel({ history, onClear, onRestore }) {
  const [isOpen, setIsOpen] = useState(false);

  if (history.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card overflow-hidden"
    >
      {/* Toggle Header */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full flex items-center justify-between p-4 hover:bg-purple-50/40 
                   dark:hover:bg-slate-800/30 transition-colors duration-200"
      >
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-purple-500" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Recent Generations
          </span>
          <span className="px-1.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/50 
                           text-purple-700 dark:text-purple-200 text-xs font-mono font-semibold">
            {history.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onClear(); }}
            className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 
                       dark:hover:bg-rose-900/20 transition-all duration-200"
            title="Clear history"
          >
            <Trash2 size={13} />
          </button>
          {isOpen ? <ChevronUp size={14} className="text-slate-400" />
                  : <ChevronDown size={14} className="text-slate-400" />}
        </div>
      </button>

      {/* History Items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-purple-200/40 dark:border-slate-700/50"
          >
            <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
              {history.map((item, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => onRestore(item)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="w-full flex items-center justify-between p-3 rounded-xl text-left
                             bg-gradient-to-r from-purple-50/70 to-pink-50/50 dark:bg-slate-800/50 
                             border border-purple-200/40 dark:border-slate-700/50
                             hover:border-purple-300/80 dark:hover:border-purple-600/50
                             hover:bg-gradient-to-r hover:from-purple-100/80 hover:to-pink-100/60 dark:hover:bg-purple-900/20
                             transition-all duration-200 group shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base">{TONE_EMOJI[item.tone] || '✨'}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-100 truncate">
                        {item.topic}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                        {item.tone} · {item.captions.length} captions
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-purple-500 opacity-0 group-hover:opacity-100 
                                   transition-opacity ml-2 shrink-0">
                    Restore →
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
