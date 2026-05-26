import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Bell, Clock, Trash2 } from 'lucide-react';
import { cn, formatReminderTime, getCountdown, IMPORTANCE_CONFIG, REMINDER_OPTIONS } from '../../core/types';
import type { TaskItemProps } from '../../core/types';
import { CollapseTransition } from '../common/CollapseTransition';

export const TaskItem = React.memo(function TaskItem({
  task,
  onToggle,
  isBatchMode,
  isSelected,
  onUpdateReminder,
  onDelete
}: TaskItemProps) {
  const [showReminder, setShowReminder] = useState(false);

  // Memoized handlers to prevent unnecessary re-renders
  const handleToggleClick = useCallback(() => {
    onToggle();
  }, [onToggle]);

  const handleReminderClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setShowReminder(prev => !prev);
  }, []);

  const handleSetReminder = useCallback((e: React.MouseEvent, mins: number) => {
    e.stopPropagation();
    onUpdateReminder(task.id, mins);
    setShowReminder(false);
  }, [onUpdateReminder, task.id]);

  const handleCancelReminder = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateReminder(task.id, undefined);
    setShowReminder(false);
  }, [onUpdateReminder, task.id]);

  const handleDeleteClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  }, [onDelete]);

  const hasDeadline = task.deadline !== undefined && task.deadline > 0;
  const deadlineDate = hasDeadline ? new Date(task.deadline! * 1000) : null;
  const countdown = deadlineDate ? getCountdown(deadlineDate) : null;
  const importanceStyle = IMPORTANCE_CONFIG[task.importance];

  // 日期标签：今天/明天/昨天/具体日期
  let dateLabel = '';
  if (deadlineDate) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const taskDay = new Date(deadlineDate.getFullYear(), deadlineDate.getMonth(), deadlineDate.getDate());
    const dayDiff = Math.round((taskDay.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
    if (dayDiff === 0) dateLabel = '今天';
    else if (dayDiff === 1) dateLabel = '明天';
    else if (dayDiff === -1) dateLabel = '昨天';
    else dateLabel = `${deadlineDate.getMonth() + 1}月${deadlineDate.getDate()}日`;
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: task.completed ? 0.55 : 1,
        scale: task.completed ? 0.97 : 1,
        x: task.completed ? -4 : 0,
      }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        "group relative p-4 rounded-[1.25rem] cursor-pointer overflow-hidden",
        task.completed ? "bg-slate-50/80" : "bg-white shadow-sm hover:shadow-md",
        isSelected && "ring-2 ring-blue-500"
      )}
      onClick={handleToggleClick}
      role="listitem"
      aria-label={`${task.completed ? '已完成' : '未完成'}任务: ${task.title}`}
    >
      <div className="flex items-center gap-3 relative z-10">
        {/* Checkbox / Selection indicator */}
        <div className="shrink-0">
          {isBatchMode ? (
            <div className={cn(
              "w-5 h-5 rounded border flex items-center justify-center transition-colors",
              isSelected ? "bg-blue-500 border-blue-500" : "border-slate-300 bg-white"
            )}>
              {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
            </div>
          ) : (
            task.completed ? (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
              </motion.div>
            ) : (
              <Circle className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" aria-hidden="true" />
            )
          )}
        </div>

        {/* Task info */}
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-sm font-semibold truncate transition-colors duration-300",
            task.completed ? "text-slate-400" : "text-slate-800"
          )}>
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {hasDeadline && deadlineDate && (
              <p className="text-[11px] text-slate-500">
                {dateLabel} {deadlineDate.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
            {task.reminderAdvance && !task.completed && (
              <span className="text-[10px] text-blue-500 flex items-center gap-0.5 bg-blue-50 px-1.5 py-0.5 rounded">
                <Bell className="w-3 h-3" aria-hidden="true" />
                提前 {formatReminderTime(task.reminderAdvance)}
              </span>
            )}
            {!task.completed && countdown && (
              <span className="text-[10px] font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">
                {countdown}
              </span>
            )}
          </div>
        </div>

        {/* Reminder button */}
        {!isBatchMode && !task.completed && (
          <button
            onClick={handleReminderClick}
            className="p-1.5 text-slate-300 hover:text-blue-500 transition-colors rounded-full hover:bg-blue-50 active:scale-90"
            title="设置提醒"
            aria-label="设置提醒时间"
            aria-expanded={showReminder}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        {/* Importance indicator */}
        <div className={cn("w-2 h-2 rounded-full", importanceStyle.color)} aria-hidden="true" />

        {/* Delete button - hover only */}
        {!isBatchMode && onDelete && (
          <button
            onClick={handleDeleteClick}
            className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100 active:scale-90"
            title="删除"
            aria-label="删除任务"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Reminder dropdown - 使用400ms丝滑折叠动画 */}
      <CollapseTransition isOpen={showReminder} simple>
        <div className="pt-3 pb-1 flex flex-wrap gap-1.5">
          {REMINDER_OPTIONS.map(mins => (
            <button
              key={mins}
              onClick={(e) => handleSetReminder(e, mins)}
              className={cn(
                "text-[10px] px-2 py-1 rounded-md transition-colors",
                task.reminderAdvance === mins
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
              aria-label={`提前${formatReminderTime(mins)}提醒`}
            >
              提前 {formatReminderTime(mins)}
            </button>
          ))}
          {task.reminderAdvance && (
            <button
              onClick={handleCancelReminder}
              className="text-[10px] px-2 py-1 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              aria-label="取消提醒"
            >
              取消提醒
            </button>
          )}
        </div>
      </CollapseTransition>

      {/* Strikethrough animation */}
      {!isBatchMode && (
        <motion.div
          initial={false}
          animate={{ width: task.completed ? 'calc(100% - 3rem)' : '0%' }}
          className="absolute top-1/2 left-10 h-[2px] bg-slate-300 z-20 pointer-events-none rounded-full"
          style={{ translateY: '-50%' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
});
