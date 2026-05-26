import { globalShortcut } from 'electron';
import { getMainWindow } from './manager';

export function registerShortcuts(): void {
  globalShortcut.register('Alt+Shift+T', () => {
    const win = getMainWindow();
    if (win?.isVisible()) {
      win.hide();
    } else {
      win?.show();
      win?.focus();
    }
  });
}

export function unregisterShortcuts(): void {
  globalShortcut.unregisterAll();
}
