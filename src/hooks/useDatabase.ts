import { useEffect, useCallback, useMemo } from 'react';
import { useTaskStore, useScheduleStore } from '../renderer/app/stores';
import { isElectron } from '../renderer/app/lib/storage-adapter';
import type { Task, ScheduleItem } from '../shared/types';

export type { Task, ScheduleItem };

/**
 * useDatabase 兼容层 Hook
 * 内部已迁移至 Zustand stores，保持原有接口不变
 * 新代码建议直接使用 useTaskStore / useScheduleStore
 */
export function useDatabase() {
  const taskStore = useTaskStore();
  const scheduleStore = useScheduleStore();

  // 初始化
  useEffect(() => {
    if (!taskStore.isReady) taskStore.init();
    if (!scheduleStore.isReady) scheduleStore.init();
  }, []);

  const isReady = taskStore.isReady && scheduleStore.isReady;

  // 数据导出
  const exportData = useCallback(async () => {
    if (isElectron) {
      return window.electronAPI.db.export();
    }
    return {
      tasks: taskStore.tasks,
      schedules: scheduleStore.schedules,
    };
  }, [taskStore.tasks, scheduleStore.schedules]);

  // 数据导入
  const importData = useCallback(async (data: { tasks: Task[]; schedules: ScheduleItem[] }) => {
    if (isElectron) {
      await window.electronAPI.db.import(data);
      await taskStore.load();
      await scheduleStore.load();
    } else {
      localStorage.setItem('smart-todo-tasks', JSON.stringify(data.tasks));
      localStorage.setItem('smart-todo-schedules', JSON.stringify(data.schedules));
      await taskStore.load();
      await scheduleStore.load();
    }
  }, [taskStore, scheduleStore]);

  // 通知
  const showNotification = useCallback((title: string, body: string) => {
    if (isElectron) {
      window.electronAPI.showNotification(title, body);
    } else {
      if (Notification.permission === 'granted') {
        new Notification(title, { body });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            new Notification(title, { body });
          }
        });
      }
    }
  }, []);

  // 窗口控制
  const windowControls = useMemo(() => ({
    minimize: () => {
      if (isElectron) window.electronAPI.window.minimize();
    },
    close: () => {
      if (isElectron) window.electronAPI.window.close();
    },
    toggleTopmost: (alwaysOnTop: boolean) => {
      if (isElectron) window.electronAPI.window.toggleTopmost(alwaysOnTop);
    },
    fold: () => {
      if (isElectron) window.electronAPI.window.fold();
    },
    unfold: () => {
      if (isElectron) window.electronAPI.window.unfold();
    },
    setPosition: (x: number, y: number) => {
      if (isElectron) window.electronAPI.window.setPosition(x, y);
    },
    dragStart: () => {
      if (isElectron) window.electronAPI.window.dragStart();
    },
    dragEnd: () => {
      if (isElectron) window.electronAPI.window.dragEnd();
    },
    resizeStart: (edge: string) => {
      if (isElectron) window.electronAPI.window.resizeStart(edge);
    },
    resize: (deltaX: number, deltaY: number, edge: string) => {
      if (isElectron) window.electronAPI.window.resize(deltaX, deltaY, edge);
    },
    resizeEnd: () => {
      if (isElectron) window.electronAPI.window.resizeEnd();
    },
    onWindowStateChange: (callback: (payload: { state: 'folded' | 'expanded'; edge?: 'left' | 'right' }) => void) => {
      if (isElectron && window.electronAPI.window.onWindowStateChange) {
        return window.electronAPI.window.onWindowStateChange(callback);
      }
      return () => {};
    },
  }), []);

  return {
    isReady,
    isElectron,
    error: taskStore.error || scheduleStore.error,
    tasks: taskStore.tasks,
    schedules: scheduleStore.schedules,
    addTask: taskStore.addTask,
    updateTask: taskStore.updateTask,
    deleteTask: taskStore.deleteTask,
    deleteTasks: taskStore.deleteTasks,
    addSchedule: scheduleStore.addSchedule,
    updateSchedule: scheduleStore.updateSchedule,
    deleteSchedule: scheduleStore.deleteSchedule,
    exportData,
    importData,
    showNotification,
    windowControls,
    refresh: useCallback(() => {
      taskStore.load();
      scheduleStore.load();
    }, [taskStore, scheduleStore]),
  };
}
