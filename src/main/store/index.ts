import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Task, ScheduleItem } from '../../shared/types';

interface StoreSchema {
  tasks: Task[];
  schedules: ScheduleItem[];
}

export class DataStore {
  private dataPath: string;
  private data: StoreSchema = { tasks: [], schedules: [] };

  constructor(userDataPath: string) {
    this.dataPath = join(userDataPath, 'smart-todo-data.json');
    this.load();
  }

  private load(): void {
    try {
      if (existsSync(this.dataPath)) {
        const content = readFileSync(this.dataPath, 'utf-8');
        this.data = JSON.parse(content);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      this.data = { tasks: [], schedules: [] };
    }
  }

  private save(): void {
    try {
      writeFileSync(this.dataPath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }

  // 任务操作
  getTasks(): Task[] {
    return this.data.tasks;
  }

  addTask(task: Task): Task {
    const now = Math.floor(Date.now() / 1000);
    const newTask = {
      ...task,
      createdAt: now,
      updatedAt: now,
    };
    this.data.tasks.push(newTask);
    this.save();
    return newTask;
  }

  updateTask(updatedTask: Task): Task {
    const index = this.data.tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      this.data.tasks[index] = {
        ...updatedTask,
        updatedAt: Math.floor(Date.now() / 1000),
      };
      this.save();
    }
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    const initialLength = this.data.tasks.length;
    this.data.tasks = this.data.tasks.filter(t => t.id !== id);
    if (this.data.tasks.length < initialLength) {
      this.save();
      return true;
    }
    return false;
  }

  deleteTasks(ids: string[]): boolean {
    this.data.tasks = this.data.tasks.filter(t => !ids.includes(t.id));
    this.save();
    return true;
  }

  // 日程操作
  getSchedules(): ScheduleItem[] {
    return this.data.schedules;
  }

  addSchedule(schedule: ScheduleItem): ScheduleItem {
    const now = Math.floor(Date.now() / 1000);
    const newSchedule = {
      ...schedule,
      createdAt: now,
    };
    this.data.schedules.push(newSchedule);
    this.data.schedules.sort((a, b) => a.startTime.localeCompare(b.startTime));
    this.save();
    return newSchedule;
  }

  updateSchedule(updatedSchedule: ScheduleItem): ScheduleItem {
    const index = this.data.schedules.findIndex(s => s.id === updatedSchedule.id);
    if (index !== -1) {
      this.data.schedules[index] = updatedSchedule;
      this.data.schedules.sort((a, b) => a.startTime.localeCompare(b.startTime));
      this.save();
    }
    return updatedSchedule;
  }

  deleteSchedule(id: string): boolean {
    const initialLength = this.data.schedules.length;
    this.data.schedules = this.data.schedules.filter(s => s.id !== id);
    if (this.data.schedules.length < initialLength) {
      this.save();
      return true;
    }
    return false;
  }

  // 导出/导入
  exportData(): { tasks: Task[]; schedules: ScheduleItem[] } {
    return {
      tasks: this.data.tasks,
      schedules: this.data.schedules,
    };
  }

  importData(data: { tasks: Task[]; schedules: ScheduleItem[] }): boolean {
    this.data.tasks = data.tasks;
    this.data.schedules = data.schedules;
    this.save();
    return true;
  }

  getPath(): string {
    return this.dataPath;
  }
}
