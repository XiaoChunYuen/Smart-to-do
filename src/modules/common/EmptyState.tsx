import { motion } from 'framer-motion';
import type { FC, ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
}

export const EmptyState: FC<EmptyStateProps> = ({ icon, title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-8 text-center"
    >
      {/* Floating icon */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-3"
      >
        {icon}
      </motion.div>

      <p className="text-sm font-semibold text-slate-500 mb-1">{title}</p>
      <p className="text-[11px] text-slate-400 leading-relaxed max-w-[200px]">{subtitle}</p>
    </motion.div>
  );
};
