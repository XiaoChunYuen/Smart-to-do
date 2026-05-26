import { app, ipcMain, screen, type BrowserWindow } from 'electron';
import { IPC_CHANNELS } from '../../shared/ipc-channels';
import { getMainWindow } from '../window/manager';

// 保存展开时的窗口状态
let expandedState = {
  x: 100,
  y: 100,
  width: 380,
  height: 700,
};

let dockedEdge: 'left' | 'right' = 'right';

let dragStartBounds: Electron.Rectangle | null = null;
let resizeStartBounds: Electron.Rectangle | null = null;
let resizeEdge = '';
let aspectRatio = 380 / 700;

/* ============================================================
   窗口 Bounds 平滑动画
   避免 setBounds 瞬间跳变导致的视觉卡顿
   ============================================================ */
function animateWindowBounds(
  win: BrowserWindow,
  target: { x: number; y: number; width: number; height: number },
  duration = 180
) {
  const start = win.getBounds();
  const startTime = Date.now();

  const tick = () => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);

    win.setBounds({
      x: Math.round(start.x + (target.x - start.x) * eased),
      y: Math.round(start.y + (target.y - start.y) * eased),
      width: Math.round(start.width + (target.width - start.width) * eased),
      height: Math.round(start.height + (target.height - start.height) * eased),
    });

    if (progress < 1) {
      setTimeout(tick, 16);
    }
  };

  tick();
}

export function registerWindowHandlers(): void {
  ipcMain.on(IPC_CHANNELS.WINDOW.MINIMIZE, () => {
    getMainWindow()?.minimize();
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.CLOSE, () => {
    const win = getMainWindow();
    if (!win) return;

    (app as any).isQuiting = true;
    win.close();
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.TOGGLE_TOPMOST, (_, alwaysOnTop: boolean) => {
    getMainWindow()?.setAlwaysOnTop(alwaysOnTop);
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.FOLD, () => {
    const win = getMainWindow();
    if (!win) return;

    const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;
    const bounds = win.getBounds();

    expandedState = {
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
    };

    const foldedWidth = 110;
    const foldedHeight = 52;
    const peekWidth = 24; // 露出屏幕的宽度

    dockedEdge = 'right';

    // 先通知渲染进程进入折叠态，DOM 开始动画
    win.webContents.send(IPC_CHANNELS.WINDOW.STATE_CHANGE, { state: 'folded', edge: dockedEdge });

    // 延迟 40ms 再开始窗口 resize 动画，与 DOM 动画对齐
    setTimeout(() => {
      animateWindowBounds(win, {
        x: screenWidth - peekWidth,
        y: bounds.y,
        width: foldedWidth,
        height: foldedHeight,
      }, 160);
    }, 40);
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.UNFOLD, () => {
    const win = getMainWindow();
    if (!win) return;

    // 先通知渲染进程进入展开态，DOM 开始动画
    win.webContents.send(IPC_CHANNELS.WINDOW.STATE_CHANGE, { state: 'expanded', edge: dockedEdge });

    // 延迟 40ms 再开始窗口 resize 动画，与 DOM 动画对齐
    setTimeout(() => {
      animateWindowBounds(win, {
        x: expandedState.x,
        y: expandedState.y,
        width: expandedState.width,
        height: expandedState.height,
      }, 180);
    }, 40);
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.DRAG_START, () => {
    const win = getMainWindow();
    if (win) {
      dragStartBounds = win.getBounds();
    }
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.SET_POSITION, (_, x: number, y: number) => {
    const win = getMainWindow();
    if (win && dragStartBounds) {
      win.setBounds({
        x: Math.round(x),
        y: Math.round(y),
        width: dragStartBounds.width,
        height: dragStartBounds.height,
      });
    }
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.DRAG_END, () => {
    dragStartBounds = null;
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.RESIZE_START, (_, edge: string) => {
    const win = getMainWindow();
    if (win) {
      resizeStartBounds = win.getBounds();
      resizeEdge = edge;
      aspectRatio = resizeStartBounds.width / resizeStartBounds.height;
    }
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.RESIZE, (_, deltaX: number, deltaY: number, edge: string) => {
    const win = getMainWindow();
    if (!win || !resizeStartBounds) return;

    let { x, y, width, height } = resizeStartBounds;
    const minWidth = 320;
    const minHeight = 500;

    if (edge.includes('right') || edge.includes('left')) {
      if (edge.includes('right')) {
        width = Math.max(minWidth, resizeStartBounds.width + deltaX);
      } else if (edge.includes('left')) {
        const newWidth = Math.max(minWidth, resizeStartBounds.width - deltaX);
        x = resizeStartBounds.x + resizeStartBounds.width - newWidth;
        width = newWidth;
      }
      let newHeight = width / aspectRatio;
      if (newHeight < minHeight) {
        newHeight = minHeight;
        width = newHeight * aspectRatio;
      }
      const heightDiff = resizeStartBounds.height - newHeight;
      height = newHeight;
      if (edge.includes('top')) {
        y = resizeStartBounds.y + heightDiff;
      }
    } else if (edge.includes('bottom') || edge.includes('top')) {
      if (edge.includes('bottom')) {
        height = Math.max(minHeight, resizeStartBounds.height + deltaY);
      } else if (edge.includes('top')) {
        const newHeight = Math.max(minHeight, resizeStartBounds.height - deltaY);
        y = resizeStartBounds.y + resizeStartBounds.height - newHeight;
        height = newHeight;
      }
      let newWidth = height * aspectRatio;
      if (newWidth < minWidth) {
        newWidth = minWidth;
        height = newWidth / aspectRatio;
      }
      const widthDiff = resizeStartBounds.width - newWidth;
      width = newWidth;
      if (edge.includes('left')) {
        x = resizeStartBounds.x + widthDiff;
      }
    }

    win.setBounds({ x, y, width: Math.round(width), height: Math.round(height) });
  });

  ipcMain.on(IPC_CHANNELS.WINDOW.RESIZE_END, () => {
    resizeStartBounds = null;
    resizeEdge = '';
  });
}
