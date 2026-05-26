import { useState, useEffect, useCallback } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDatabase } from './hooks/useDatabase';
import { Calendar } from 'lucide-react';

// UI Modules
import { Header } from './modules/common/Header';
import { TaskList } from './modules/todo/TaskList';
import { ScheduleList } from './modules/schedule/ScheduleList';
import { AddModal } from './modules/modal/AddModal';

// Shared
import { QUOTES } from './shared/constants';
import type { AddTab, DockedEdge, WindowState } from './shared/types';
import { cn, getResizeEdge, getResizeCursor } from './renderer/shared/utils';

import './styles/index.css';

// 折叠/展开动画配置：spring 弹性动画，更丝滑
const FOLD_ANIMATION = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 32,
  mass: 0.8,
};

export default function App() {
  // Core states
  const [time, setTime] = useState(new Date());
  const [quote, setQuote] = useState(QUOTES[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addTab, setAddTab] = useState<AddTab>('task');

  // Window states
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(false);
  const [windowState, setWindowState] = useState<WindowState>('normal');
  const [dockedEdge, setDockedEdge] = useState<DockedEdge>('right');

  // Drag/Resize states
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeEdge, setResizeEdge] = useState('');
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, screenX: 0, screenY: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, screenX: 0, screenY: 0 });

  // Database hook
  const {
    isReady,
    isElectron,
    tasks,
    schedules,
    addTask,
    updateTask,
    deleteTask,
    deleteTasks,
    addSchedule,
    deleteSchedule,
    windowControls
  } = useDatabase();

  // Initialize time ticker
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

    if (isElectron) {
      const unsubscribe = windowControls.onWindowStateChange((payload) => {
        setWindowState(payload.state === 'expanded' ? 'normal' : payload.state);
        if (payload.edge) setDockedEdge(payload.edge);
      });
      return () => {
        clearInterval(timer);
        unsubscribe();
      };
    }

    return () => clearInterval(timer);
  }, [isElectron, windowControls]);

  // Date/Time formatting
  const dateString = time.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });
  const timeString = time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const incompleteCount = tasks.filter(t => !t.completed).length;

  // 日程按开始时间排序
  const sortedSchedules = [...schedules].sort((a, b) => a.startTime.localeCompare(b.startTime));

  // 待办按截止时间排序：有截止时间的在前（从近到远），无截止时间的在后
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.deadline && b.deadline) return a.deadline - b.deadline;
    if (a.deadline && !b.deadline) return -1;
    if (!a.deadline && b.deadline) return 1;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  // Task handlers
  const handleToggleTask = useCallback(async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      await updateTask({ ...task, completed: !task.completed });
    }
  }, [tasks, updateTask]);

  const handleUpdateTaskReminder = useCallback(async (id: string, mins: number | undefined) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      await updateTask({ ...task, reminderAdvance: mins });
    }
  }, [tasks, updateTask]);

  // Window control handlers
  const toggleAlwaysOnTop = () => {
    const newValue = !isAlwaysOnTop;
    setIsAlwaysOnTop(newValue);
    windowControls.toggleTopmost(newValue);
  };

  const handleFold = () => windowControls.fold();
  const handleUnfold = () => windowControls.unfold();

  const handleClose = () => {
    if (isElectron) {
      windowControls.close();
    }
  };

  // Mouse event handlers for drag/resize
  const handleMouseDown = (e: ReactMouseEvent) => {
    const target = e.currentTarget as HTMLElement;
    const edge = getResizeEdge(e, target, 10);

    if (edge && isElectron) {
      e.preventDefault();
      setIsResizing(true);
      setResizeEdge(edge);
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        screenX: e.screenX,
        screenY: e.screenY
      });
      windowControls.resizeStart(edge);
      return;
    }

    if ((e.target as HTMLElement).closest('button, input, textarea, [data-no-drag]')) return;

    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      screenX: e.screenX,
      screenY: e.screenY
    });

    if (isElectron) windowControls.dragStart();
  };

  const handleMouseMove = (e: ReactMouseEvent) => {
    const target = e.currentTarget as HTMLElement;

    if (!isDragging && !isResizing) {
      const edge = getResizeEdge(e, target, 10);
      target.style.cursor = getResizeCursor(edge);
      return;
    }

    if (isResizing && isElectron) {
      const deltaX = e.screenX - resizeStart.screenX;
      const deltaY = e.screenY - resizeStart.screenY;
      windowControls.resize(deltaX, deltaY, resizeEdge);
      return;
    }

    if (!isDragging || !isElectron) return;

    const deltaX = e.screenX - dragStart.screenX;
    const deltaY = e.screenY - dragStart.screenY;
    const newX = dragStart.screenX - dragStart.x + deltaX;
    const newY = dragStart.screenY - dragStart.y + deltaY;
    windowControls.setPosition(newX, newY);
  };

  const handleMouseUp = () => {
    if (isResizing && isElectron) windowControls.resizeEnd();
    if (isDragging && isElectron) windowControls.dragEnd();
    setIsResizing(false);
    setIsDragging(false);
  };

  const openAddModal = (tab: AddTab) => {
    setAddTab(tab);
    setShowAddModal(true);
  };

  // Loading state
  if (!isReady) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-slate-500 flex items-center gap-2"
        >
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          加载中...
        </motion.div>
      </div>
    );
  }

  const isFolded = windowState === 'folded';

  return (
    <div
      className="h-full bg-transparent overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 折叠状态 - 窄条 */}
      <AnimatePresence mode="wait">
        {isFolded ? (
          <motion.div
            key="folded"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={FOLD_ANIMATION}
            className="w-full h-full flex items-center justify-start cursor-pointer pl-1"
            onClick={handleUnfold}
            role="button"
            aria-label="展开待办面板"
          >
            <div className="relative flex items-center justify-center w-[18px] h-12 bg-white/80 backdrop-blur-md rounded-full border border-white/50 shadow-md">
              <span className="text-slate-600 text-xs">›</span>
              {incompleteCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border border-white shadow-sm" />
              )}
            </div>
          </motion.div>
        ) : (
          /* 展开状态 - 主窗口 */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={FOLD_ANIMATION}
            className="w-full h-full bg-white/90 backdrop-blur-xl shadow-2xl rounded-[2rem] overflow-hidden flex flex-col z-50 border border-white/40"
          >
            {/* Header */}
            <Header
              dateString={dateString}
              timeString={timeString}
              quote={quote}
              isElectron={isElectron}
              isAlwaysOnTop={isAlwaysOnTop}
              onToggleAlwaysOnTop={toggleAlwaysOnTop}
              onFold={handleFold}
              onClose={handleClose}
            />

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-5 pb-6 pt-1 space-y-4 custom-scrollbar">
              {/* Tasks Section */}
              <TaskList
                tasks={sortedTasks}
                onToggleTask={handleToggleTask}
                onUpdateTaskReminder={handleUpdateTaskReminder}
                onDeleteTasks={deleteTasks}
                onDeleteTask={deleteTask}
                onAddClick={() => openAddModal('task')}
                onQuickAdd={(title) => addTask({ title, importance: 'medium', completed: false })}
              />

              {/* Schedule Section */}
              <ScheduleList
                schedules={sortedSchedules}
                onDeleteSchedule={deleteSchedule}
                onAddClick={() => openAddModal('schedule')}
              />
            </div>

            {/* Add Modal */}
            <AnimatePresence>
              {showAddModal && (
                <AddModal
                  isOpen={showAddModal}
                  onClose={() => setShowAddModal(false)}
                  defaultTab={addTab}
                  onAddTask={addTask}
                  onAddSchedule={addSchedule}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
