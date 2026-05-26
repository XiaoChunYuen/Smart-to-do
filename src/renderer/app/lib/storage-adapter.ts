import type { Task, ScheduleItem } from '../../../shared/types';

const isElectron = typeof window !== 'undefined' && window.electronAPI !== undefined;

/* ============================================================
   Storage Adapter
   统一封装 Electron IPC 与浏览器 localStorage 回退逻辑
   ============================================================ */

export const storage = {
  init: async (): Promise<void> => {
    if (isElectron) {
      await window.electronAPI.db.init();
    }
  },

  // 任务操作
  getTasks: async (): Promise<Task[]> => {
    if (isElectron) return window.electronAPI.db.getTasks();
    const raw = localStorage.getItem('smart-todo-tasks');
    return raw ? JSON.parse(raw) : [];
  },

  addTask: async (task: Task): Promise<Task> => {
    if (isElectron) return window.electronAPI.db.addTask(task);
    const tasks = await storage.getTasks();
    tasks.push(task);
    localStorage.setItem('smart-todo-tasks', JSON.stringify(tasks));
    return task;
  },

  updateTask: async (task: Task): Promise<Task> => {
    if (isElectron) return window.electronAPI.db.updateTask(task);
    const tasks = await storage.getTasks();
    const idx = tasks.findIndex((t) => t.id === task.id);
    if (idx !== -1) tasks[idx] = task;
    localStorage.setItem('smart-todo-tasks', JSON.stringify(tasks));
    return task;
  },

  deleteTask: async (id: string): Promise<boolean> => {
    if (isElectron) return window.electronAPI.db.deleteTask(id);
    const tasks = await storage.getTasks();
    const filtered = tasks.filter((t) => t.id !== id);
    localStorage.setItem('smart-todo-tasks', JSON.stringify(filtered));
    return filtered.length < tasks.length;
  },

  deleteTasks: async (ids: string[]): Promise<boolean> => {
    if (isElectron) return window.electronAPI.db.deleteTasks(ids);
    const tasks = await storage.getTasks();
    const filtered = tasks.filter((t) => !ids.includes(t.id));
    localStorage.setItem('smart-todo-tasks', JSON.stringify(filtered));
    return true;
  },

  // 日程操作
  getSchedules: async (): Promise<ScheduleItem[]> => {
    if (isElectron) return window.electronAPI.db.getSchedules();
    const raw = localStorage.getItem('smart-todo-schedules');
    return raw ? JSON.parse(raw) : [];
  },

  addSchedule: async (schedule: ScheduleItem): Promise<ScheduleItem> => {
    if (isElectron) return window.electronAPI.db.addSchedule(schedule);
    const schedules = await storage.getSchedules();
    schedules.push(schedule);
    schedules.sort((a, b) => a.startTime.localeCompare(b.startTime));
    localStorage.setItem('smart-todo-schedules', JSON.stringify(schedules));
    return schedule;
  },

  updateSchedule: async (schedule: ScheduleItem): Promise<ScheduleItem> => {
    if (isElectron) return window.electronAPI.db.updateSchedule(schedule);
    const schedules = await storage.getSchedules();
    const idx = schedules.findIndex((s) => s.id === schedule.id);
    if (idx !== -1) schedules[idx] = schedule;
    schedules.sort((a, b) => a.startTime.localeCompare(b.startTime));
    localStorage.setItem('smart-todo-schedules', JSON.stringify(schedules));
    return schedule;
  },

  deleteSchedule: async (id: string): Promise<boolean> => {
    if (isElectron) return window.electronAPI.db.deleteSchedule(id);
    const schedules = await storage.getSchedules();
    const filtered = schedules.filter((s) => s.id !== id);
    localStorage.setItem('smart-todo-schedules', JSON.stringify(filtered));
    return filtered.length < schedules.length;
  },

  // 导入/导出
  exportData: async (): Promise<{ tasks: Task[]; schedules: ScheduleItem[] }> => {
    if (isElectron) return window.electronAPI.db.export();
    return {
      tasks: await storage.getTasks(),
      schedules: await storage.getSchedules(),
    };
  },

  importData: async (data: { tasks: Task[]; schedules: ScheduleItem[] }): Promise<boolean> => {
    if (isElectron) return window.electronAPI.db.import(data);
    localStorage.setItem('smart-todo-tasks', JSON.stringify(data.tasks));
    localStorage.setItem('smart-todo-schedules', JSON.stringify(data.schedules));
    return true;
  },
};

export { isElectron };
