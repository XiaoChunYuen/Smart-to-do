import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/src/renderer/shared/utils';
import { TaskForm } from '@/src/renderer/features/add-modal/components/TaskForm';
import { ScheduleForm } from '@/src/renderer/features/add-modal/components/ScheduleForm';
import type { ScheduleItem, Task, Importance } from '@/src/shared/types';

interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab: 'task' | 'schedule';
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onAddSchedule: (schedule: Omit<ScheduleItem, 'id'>) => void;
}

export function AddModal({
  isOpen, onClose, defaultTab, onAddTask, onAddSchedule
}: AddModalProps) {
  const [activeTab, setActiveTab] = useState<'task' | 'schedule'>(defaultTab);

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDate, setTaskDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [taskTime, setTaskTime] = useState('');
  const [taskImportance, setTaskImportance] = useState<Importance>('medium');

  // Schedule form state
  const [scheduleTitle, setScheduleTitle] = useState('');
  const [scheduleStart, setScheduleStart] = useState('');
  const [scheduleEnd, setScheduleEnd] = useState('');
  const [scheduleLocation, setScheduleLocation] = useState('');

  const handleAddTask = () => {
    if (!taskTitle) return;
    let deadline: number | undefined = undefined;
    if (taskDate) {
      const dateStr = taskDate;
      const d = new Date(dateStr + 'T00:00:00');
      if (taskTime) {
        const [hours, minutes] = taskTime.split(':');
        d.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
      } else {
        d.setHours(23, 59, 59, 999);
      }
      deadline = Math.floor(d.getTime() / 1000);
    }
    onAddTask({
      title: taskTitle,
      deadline,
      importance: taskImportance,
      completed: false
    });
    handleClose();
  };

  const handleAddSchedule = () => {
    if (!scheduleTitle || !scheduleStart || !scheduleEnd) return;
    onAddSchedule({
      title: scheduleTitle,
      startTime: scheduleStart,
      endTime: scheduleEnd,
      location: scheduleLocation || '未定',
    });
    handleClose();
  };

  const handleClose = () => {
    onClose();
    setTaskTitle('');
    setTaskDate(new Date().toISOString().split('T')[0]);
    setTaskTime('');
    setTaskImportance('medium');
    setScheduleTitle('');
    setScheduleStart('');
    setScheduleEnd('');
    setScheduleLocation('');
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-black/15 backdrop-blur-sm z-40"
        onClick={handleClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        transition={{ type: 'spring', bounce: 0.08, duration: 0.45 }}
        className="absolute inset-0 bg-white z-50 flex flex-col overflow-hidden"
      >
        <div className="relative z-10 flex flex-col h-full">
          {/* Header & Tabs */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 28 }}
            className="p-4 flex justify-between items-center shrink-0 relative"
          >
            <button
              onClick={handleClose}
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors absolute left-4 z-10 active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex bg-slate-200/50 p-1 rounded-full w-[220px] mx-auto relative z-0">
              <button
                onClick={() => setActiveTab('schedule')}
                className={cn(
                  "flex-1 py-2 rounded-full text-sm font-bold transition-all active:scale-95",
                  activeTab === 'schedule'
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                日程安排
              </button>
              <button
                onClick={() => setActiveTab('task')}
                className={cn(
                  "flex-1 py-2 rounded-full text-sm font-bold transition-all",
                  activeTab === 'task'
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                待办事项
              </button>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, type: 'spring', stiffness: 350, damping: 30 }}
            className="flex-1 overflow-y-auto custom-scrollbar"
          >
            {activeTab === 'schedule' ? (
              <ScheduleForm
                title={scheduleTitle}
                setTitle={setScheduleTitle}
                start={scheduleStart}
                setStart={setScheduleStart}
                end={scheduleEnd}
                setEnd={setScheduleEnd}
                location={scheduleLocation}
                setLocation={setScheduleLocation}
                onSubmit={handleAddSchedule}
              />
            ) : (
              <TaskForm
                title={taskTitle}
                setTitle={setTaskTitle}
                date={taskDate}
                setDate={setTaskDate}
                time={taskTime}
                setTime={setTaskTime}
                importance={taskImportance}
                setImportance={setTaskImportance}
                onSubmit={handleAddTask}
              />
            )}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
