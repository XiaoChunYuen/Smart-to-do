import { create } from 'zustand';
import type { Task } from '../../../shared/types';
import { storage } from '../lib/storage-adapter';

interface TaskState {
  tasks: Task[];
  isReady: boolean;
  error: string | null;
  init: () => Promise<void>;
  load: () => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  deleteTasks: (ids: string[]) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isReady: false,
  error: null,

  init: async () => {
    try {
      await storage.init();
      await get().load();
      set({ isReady: true });
    } catch (err) {
      console.error('Task store init error:', err);
      set({ isReady: true, error: '数据库初始化失败' });
    }
  },

  load: async () => {
    try {
      const tasks = await storage.getTasks();
      set({ tasks });
    } catch (err) {
      console.error('Error loading tasks:', err);
      set({ error: '加载任务失败' });
    }
  },

  addTask: async (task) => {
    const newTask: Task = { ...task, id: Date.now().toString() };
    try {
      await storage.addTask(newTask);
      await get().load();
    } catch (err) {
      console.error('Error adding task:', err);
      throw err;
    }
  },

  updateTask: async (task) => {
    try {
      await storage.updateTask(task);
      await get().load();
    } catch (err) {
      console.error('Error updating task:', err);
      throw err;
    }
  },

  deleteTask: async (id) => {
    try {
      await storage.deleteTask(id);
      await get().load();
    } catch (err) {
      console.error('Error deleting task:', err);
      throw err;
    }
  },

  deleteTasks: async (ids) => {
    try {
      await storage.deleteTasks(ids);
      await get().load();
    } catch (err) {
      console.error('Error deleting tasks:', err);
      throw err;
    }
  },
}));
