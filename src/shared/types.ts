/**
 * 跨进程共享类型定义
 * 主进程与渲染进程共同依赖，禁止引入任何运行时逻辑
 */

export type Importance = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  deadline?: number;
  importance: Importance;
  completed: boolean;
  reminderAdvance?: number;
  createdAt?: number;
  updatedAt?: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location: string;
  colorClass?: string;
  period?: number;
  dayOfWeek?: number;
  teacher?: string;
  createdAt?: number;
}

export type WindowState = 'normal' | 'folded';
export type DockedEdge = 'left' | 'right';
export type AddTab = 'task' | 'schedule';

export interface ImportanceConfig {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  shadowColor: string;
}

export interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  isBatchMode: boolean;
  isSelected: boolean;
  onUpdateReminder: (id: string, mins: number | undefined) => void;
  onDelete?: () => void;
}

export interface ScheduleItemProps {
  item: ScheduleItem;
  index: number;
}
