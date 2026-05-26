import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Plus, CheckSquare, Trash2, ClipboardList } from 'lucide-react';
import { cn, calculateCompletionRate } from '../../core/types';
import { TaskItem } from './TaskItem';
import type { Task } from '../../core/types';
import { CollapseTransition } from '../common/CollapseTransition';
import { EmptyState } from '../common/EmptyState';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onUpdateTaskReminder: (id: string, mins: number | undefined) => void;
  onDeleteTasks: (ids: string[]) => void;
  onDeleteTask: (id: string) => void;
  onAddClick: () => void;
  onQuickAdd?: (title: string) => void;
}

export function TaskList({
  tasks,
  onToggleTask,
  onUpdateTaskReminder,
  onDeleteTasks,
  onDeleteTask,
  onAddClick,
  onQuickAdd
}: TaskListProps) {
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<string>>(new Set());
  const [quickTitle, setQuickTitle] = useState('');

  const completionRate = calculateCompletionRate(tasks);
  const incompleteCount = tasks.filter(t => !t.completed).length;

  const toggleBatchSelection = (id: string) => {
    const newSet = new Set(selectedTaskIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedTaskIds(newSet);
  };

  const handleDeleteSelected = () => {
    onDeleteTasks(Array.from(selectedTaskIds));
    setSelectedTaskIds(new Set());
    setIsBatchMode(false);
  };

  const handleQuickKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && quickTitle.trim() && onQuickAdd) {
      onQuickAdd(quickTitle.trim());
      setQuickTitle('');
    }
  };

  return (
    <section>
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4 text-blue-500" />
          待办事项
          {incompleteCount > 0 && (
            <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
              {incompleteCount}
            </span>
          )}
        </h3>
        <div className="flex items-center gap-1.5">
          {!isBatchMode && (
            <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded-md mr-1">
              完成度 {completionRate}%
            </span>
          )}
          <button
            onClick={onAddClick}
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors active:scale-90"
            title="添加待办"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setIsBatchMode(!isBatchMode);
              setSelectedTaskIds(new Set());
            }}
            className={cn(
              "p-1.5 rounded-md transition-colors active:scale-90",
              isBatchMode
                ? "bg-blue-100 text-blue-600"
                : "text-slate-400 hover:text-slate-600 hover:bg-slate-100/50"
            )}
            title="批量管理"
          >
            <CheckSquare className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick add input */}
      {onQuickAdd && (
        <div className="mb-3">
          <input
            type="text"
            value={quickTitle}
            onChange={e => setQuickTitle(e.target.value)}
            onKeyDown={handleQuickKeyDown}
            placeholder="输入待办事项，按回车快速创建..."
            className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 shadow-sm transition-all placeholder:text-slate-400"
          />
        </div>
      )}

      {/* Batch actions bar */}
      <CollapseTransition isOpen={isBatchMode} simple>
        <div className="flex items-center justify-between bg-white/60 backdrop-blur-sm p-2 rounded-xl mb-2">
          <span className="text-xs font-medium text-slate-600 ml-2">
            已选 {selectedTaskIds.size} 项
          </span>
          <button
            onClick={handleDeleteSelected}
            disabled={selectedTaskIds.size === 0}
            className="flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
            删除
          </button>
        </div>
      </CollapseTransition>

      {/* Task items */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => isBatchMode ? toggleBatchSelection(task.id) : onToggleTask(task.id)}
              isBatchMode={isBatchMode}
              isSelected={selectedTaskIds.has(task.id)}
              onUpdateReminder={onUpdateTaskReminder}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))}
        </AnimatePresence>
        {tasks.length === 0 && (
          <EmptyState
            icon={<ClipboardList className="w-7 h-7 text-slate-300" />}
            title="还没有任务呢"
            subtitle="在上方输入框敲回车，快速创建第一条待办吧 ✨"
          />
        )}
      </div>
    </section>
  );
}
