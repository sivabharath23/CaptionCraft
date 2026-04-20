import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Hash, Smile, Briefcase, Heart, Zap, Palette, RefreshCw } from 'lucide-react';

const TONES = [
  { value: 'funny',        label: 'Funny',         icon: Smile,    color: 'from-amber-400 to-orange-400' },
  { value: 'romantic',     label: 'Romantic',       icon: Heart,    color: 'from-rose-400 to-pink-400' },
  { value: 'motivational', label: 'Motivational',   icon: Zap,      color: 'from-yellow-400 to-amber-400' },
  { value: 'aesthetic',    label: 'Aesthetic',      icon: Palette,  color: 'from-purple-400 to-violet-400' },
  { value: 'professional', label: 'Professional',   icon: Briefcase,color: 'from-blue-400 to-cyan-400' },
];

export default function CaptionForm({ onGenerate, isLoading }) {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('aesthetic');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim() || isLoading) return;
    onGenerate(topic.trim(), tone);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6 md:p-8 space-y-6"
    >
      {/* Topic Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <Hash size={14} className="text-purple-500" />
          Topic or Theme
        </label>
        <div className="relative">
          <input
            type="text"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder="e.g. sunset hike, morning coffee, new beginnings..."
            maxLength={200}
            className="input-field pr-16"
            disabled={isLoading}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            {topic.length}/200
          </span>
        </div>
      </div>

      {/* Tone Selector */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <Sparkles size={14} className="text-purple-500" />
          Caption Tone
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {TONES.map(({ value, label, icon: Icon, color }) => {
            const isSelected = tone === value;
            return (
              <motion.button
                key={value}
                type="button"
                onClick={() => setTone(value)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex flex-col items-center gap-1.5 p-3 rounded-xl text-xs font-medium
                  border transition-all duration-200 cursor-pointer
                  ${isSelected
                    ? 'border-transparent text-white shadow-lg'
                    : 'border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-800/70 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-white/95 dark:hover:bg-slate-800/90'
                  }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="tone-bg"
                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${color}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={16} className="relative z-10" />
                <span className="relative z-10">{label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={!topic.trim() || isLoading}
        whileHover={!isLoading && topic.trim() ? { scale: 1.02 } : {}}
        whileTap={!isLoading && topic.trim() ? { scale: 0.98 } : {}}
        className="btn-primary w-full flex items-center justify-center gap-3 text-sm"
      >
        {isLoading ? (
          <>
            <RefreshCw size={16} className="animate-spin" />
            Crafting your captions...
          </>
        ) : (
          <>
            <Sparkles size={16} />
            Generate Captions
          </>
        )}
      </motion.button>
    </motion.form>
  );
}
