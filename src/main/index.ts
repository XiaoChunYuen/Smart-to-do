import { app, BrowserWindow } from 'electron';
import { createWindow, getMainWindow } from './window/manager';
import { createTray } from './window/tray';
import { registerShortcuts, unregisterShortcuts } from './window/shortcuts';
import { setupIpcHandlers } from './ipc/router';

// 保持单实例
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
  process.exit(0);
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  registerShortcuts();
  setupIpcHandlers();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    } else {
      getMainWindow()?.show();
    }
  });
});

app.on('will-quit', () => {
  unregisterShortcuts();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    // Windows/Linux 下保留托盘，不退出
  }
});

app.on('second-instance', () => {
  const win = getMainWindow();
  if (win) {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  }
});
