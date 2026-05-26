export interface ElectronAPI {
  db: {
    init: () => Promise<boolean>;
    getTasks: () => Promise<any[]>;
    addTask: (task: any) => Promise<any>;
    updateTask: (task: any) => Promise<any>;
    deleteTask: (id: string) => Promise<boolean>;
    deleteTasks: (ids: string[]) => Promise<boolean>;
    getSchedules: () => Promise<any[]>;
    addSchedule: (schedule: any) => Promise<any>;
    updateSchedule: (schedule: any) => Promise<any>;
    deleteSchedule: (id: string) => Promise<boolean>;
    export: () => Promise<{ tasks: any[]; schedules: any[] }>;
    import: (data: any) => Promise<boolean>;
  };
  showNotification: (title: string, body: string) => void;
  window: {
    minimize: () => void;
    close: () => void;
    toggleTopmost: (alwaysOnTop: boolean) => void;
    fold: () => void;
    unfold: () => void;
    setPosition: (x: number, y: number) => void;
    dragStart: () => void;
    dragEnd: () => void;
    resizeStart: (edge: string) => void;
    resize: (deltaX: number, deltaY: number, edge: string) => void;
    resizeEnd: () => void;
    onWindowStateChange: (callback: (payload: { state: 'folded' | 'expanded'; edge?: 'left' | 'right' }) => void) => (() => void);
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
