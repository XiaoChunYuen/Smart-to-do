import type { ReactNode } from 'react';
import { Zap, AlertCircle, Coffee, Calendar as CalIcon, Clock } from 'lucide-react';
import { cn } from '@/src/renderer/shared/utils';
import type { Importance } from '@/src/shared/types';

interface TaskFormProps {
  title: string;
  setTitle: (v: string) => void;
  date: string;
  setDate: (v: string) => void;
  time: string;
  setTime: (v: string) => void;
  importance: Importance;
  setImportance: (v: Importance) => void;
  onSubmit: () => void;
}

const IMPORTANCE_META: { level: Importance; label: string; icon: ReactNode; activeClass: string; shadowClass: string }[] = [
  { level: 'high', label: '高', icon: <Zap className="w-3.5 h-3.5" />, activeClass: 'bg-red-500 text-white border-red-500', shadowClass: 'shadow-red-500/30' },
  { level: 'medium', label: '中', icon: <AlertCircle className="w-3.5 h-3.5" />, activeClass: 'bg-orange-500 text-white border-orange-500', shadowClass: 'shadow-orange-500/30' },
  { level: 'low', label: '低', icon: <Coffee className="w-3.5 h-3.5" />, activeClass: 'bg-blue-500 text-white border-blue-500', shadowClass: 'shadow-blue-500/30' },
];

export function TaskForm({ title, setTitle, date, setDate, time, setTime, importance, setImportance, onSubmit }: TaskFormProps) {
  return (
    <div className="p-5 flex-1">
      <div className="bg-white rounded-3xl p-6 shadow-sm space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">标题</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all"
            placeholder="例如：完成数学建模作业"
          />
        </div>

        {/* Date + Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">日期 (选填)</label>
            <div className="relative">
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute"
              />
              <CalIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">时间 (选填)</label>
            <div className="relative">
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute"
              />
              <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Importance */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">优先级</label>
          <div className="flex gap-2">
            {IMPORTANCE_META.map(({ level, label, icon, activeClass, shadowClass }) => (
              <button
                key={level}
                onClick={() => setImportance(level)}
                className={cn(
                  "flex-1 py-3 rounded-2xl text-xs font-bold transition-all shadow-sm border flex items-center justify-center gap-1.5 active:scale-95",
                  importance === level
                    ? `${activeClass} ${shadowClass}`
                    : "bg-white text-slate-600 border-slate-100 hover:bg-slate-50"
                )}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={onSubmit}
          disabled={!title}
          className="w-full mt-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          保存待办
        </button>
      </div>
    </div>
  );
}
