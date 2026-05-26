import { Pin, Minus, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../core/types';

interface HeaderProps {
  dateString: string;
  timeString: string;
  quote: string;
  isElectron: boolean;
  isAlwaysOnTop: boolean;
  onToggleAlwaysOnTop: () => void;
  onFold: () => void;
  onClose: () => void;
}

export function Header({
  dateString,
  timeString,
  quote,
  isElectron,
  isAlwaysOnTop,
  onToggleAlwaysOnTop,
  onFold,
  onClose
}: HeaderProps) {
  return (
    <div className="p-5 pb-3 shrink-0">
      {/* Top bar: date + controls */}
      <div className="flex justify-between items-start mb-1">
        <span className="text-[11px] font-semibold text-slate-400 tracking-wide uppercase">
          {dateString}
        </span>
        <div className="flex gap-1">
          {isElectron && (
            <>
              <button
                onClick={onToggleAlwaysOnTop}
                className={cn(
                  "p-1.5 rounded-lg transition-colors active:scale-90",
                  isAlwaysOnTop
                    ? "bg-blue-100 text-blue-600"
                    : "bg-slate-100/50 hover:bg-slate-200/50 text-slate-400"
                )}
                title={isAlwaysOnTop ? "取消置顶" : "窗口置顶"}
                aria-label={isAlwaysOnTop ? "取消置顶" : "窗口置顶"}
                aria-pressed={isAlwaysOnTop}
              >
                <Pin className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                onClick={onFold}
                className="p-1.5 bg-slate-100/50 hover:bg-slate-200/50 rounded-lg text-slate-400 transition-colors"
                title="折叠到侧边"
                aria-label="折叠到侧边"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-100/50 hover:bg-red-100/50 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
            title="关闭"
            aria-label="关闭窗口"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Big time */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative"
      >
        <h1 className="text-5xl font-black tracking-tighter leading-none bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
          {timeString}
        </h1>
      </motion.div>

      {/* Quote - minimal */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-2.5 text-[11px] text-slate-400 leading-relaxed italic"
      >
        {quote}
      </motion.p>
    </div>
  );
}
