import { useState } from 'react';
import { MapPin, CalendarDays, User } from 'lucide-react';
import { cn, SCHEDULE_COLORS, WEEK_DAYS } from '../../core/types';
import { EmptyState } from '../common/EmptyState';
import type { ScheduleItem } from '../../core/types';

interface SchedulePreviewProps {
  schedules: ScheduleItem[];
  year: number;
  month: number;
  day: number;
  todayIndex: number;
  currentDayNum: number;
}

export function SchedulePreview({
  schedules,
  year,
  month,
  day,
  todayIndex,
  currentDayNum
}: SchedulePreviewProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(todayIndex);

  const filteredSchedules = schedules
    .filter(s => s.dayOfWeek === selectedDayIndex || s.dayOfWeek == null)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const selectedDayNum = currentDayNum - todayIndex + selectedDayIndex;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          {year}/{month}/{selectedDayNum > 0 && selectedDayNum <= 31 ? selectedDayNum : day}
        </h2>
        <p className="text-sm text-slate-500 mt-1 font-medium">
          {selectedDayIndex === todayIndex ? '今日日程' : `周${WEEK_DAYS[selectedDayIndex]}课程`}
        </p>
      </div>

      {/* Week Calendar Strip */}
      <div className="flex justify-between items-center px-1 mb-6">
        {WEEK_DAYS.map((dayName, index) => {
          const isToday = index === todayIndex;
          const isSelected = index === selectedDayIndex;
          const dayNum = currentDayNum - todayIndex + index;
          const hasSchedule = schedules.some(s => s.dayOfWeek === index);

          return (
            <button
              key={dayName}
              onClick={() => setSelectedDayIndex(index)}
              className="flex flex-col items-center gap-2"
            >
              <span className={cn("text-xs font-medium", isSelected ? "text-blue-600" : "text-slate-400")}>
                {dayName}
              </span>
              <div className={cn(
                "w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold transition-all relative",
                isSelected
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : isToday
                    ? "bg-blue-100 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100"
              )}>
                {dayNum > 0 && dayNum <= 31 ? dayNum : ''}
                {hasSchedule && !isSelected && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-orange-400 rounded-full" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Colorful Schedule List Preview */}
      <div className="space-y-4">
        {filteredSchedules.map((item, index) => (
          <div key={item.id} className="flex gap-4 relative">
            {/* Time Column */}
            <div className="w-10 shrink-0 flex flex-col pt-2">
              <span className="text-base font-bold text-slate-800 leading-none">
                {item.period || index * 2 + 1}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 leading-tight">{item.startTime}</span>
              <span className="text-[10px] text-slate-400 leading-tight">{item.endTime}</span>
            </div>

            {/* Course Card */}
            <div className={cn(
              "flex-1 rounded-2xl p-4 shadow-sm transition-transform hover:scale-[1.02]",
              item.colorClass || SCHEDULE_COLORS[index % SCHEDULE_COLORS.length]
            )}>
              <h4 className="font-bold text-sm mb-1">{item.title}</h4>
              {item.teacher && (
                <p className="text-xs opacity-80 font-medium flex items-center gap-1 mb-1">
                  <User className="w-3 h-3" />
                  {item.teacher}
                </p>
              )}
              <p className="text-xs opacity-80 font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {item.location}
              </p>
            </div>

            {/* Dashed line connecting to next item */}
            {index < filteredSchedules.length - 1 && (
              <div className="absolute -bottom-2 left-14 right-0 border-b border-dashed border-slate-200"></div>
            )}
          </div>
        ))}
        {filteredSchedules.length === 0 && (
          <EmptyState
            icon={<CalendarDays className="w-7 h-7 text-slate-300" />}
            title={`周${WEEK_DAYS[selectedDayIndex]}暂无课程`}
            subtitle="该日没有识别到课程安排"
          />
        )}
      </div>
    </div>
  );
}
