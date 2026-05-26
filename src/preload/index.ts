import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';
import { IPC_CHANNELS } from '../shared/ipc-channels';
import type { ElectronAPI } from '../shared/electron';

const api: ElectronAPI = {
  db: {
    init: () => ipcRenderer.invoke(IPC_CHANNELS.DB.INIT),
    getTasks: () => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_TASKS),
    addTask: (task: any) => ipcRenderer.invoke(IPC_CHANNELS.DB.ADD_TASK, task),
    updateTask: (task: any) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_TASK, task),
    deleteTask: (id: string) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_TASK, id),
    deleteTasks: (ids: string[]) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_TASKS, ids),
    getSchedules: () => ipcRenderer.invoke(IPC_CHANNELS.DB.GET_SCHEDULES),
    addSchedule: (schedule: any) => ipcRenderer.invoke(IPC_CHANNELS.DB.ADD_SCHEDULE, schedule),
    updateSchedule: (schedule: any) => ipcRenderer.invoke(IPC_CHANNELS.DB.UPDATE_SCHEDULE, schedule),
    deleteSchedule: (id: string) => ipcRenderer.invoke(IPC_CHANNELS.DB.DELETE_SCHEDULE, id),
    export: () => ipcRenderer.invoke(IPC_CHANNELS.DB.EXPORT),
    import: (data: any) => ipcRenderer.invoke(IPC_CHANNELS.DB.IMPORT, data),
  },

  showNotification: (title: string, body: string) => {
    ipcRenderer.send(IPC_CHANNELS.NOTIFICATION.SHOW, { title, body });
  },

  window: {
    minimize: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.MINIMIZE),
    close: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.CLOSE),
    toggleTopmost: (alwaysOnTop: boolean) => ipcRenderer.send(IPC_CHANNELS.WINDOW.TOGGLE_TOPMOST, alwaysOnTop),
    fold: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.FOLD),
    unfold: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.UNFOLD),
    setPosition: (x: number, y: number) => ipcRenderer.send(IPC_CHANNELS.WINDOW.SET_POSITION, x, y),
    dragStart: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.DRAG_START),
    dragEnd: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.DRAG_END),
    resizeStart: (edge: string) => ipcRenderer.send(IPC_CHANNELS.WINDOW.RESIZE_START, edge),
    resize: (deltaX: number, deltaY: number, edge: string) => ipcRenderer.send(IPC_CHANNELS.WINDOW.RESIZE, deltaX, deltaY, edge),
    resizeEnd: () => ipcRenderer.send(IPC_CHANNELS.WINDOW.RESIZE_END),
    onWindowStateChange: (callback: (payload: { state: 'folded' | 'expanded'; edge?: 'left' | 'right' }) => void) => {
      const handler = (_event: IpcRendererEvent, payload: { state: 'folded' | 'expanded'; edge?: 'left' | 'right' }) => callback(payload);
      ipcRenderer.on(IPC_CHANNELS.WINDOW.STATE_CHANGE, handler);
      return () => ipcRenderer.removeListener(IPC_CHANNELS.WINDOW.STATE_CHANGE, handler);
    },
  },
};

contextBridge.exposeInMainWorld('electronAPI', api);
