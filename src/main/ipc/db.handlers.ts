import { ipcMain, app } from 'electron';
import { IPC_CHANNELS } from '../../shared/ipc-channels';
import { DataStore } from '../store';

let dataStore: DataStore | null = null;

export function registerDbHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.DB.INIT, async () => {
    if (!dataStore) {
      dataStore = new DataStore(app.getPath('userData'));
    }
    return true;
  });

  ipcMain.handle(IPC_CHANNELS.DB.GET_TASKS, async () => {
    return dataStore?.getTasks() || [];
  });

  ipcMain.handle(IPC_CHANNELS.DB.ADD_TASK, async (_, task) => {
    return dataStore?.addTask(task);
  });

  ipcMain.handle(IPC_CHANNELS.DB.UPDATE_TASK, async (_, task) => {
    return dataStore?.updateTask(task);
  });

  ipcMain.handle(IPC_CHANNELS.DB.DELETE_TASK, async (_, id) => {
    return dataStore?.deleteTask(id);
  });

  ipcMain.handle(IPC_CHANNELS.DB.DELETE_TASKS, async (_, ids) => {
    return dataStore?.deleteTasks(ids);
  });

  ipcMain.handle(IPC_CHANNELS.DB.GET_SCHEDULES, async () => {
    return dataStore?.getSchedules() || [];
  });

  ipcMain.handle(IPC_CHANNELS.DB.ADD_SCHEDULE, async (_, schedule) => {
    return dataStore?.addSchedule(schedule);
  });

  ipcMain.handle(IPC_CHANNELS.DB.UPDATE_SCHEDULE, async (_, schedule) => {
    return dataStore?.updateSchedule(schedule);
  });

  ipcMain.handle(IPC_CHANNELS.DB.DELETE_SCHEDULE, async (_, id) => {
    return dataStore?.deleteSchedule(id);
  });

  ipcMain.handle(IPC_CHANNELS.DB.EXPORT, async () => {
    return dataStore?.exportData();
  });

  ipcMain.handle(IPC_CHANNELS.DB.IMPORT, async (_, data) => {
    return dataStore?.importData(data);
  });
}
