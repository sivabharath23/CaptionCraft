import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Instagram } from 'lucide-react';

const TONE_COLORS = {
  funny:        'from-amber-500 to-orange-500',
  romantic:     'from-rose-500 to-pink-500',
  motivational: 'from-yellow-500 to-amber-500',
  aesthetic:    'from-purple-500 to-violet-500',
  professional: 'from-blue-500 to-cyan-500',
};

export default function CaptionCard({ caption, index, tone }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = caption;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const gradientClass = TONE_COLORS[tone] || TONE_COLORS.aesthetic;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.12, ease: 'easeOut' }}
      className="glass-card p-5 group hover:shadow-2xl hover:shadow-purple-200/50 
                 dark:hover:shadow-purple-900/30 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${gradientClass} 
                           flex items-center justify-center shadow-sm`}>
            <Instagram size={12} className="text-white" />
          </div>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-200 font-mono font-semibold">
            Caption {index + 1}
          </span>
        </div>

        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
            transition-all duration-200
            ${copied
              ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700/50'
              : 'bg-gradient-to-r from-purple-50 to-pink-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-400 border border-purple-200/60 dark:border-slate-700/80 hover:from-purple-100 hover:to-pink-100 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-400 hover:border-purple-300 dark:hover:border-purple-700 shadow-sm hover:shadow-md'
            }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                className="flex items-center gap-1"
              >
                <Check size={11} />
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center gap-1"
              >
                <Copy size={11} />
                Copy
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Caption Text */}
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-100 font-body">
        {caption}
      </p>

      {/* Shimmer hover effect */}
      <motion.div
        className={`mt-3 h-0.5 rounded-full bg-gradient-to-r ${gradientClass} opacity-0 
                    group-hover:opacity-60 transition-opacity duration-300`}
      />
    </motion.div>
  );
}
