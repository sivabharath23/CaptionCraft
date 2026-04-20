import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Sparkles } from 'lucide-react';
import CaptionForm from './components/CaptionForm';
import CaptionResults from './components/CaptionResults';
import SkeletonLoader from './components/SkeletonLoader';
import HistoryPanel from './components/HistoryPanel';
import ThemeToggle from './components/ThemeToggle';
import { Toast, useToast } from './components/Toast';
import { useTheme } from './hooks/useTheme';
import { useHistory } from './hooks/useHistory';
import { generateCaptions } from './services/captionApi';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { history, addToHistory, clearHistory } = useHistory();
  const { toasts, addToast, removeToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null); // { captions, topic, tone }
  const [error, setError] = useState(null);

  // Core generation logic — reusable for first gen & regenerate
  const handleGenerate = useCallback(async (topic, tone) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await generateCaptions(topic, tone);
      setResults({ captions: data.captions, topic: data.topic, tone: data.tone });
      addToHistory({ captions: data.captions, topic: data.topic, tone: data.tone });
      addToast('Captions generated successfully!', 'success');
    } catch (err) {
      setError(err.message);
      addToast(err.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [addToHistory, addToast]);

  // Regenerate with same params
  const handleRegenerate = useCallback(() => {
    if (results) handleGenerate(results.topic, results.tone);
  }, [results, handleGenerate]);

  // Restore a history entry
  const handleRestore = useCallback((entry) => {
    setResults(entry);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/30 
                    dark:from-slate-950 dark:via-purple-950/20 dark:to-slate-900 
                    transition-colors duration-500">

      {/* Background decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-purple-200/30 dark:bg-purple-900/20 
                        rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-24 w-80 h-80 bg-pink-200/30 dark:bg-pink-900/20 
                        rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        w-64 h-64 bg-violet-200/20 dark:bg-violet-900/10 
                        rounded-full blur-3xl animate-float" style={{ animationDelay: '-1.5s' }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between px-6 py-5 max-w-2xl mx-auto w-full"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 
                            flex items-center justify-center shadow-md shadow-purple-300/40">
              <Instagram size={16} className="text-white" />
            </div>
            <span className="font-display font-semibold text-slate-800 dark:text-slate-100 text-lg tracking-tight">
              CaptionCraft
            </span>
          </div>

          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </motion.header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center px-4 pb-12">
          <div className="w-full max-w-2xl space-y-6">

            {/* Hero Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-6 space-y-3"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium font-mono
                                 bg-purple-100 dark:bg-purple-900/50 
                                 text-purple-700 dark:text-purple-200
                                 border border-purple-200/60 dark:border-purple-700/60">
                  ✦ AI-Powered
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-semibold leading-tight">
                <span className="text-slate-900 dark:text-slate-50">Craft the perfect </span>
                <span className="gradient-text italic">Instagram caption</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-base font-body max-w-md mx-auto">
                Generate 3 unique, engagement-ready captions in seconds — with the right tone, 
                emojis, and hashtags built in.
              </p>
            </motion.div>

            {/* Form */}
            <CaptionForm onGenerate={handleGenerate} isLoading={isLoading} />

            {/* Results / Skeleton */}
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <SkeletonLoader />
                </motion.div>
              )}
              {!isLoading && results && (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <CaptionResults
                    captions={results.captions}
                    topic={results.topic}
                    tone={results.tone}
                    onRegenerate={handleRegenerate}
                    isLoading={isLoading}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* History Panel */}
            <HistoryPanel
              history={history}
              onClear={clearHistory}
              onRestore={handleRestore}
            />

            {/* Feature Pills */}
            {!results && !isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap justify-center gap-2 pt-2"
              >
                {['3 Variations', 'Emoji-Rich', 'Hashtags Included', 'Copy with 1-click', 'History Saved'].map(f => (
                  <span key={f} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs
                                           bg-white/60 dark:bg-slate-800/60 
                                           text-slate-500 dark:text-slate-400
                                           border border-slate-200/60 dark:border-slate-700/60
                                           backdrop-blur-sm">
                    <Sparkles size={10} className="text-purple-400" />
                    {f}
                  </span>
                ))}
              </motion.div>
            )}
          </div>
        </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center py-4 text-xs text-slate-500 dark:text-slate-400"
        >
          Built with Gemini · CaptionCraft 2026
        </motion.footer>
      </div>

      {/* Toast Notifications */}
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
