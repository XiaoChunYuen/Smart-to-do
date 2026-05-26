import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Plus, CalendarDays } from 'lucide-react';
import { ScheduleItem } from './ScheduleItem';
import { EmptyState } from '../common/EmptyState';
import type { ScheduleItem as ScheduleItemType } from '../../core/types';

interface ScheduleListProps {
  schedules: ScheduleItemType[];
  onDeleteSchedule: (id: string) => void;
  onAddClick: () => void;
}

export function ScheduleList({ schedules, onDeleteSchedule, onAddClick }: ScheduleListProps) {
  return (
    <section>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-orange-500" />
          日程安排
          {schedules.length > 0 && (
            <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full">
              {schedules.length}
            </span>
          )}
        </h3>
        <button
          onClick={onAddClick}
          className="p-1.5 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors active:scale-90"
          title="添加日程"
          aria-label="添加日程"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {schedules.map((item, index) => (
            <ScheduleItem key={item.id} item={item} index={index} onDelete={() => onDeleteSchedule(item.id)} />
          ))}
        </AnimatePresence>
        {schedules.length === 0 && (
          <EmptyState
            icon={<CalendarDays className="w-7 h-7 text-slate-300" />}
            title="暂无日程安排"
            subtitle="添加一件事，让时间更有意义 🌱"
          />
        )}
      </div>
    </section>
  );
}
