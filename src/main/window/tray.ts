import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { Tray, Menu, nativeImage, app, type NativeImage } from 'electron';
import { getMainWindow } from './manager';

let tray: Tray | null = null;

export function createTray(): void {
  let trayIcon: NativeImage;
  try {
    const iconPath = join(__dirname, '../../../public/tray-icon.svg');
    if (existsSync(iconPath)) {
      trayIcon = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
    } else {
      trayIcon = nativeImage.createEmpty();
    }
  } catch {
    trayIcon = nativeImage.createEmpty();
  }

  tray = new Tray(trayIcon);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示/隐藏',
      click: () => {
        const win = getMainWindow();
        if (win?.isVisible()) {
          win.hide();
        } else {
          win?.show();
          win?.focus();
        }
      },
    },
    { type: 'separator' },
    {
      label: '开机自启动',
      type: 'checkbox',
      checked: app.getLoginItemSettings().openAtLogin,
      click: (menuItem) => {
        app.setLoginItemSettings({
          openAtLogin: menuItem.checked,
        });
      },
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        (app as any).isQuiting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip('智能待办 Smart To-Do');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    const win = getMainWindow();
    if (win?.isVisible()) {
      win.hide();
    } else {
      win?.show();
      win?.focus();
    }
  });
}

export function getTray(): Tray | null {
  return tray;
}
