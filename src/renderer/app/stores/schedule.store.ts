import { create } from 'zustand';
import type { ScheduleItem } from '../../../shared/types';
import { storage } from '../lib/storage-adapter';

interface ScheduleState {
  schedules: ScheduleItem[];
  isReady: boolean;
  error: string | null;
  init: () => Promise<void>;
  load: () => Promise<void>;
  addSchedule: (schedule: Omit<ScheduleItem, 'id'>) => Promise<void>;
  updateSchedule: (schedule: ScheduleItem) => Promise<void>;
  deleteSchedule: (id: string) => Promise<void>;
}

export const useScheduleStore = create<ScheduleState>((set, get) => ({
  schedules: [],
  isReady: false,
  error: null,

  init: async () => {
    try {
      await storage.init();
      await get().load();
      set({ isReady: true });
    } catch (err) {
      console.error('Schedule store init error:', err);
      set({ isReady: true, error: '数据库初始化失败' });
    }
  },

  load: async () => {
    try {
      const schedules = await storage.getSchedules();
      set({ schedules });
    } catch (err) {
      console.error('Error loading schedules:', err);
      set({ error: '加载日程失败' });
    }
  },

  addSchedule: async (schedule) => {
    const newSchedule: ScheduleItem = { ...schedule, id: Date.now().toString() };
    try {
      await storage.addSchedule(newSchedule);
      await get().load();
    } catch (err) {
      console.error('Error adding schedule:', err);
      throw err;
    }
  },

  updateSchedule: async (schedule) => {
    try {
      await storage.updateSchedule(schedule);
      await get().load();
    } catch (err) {
      console.error('Error updating schedule:', err);
      throw err;
    }
  },

  deleteSchedule: async (id) => {
    try {
      await storage.deleteSchedule(id);
      await get().load();
    } catch (err) {
      console.error('Error deleting schedule:', err);
      throw err;
    }
  },
}));
