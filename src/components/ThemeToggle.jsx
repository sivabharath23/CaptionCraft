import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-14 h-7 rounded-full bg-slate-200 dark:bg-slate-700 
                 border border-slate-300/50 dark:border-slate-600/50
                 focus:outline-none focus:ring-2 focus:ring-purple-400/50 
                 transition-colors duration-300"
      aria-label="Toggle theme"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        className="absolute top-0.5 w-6 h-6 rounded-full bg-white dark:bg-slate-900 
                   shadow-md flex items-center justify-center"
        style={{ left: isDark ? '29px' : '2px' }}
      >
        {isDark
          ? <Moon size={12} className="text-purple-400" />
          : <Sun size={12} className="text-amber-500" />
        }
      </motion.div>
    </motion.button>
  );
}
