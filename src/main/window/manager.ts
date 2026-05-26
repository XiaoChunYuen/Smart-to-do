import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { app, BrowserWindow, nativeImage, type NativeImage } from 'electron';

let mainWindow: BrowserWindow | null = null;

export function getMainWindow(): BrowserWindow | null {
  return mainWindow;
}

export function setMainWindow(window: BrowserWindow | null): void {
  mainWindow = window;
}

function getAppIcon(): NativeImage | undefined {
  const possiblePaths = [
    join(__dirname, '../../../public/icon.ico'),
    join(__dirname, '../../../public/icon.png'),
    join(__dirname, '../../../public/icon.svg'),
    join(__dirname, '../../../build/icon.png'),
    join(__dirname, '../../../assets/icon.png'),
    join(process.resourcesPath || '', 'icon.png'),
    join(process.resourcesPath || '', 'icon.ico'),
  ];

  for (const iconPath of possiblePaths) {
    try {
      if (existsSync(iconPath)) {
        return nativeImage.createFromPath(iconPath);
      }
    } catch {
      // continue
    }
  }
  return undefined;
}

export function createWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 380,
    height: 700,
    minWidth: 320,
    minHeight: 500,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    alwaysOnTop: true,
    skipTaskbar: false,
    hasShadow: false,
    thickFrame: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: join(__dirname, '../preload/preload.cjs'),
    },
    icon: getAppIcon(),
    show: false,
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    window.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    // 生产环境：加载本地构建的 HTML
    window.loadFile(join(__dirname, '../renderer/index.html'));
  }

  window.once('ready-to-show', () => {
    window.show();
  });

  window.on('close', () => {
    if (!(app as any).isQuiting) {
      (app as any).isQuiting = true;
    }
  });

  window.on('closed', () => {
    mainWindow = null;
  });

  mainWindow = window;
  return window;
}
