import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  key?: string | number;
}

export default function Card({ children, className = '', title, subtitle, icon }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-white dark:bg-slate-900 rounded-[24px] shadow-premium hover:shadow-premium-xl border border-slate-100 dark:border-slate-800/60 p-6 transition-all duration-300 ${className}`}
    >
      {(title || icon) && (
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-1">
            {title && <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{subtitle}</p>}
          </div>
          {icon && (
            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-slate-100/50 dark:border-slate-700/50 shrink-0">
              {icon}
            </div>
          )}
        </div>
      )}
      <div className="text-slate-600 dark:text-slate-350">{children}</div>
    </motion.div>
  );
}
