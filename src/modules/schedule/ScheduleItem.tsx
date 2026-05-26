import { motion } from 'framer-motion';
import { MapPin, Trash2 } from 'lucide-react';
import type { FC } from 'react';
import type { ScheduleItem as ScheduleItemType } from '../../core/types';
import { cn, SCHEDULE_COLORS } from '../../core/types';

interface ScheduleItemProps {
  item: ScheduleItemType;
  index: number;
  onDelete?: (id: string) => void;
}

export const ScheduleItem: FC<ScheduleItemProps> = ({ item, index, onDelete }) => {
  const colorClass = item.colorClass || SCHEDULE_COLORS[index % SCHEDULE_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "flex items-center gap-3 p-3.5 rounded-[1.25rem] shadow-sm hover:shadow-md transition-shadow cursor-pointer group",
        colorClass
      )}
    >
      {/* Time block */}
      <div className="shrink-0 flex flex-col w-16">
        <div className="flex items-center gap-1">
          <span className="text-[9px] font-bold bg-white/60 rounded px-1 py-0.5 leading-none">始</span>
          <span className="text-sm font-black leading-none">{item.startTime}</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-[9px] font-bold bg-black/5 rounded px-1 py-0.5 leading-none">终</span>
          <span className="text-[11px] font-semibold opacity-60 leading-none">{item.endTime}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-current opacity-15" />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate">{item.title}</p>

        <p className="text-[10px] flex items-center gap-1 opacity-70 mt-0.5 font-medium">
          <MapPin className="w-3 h-3" />
          {item.location}
        </p>
      </div>

      {/* Delete button - hover only */}
      {onDelete && (
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-1.5 text-current opacity-40 hover:text-red-500 hover:bg-red-50/50 rounded-full transition-all opacity-0 group-hover:opacity-100 shrink-0 active:scale-90"
          title="删除"
          aria-label="删除日程"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  );
};
