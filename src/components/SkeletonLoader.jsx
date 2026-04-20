import { motion } from 'framer-motion';

function SkeletonLine({ width = 'w-full', height = 'h-3' }) {
  return (
    <div className={`${width} ${height} rounded-full shimmer-skeleton`} />
  );
}

function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="glass-card p-5 space-y-3"
    >
      <div className="flex items-center justify-between">
        <SkeletonLine width="w-20" height="h-4" />
        <SkeletonLine width="w-16" height="h-6" />
      </div>
      <div className="space-y-2 pt-1">
        <SkeletonLine width="w-full" />
        <SkeletonLine width="w-5/6" />
        <SkeletonLine width="w-4/6" />
      </div>
      <div className="flex gap-2 pt-1">
        {[1, 2, 3, 4].map(i => (
          <SkeletonLine key={i} width="w-16" height="h-5" />
        ))}
      </div>
    </motion.div>
  );
}

export default function SkeletonLoader() {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-between"
      >
        <SkeletonLine width="w-36" height="h-5" />
        <SkeletonLine width="w-24" height="h-8" />
      </motion.div>
      {[0, 0.1, 0.2].map((delay, i) => (
        <SkeletonCard key={i} delay={delay} />
      ))}
    </div>
  );
}
