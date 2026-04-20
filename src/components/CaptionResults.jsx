import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Copy, Check, Layers } from 'lucide-react';
import CaptionCard from './CaptionCard';

export default function CaptionResults({ captions, tone, topic, onRegenerate, isLoading }) {
  const [allCopied, setAllCopied] = useState(false);

  const handleCopyAll = async () => {
    const text = captions.map((c, i) => `Caption ${i + 1}:\n${c}`).join('\n\n---\n\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-purple-500" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            3 captions for{' '}
            <span className="text-purple-600 dark:text-purple-300 font-semibold">
              "{topic}"
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Copy All Button */}
          <motion.button
            onClick={handleCopyAll}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              border transition-all duration-200
              ${allCopied
                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700 shadow-sm'
                : 'bg-gradient-to-r from-purple-50 to-pink-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-400 border-purple-200/60 dark:border-slate-700/80 hover:from-purple-100 hover:to-pink-100 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-700 dark:hover:text-purple-400 shadow-sm hover:shadow-md'
              }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {allCopied ? (
                <motion.span key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="flex items-center gap-1">
                  <Check size={11} /> All Copied!
                </motion.span>
              ) : (
                <motion.span key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="flex items-center gap-1">
                  <Copy size={11} /> Copy All
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Regenerate Button */}
          <motion.button
            onClick={onRegenerate}
            disabled={isLoading}
            whileHover={!isLoading ? { scale: 1.03 } : {}}
            whileTap={!isLoading ? { scale: 0.97 } : {}}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              bg-gradient-to-r from-purple-100 to-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300
              border border-purple-300/60 dark:border-purple-700/50
              hover:from-purple-200 hover:to-purple-100 dark:hover:bg-purple-800/40 transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
          >
            <RefreshCw size={11} className={isLoading ? 'animate-spin' : ''} />
            Regenerate
          </motion.button>
        </div>
      </div>

      {/* Caption Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={captions.join('-').slice(0, 30)}
          className="space-y-3"
        >
          {captions.map((caption, i) => (
            <CaptionCard key={i} caption={caption} index={i} tone={tone} />
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
