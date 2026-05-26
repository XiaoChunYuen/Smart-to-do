import { ipcMain, Notification } from 'electron';
import { IPC_CHANNELS } from '../../shared/ipc-channels';

export function registerNotificationHandlers(): void {
  ipcMain.on(IPC_CHANNELS.NOTIFICATION.SHOW, (_, { title, body }: { title: string; body: string }) => {
    if (Notification.isSupported()) {
      new Notification({ title, body }).show();
    }
  });
}
