# Smart To-Do Windows Release And Showcase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn Smart To-Do into a Windows-friendly desktop app without OCR, package it for non-technical users, and add a showcase page with a live download path.

**Architecture:** Keep the Electron app as the product runtime, remove the Python/OCR branch entirely, then polish Windows packaging and add a separate Vite-powered showcase entry inside the same repository. The showcase page stays static and links to GitHub Releases, while the desktop app remains local-first with JSON persistence.

**Tech Stack:** Electron 29, React 19, TypeScript, Vite, electron-vite, Tailwind CSS v4, Zustand, electron-builder

---

## File Structure

### Existing files to modify

- Modify: `D:\Users\17165\Desktop\smart-to-do\src\modules\modal\AddModal.tsx`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\router.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\window.handlers.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\window\manager.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\preload\index.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\shared\ipc-channels.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\package.json`
- Modify: `D:\Users\17165\Desktop\smart-to-do\vite.config.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\README.md`

### Existing files to delete

- Delete: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\ocr.handlers.ts`
- Delete: `D:\Users\17165\Desktop\smart-to-do\src\renderer\features\add-modal\hooks\useOCR.ts`
- Delete: `D:\Users\17165\Desktop\smart-to-do\ocr_service.py`
- Delete: `D:\Users\17165\Desktop\smart-to-do\requirements.txt`
- Delete: `D:\Users\17165\Desktop\smart-to-do\test_ocr.png`
- Delete or deprecate: `D:\Users\17165\Desktop\smart-to-do\启动.vbs`

### New files to create

- Create: `D:\Users\17165\Desktop\smart-to-do\showcase.html`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\main.tsx`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\App.tsx`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\styles.css`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\hero-window.png`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\folded-window.png`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\add-modal.png`
- Create: `D:\Users\17165\Desktop\smart-to-do\docs\release\windows-release-checklist.md`

### Responsibility boundaries

- `src/modules` continues to own desktop UI composition
- `src/main` continues to own packaged runtime behavior
- `src/showcase` owns the public-facing landing page only
- `vite.config.ts` owns the multi-page build contract for the showcase page
- `docs/release/windows-release-checklist.md` owns the human release workflow

## Task 1: Remove OCR From Product Surface And Build Path

**Files:**
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\modules\modal\AddModal.tsx`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\router.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\preload\index.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\shared\ipc-channels.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\package.json`
- Modify: `D:\Users\17165\Desktop\smart-to-do\README.md`
- Delete: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\ocr.handlers.ts`
- Delete: `D:\Users\17165\Desktop\smart-to-do\src\renderer\features\add-modal\hooks\useOCR.ts`
- Delete: `D:\Users\17165\Desktop\smart-to-do\ocr_service.py`
- Delete: `D:\Users\17165\Desktop\smart-to-do\requirements.txt`
- Delete: `D:\Users\17165\Desktop\smart-to-do\test_ocr.png`

- [ ] **Step 1: Write a failing OCR removal checklist**

Create a temporary checklist in your working notes and verify that at least one item currently fails:

```text
Current expected failures before code changes:
- README still mentions OCR
- IPC channel map still contains OCR keys
- preload still exposes recognizeImage()
- router still registers registerOcrHandlers()
- OCR-specific source files still exist
```

- [ ] **Step 2: Verify the failure state**

Run:

```bash
rg -n "OCR|recognizeImage|registerOcrHandlers|requirements.txt|ocr_service.py" D:\Users\17165\Desktop\smart-to-do\src D:\Users\17165\Desktop\smart-to-do\README.md D:\Users\17165\Desktop\smart-to-do\package.json
```

Expected:

```text
Matches found in README, preload, router, IPC channels, and OCR files
```

- [ ] **Step 3: Remove OCR references from runtime code**

Apply the minimal implementation below:

```ts
// src/main/ipc/router.ts
import { registerDbHandlers } from './db.handlers';
import { registerWindowHandlers } from './window.handlers';
import { registerNotificationHandlers } from './notification.handlers';

export function setupIpcHandlers(): void {
  registerDbHandlers();
  registerWindowHandlers();
  registerNotificationHandlers();
}
```

```ts
// src/shared/ipc-channels.ts
export const IPC_CHANNELS = {
  DB: {
    INIT: 'db-init',
    GET_TASKS: 'db-get-tasks',
    ADD_TASK: 'db-add-task',
    UPDATE_TASK: 'db-update-task',
    DELETE_TASK: 'db-delete-task',
    DELETE_TASKS: 'db-delete-tasks',
    GET_SCHEDULES: 'db-get-schedules',
    ADD_SCHEDULE: 'db-add-schedule',
    UPDATE_SCHEDULE: 'db-update-schedule',
    DELETE_SCHEDULE: 'db-delete-schedule',
    EXPORT: 'db-export',
    IMPORT: 'db-import',
  },
  NOTIFICATION: {
    SHOW: 'show-notification',
  },
  WINDOW: {
    MINIMIZE: 'window-minimize',
    CLOSE: 'window-close',
    TOGGLE_TOPMOST: 'window-toggle-topmost',
    FOLD: 'window-fold',
    UNFOLD: 'window-unfold',
    DRAG_START: 'window-drag-start',
    SET_POSITION: 'window-set-position',
    DRAG_END: 'window-drag-end',
    RESIZE_START: 'window-resize-start',
    RESIZE: 'window-resize',
    RESIZE_END: 'window-resize-end',
    STATE_CHANGE: 'window-state-change',
  },
} as const;
```

```ts
// src/preload/index.ts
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
```

- [ ] **Step 4: Simplify the add modal to task and schedule only**

Keep the modal shape intact and remove any OCR-tab branching. The target state should still look like this:

```tsx
// src/modules/modal/AddModal.tsx
interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab: 'task' | 'schedule';
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onAddSchedule: (schedule: Omit<ScheduleItem, 'id'>) => void;
}

const [activeTab, setActiveTab] = useState<'task' | 'schedule'>(defaultTab);
```

Also remove OCR copy from the tab area, modal body, and submit flows if any is present elsewhere.

- [ ] **Step 5: Remove OCR assets, dependencies, and docs copy**

Update `README.md` and `package.json` so they no longer mention OCR, Python, or `requirements.txt`.

Use text like this in the revised README overview:

```md
# 智能待办 Smart To-Do

一款专为高效生活打造的桌面端待办与日程管理工具。采用现代玻璃拟态设计，支持窗口贴边停靠、本地离线运行，让你的时间管理既优雅又安全。
```

Delete the OCR-specific files once all source references are gone.

- [ ] **Step 6: Run lint to verify OCR removal compiles cleanly**

Run:

```bash
npm run lint
```

Expected:

```text
TypeScript completes without OCR-related symbol or import errors
```

- [ ] **Step 7: Run a production build smoke test**

Run:

```bash
npm run build
```

Expected:

```text
Vite and electron-vite complete without missing OCR file errors
```

- [ ] **Step 8: Commit**

If this directory has been initialized as a Git repository by this point, run:

```bash
git add README.md package.json src/main/ipc/router.ts src/preload/index.ts src/shared/ipc-channels.ts src/modules/modal/AddModal.tsx
git add -u
git commit -m "refactor: remove OCR from desktop app"
```

If the directory is still not a Git repository, record that the commit step is blocked and continue.

## Task 2: Make Close Behavior Match A Normal Windows App

**Files:**
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\ipc\window.handlers.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\window\manager.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\window\tray.ts`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\App.tsx`
- Modify: `D:\Users\17165\Desktop\smart-to-do\README.md`
- Delete or deprecate: `D:\Users\17165\Desktop\smart-to-do\启动.vbs`

- [ ] **Step 1: Write a failing behavior checklist**

Before changing code, record the current mismatches:

```text
Current expected failures before code changes:
- Clicking the app close button hides the window instead of exiting
- BrowserWindow close event prevents exit unless app.isQuiting is set
- User-facing launch story still relies on a helper script
```

- [ ] **Step 2: Verify the current close-path implementation**

Run:

```bash
rg -n "hide\\(|preventDefault\\(|isQuiting|window\\.close" D:\Users\17165\Desktop\smart-to-do\src\main D:\Users\17165\Desktop\smart-to-do\src\App.tsx
```

Expected:

```text
Matches in window.handlers.ts and manager.ts showing hide-on-close behavior
```

- [ ] **Step 3: Change the renderer close action to mean real exit**

Keep the renderer-side intent simple:

```tsx
// src/App.tsx
const handleClose = () => {
  if (isElectron) {
    windowControls.close();
  }
};
```

No UI workaround is needed in the renderer once the main-process close contract changes.

- [ ] **Step 4: Update main-process close handling**

Change the IPC close handler and BrowserWindow close lifecycle to quit the app instead of hiding the window:

```ts
// src/main/ipc/window.handlers.ts
import { app, ipcMain, screen, type BrowserWindow } from 'electron';

ipcMain.on(IPC_CHANNELS.WINDOW.CLOSE, () => {
  const win = getMainWindow();
  if (!win) return;
  (app as any).isQuiting = true;
  win.close();
});
```

```ts
// src/main/window/manager.ts
window.on('close', (event) => {
  if (!(app as any).isQuiting) {
    (app as any).isQuiting = true;
  }
});
```

Do not call `event.preventDefault()` in the default close path anymore.

- [ ] **Step 5: Keep tray behavior as an explicit enhancement**

Retain tray click toggle behavior, but make sure the menu labels and README explain that the app now closes normally unless the user explicitly uses the tray while it is open.

Target menu shape:

```ts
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
      app.setLoginItemSettings({ openAtLogin: menuItem.checked });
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
```

- [ ] **Step 6: Retire the helper script from user documentation**

Replace references to `启动.vbs` with packaged-launch instructions. If the file is still kept for local author convenience, mark it as internal-only in docs.

Use README guidance like:

```md
开发阶段可通过 `npm run electron:dev` 启动应用。
发布后的 Windows 用户通过桌面快捷方式或开始菜单打开应用，无需脚本。
```

- [ ] **Step 7: Run desktop smoke checks**

Run:

```bash
npm run lint
npm run build
```

Expected:

```text
The app builds cleanly and no close-flow code references the old hide-on-close contract
```

- [ ] **Step 8: Commit**

If Git is available:

```bash
git add src/main/ipc/window.handlers.ts src/main/window/manager.ts src/main/window/tray.ts src/App.tsx README.md
git commit -m "feat: make desktop app close like a normal Windows app"
```

Otherwise, note the blocked commit and continue.

## Task 3: Polish Windows Packaging For Real Users

**Files:**
- Modify: `D:\Users\17165\Desktop\smart-to-do\package.json`
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\main\window\manager.ts`
- Create: `D:\Users\17165\Desktop\smart-to-do\docs\release\windows-release-checklist.md`
- Delete or deprecate: `D:\Users\17165\Desktop\smart-to-do\启动.vbs`

- [ ] **Step 1: Write a failing packaging checklist**

Record the current product gaps:

```text
Current expected failures before code changes:
- No documented user-facing release process
- Installer shortcut expectations are not explicitly configured
- Launch instructions are still developer-centric
```

- [ ] **Step 2: Inspect current builder settings**

Run:

```bash
Get-Content D:\Users\17165\Desktop\smart-to-do\package.json
```

Expected:

```text
electron-builder config exists, but packaging UX still needs product polish and release docs
```

- [ ] **Step 3: Add explicit Windows installer behavior**

Refine the `build` section in `package.json` to make the installer intent obvious:

```json
{
  "build": {
    "appId": "com.smarttodo.app",
    "productName": "智能待办 Smart To-Do",
    "directories": {
      "output": "release"
    },
    "files": [
      "out/**/*"
    ],
    "win": {
      "target": [
        {
          "target": "nsis",
          "arch": [
            "x64"
          ]
        }
      ]
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true,
      "shortcutName": "智能待办 Smart To-Do"
    }
  }
}
```

- [ ] **Step 4: Make the packaged window feel ready for release**

Keep the current `BrowserWindow` setup, but verify these fields remain explicit and intentional:

```ts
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
```

The plan here is not to redesign window chrome, only to keep packaged behavior predictable.

- [ ] **Step 5: Write the Windows release checklist**

Create `docs/release/windows-release-checklist.md` with exactly this structure:

```md
# Windows Release Checklist

## Pre-release

- Run `npm install`
- Run `npm run lint`
- Run `npm run build`
- Verify app icons exist in `public/`
- Verify showcase download link target

## Build

- Run `npx electron-builder --win nsis`
- Confirm installer exists in `release/`

## Smoke test

- Install on a clean Windows machine or VM
- Verify desktop shortcut is created
- Verify Start menu shortcut is created
- Launch the app
- Add a task
- Add a schedule
- Close the app from the close button

## Publish

- Create a GitHub Release
- Upload the installer `.exe`
- Copy the release URL for the showcase page
```

- [ ] **Step 6: Build the Windows installer**

Run:

```bash
npx electron-builder --win nsis
```

Expected:

```text
An NSIS installer is written to D:\Users\17165\Desktop\smart-to-do\release\
```

- [ ] **Step 7: Record the produced installer filename**

Run:

```bash
Get-ChildItem D:\Users\17165\Desktop\smart-to-do\release | Select-Object Name,Length,LastWriteTime
```

Expected:

```text
At least one installer .exe is listed for manual verification and release upload
```

- [ ] **Step 8: Commit**

If Git is available:

```bash
git add package.json docs/release/windows-release-checklist.md
git commit -m "build: polish Windows installer packaging"
```

Otherwise, note the blocked commit and continue.

## Task 4: Add A Vite-Powered Showcase Page

**Files:**
- Modify: `D:\Users\17165\Desktop\smart-to-do\vite.config.ts`
- Create: `D:\Users\17165\Desktop\smart-to-do\showcase.html`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\main.tsx`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\App.tsx`
- Create: `D:\Users\17165\Desktop\smart-to-do\src\showcase\styles.css`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\hero-window.png`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\folded-window.png`
- Create: `D:\Users\17165\Desktop\smart-to-do\public\showcase\add-modal.png`

- [ ] **Step 1: Write a failing showcase checklist**

Record the current missing surface:

```text
Current expected failures before code changes:
- No public showcase route exists
- Vite is configured as a single-page build only
- No screenshot assets exist for a landing page gallery
```

- [ ] **Step 2: Verify the current single-page Vite setup**

Run:

```bash
Get-Content D:\Users\17165\Desktop\smart-to-do\vite.config.ts
```

Expected:

```text
Only the default app build output is configured
```

- [ ] **Step 3: Add a second HTML entry to the Vite build**

Refine `vite.config.ts` like this:

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.VITE_GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || ''),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        input: {
          app: path.resolve(__dirname, 'index.html'),
          showcase: path.resolve(__dirname, 'showcase.html'),
        },
      },
    },
  };
});
```

- [ ] **Step 4: Create the showcase page entry files**

Use this exact entry shape:

```html
<!-- showcase.html -->
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>智能待办 Smart To-Do</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/showcase/main.tsx"></script>
  </body>
</html>
```

```tsx
// src/showcase/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 5: Build the mixed product-and-project landing page**

Create `src/showcase/App.tsx` with these top-level sections in order:

```tsx
export default function ShowcaseApp() {
  const downloadUrl =
    'https://github.com/<owner>/<repo>/releases/latest';

  return (
    <main className="showcase-page">
      <section className="hero">{/* name, pitch, CTA, hero image */}</section>
      <section className="features">{/* 4 feature cards */}</section>
      <section className="scenarios">{/* usage scenarios */}</section>
      <section className="gallery">{/* screenshots */}</section>
      <section className="developer-story">{/* stack + intent */}</section>
      <section className="download">{/* requirements + CTA */}</section>
    </main>
  );
}
```

Use real copy aligned to the new product direction:

```text
桌面待办与日程，一打开就进入状态。
轻量悬浮、本地存储、Windows 即装即用。
```

Do not mention OCR anywhere on this page.

- [ ] **Step 6: Style the page to match the app's visual identity**

Create `src/showcase/styles.css` with glassmorphism tokens and responsive sections:

```css
:root {
  --bg-top: #f5f7fb;
  --bg-bottom: #dfe8f7;
  --card: rgba(255, 255, 255, 0.72);
  --card-border: rgba(255, 255, 255, 0.7);
  --text-main: #11203b;
  --text-soft: #52627c;
  --accent: #1f6fff;
}

body {
  margin: 0;
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  color: var(--text-main);
  background:
    radial-gradient(circle at top left, rgba(255,255,255,0.9), transparent 30%),
    linear-gradient(180deg, var(--bg-top), var(--bg-bottom));
}

.showcase-page {
  min-height: 100vh;
}

.glass-card {
  background: var(--card);
  border: 1px solid var(--card-border);
  backdrop-filter: blur(18px);
  border-radius: 28px;
  box-shadow: 0 20px 60px rgba(25, 42, 70, 0.12);
}
```

- [ ] **Step 7: Build the showcase output**

Run:

```bash
npm run build
```

Expected:

```text
dist/showcase.html is generated along with showcase assets and the Electron app still builds
```

- [ ] **Step 8: Commit**

If Git is available:

```bash
git add vite.config.ts showcase.html src/showcase public/showcase
git commit -m "feat: add showcase landing page"
```

Otherwise, note the blocked commit and continue.

## Task 5: Wire Release Copy And Download Handoff

**Files:**
- Modify: `D:\Users\17165\Desktop\smart-to-do\src\showcase\App.tsx`
- Modify: `D:\Users\17165\Desktop\smart-to-do\README.md`
- Modify: `D:\Users\17165\Desktop\smart-to-do\docs\release\windows-release-checklist.md`

- [ ] **Step 1: Write a failing release-link checklist**

Record the current unresolved handoff:

```text
Current expected failures before code changes:
- Showcase download URL is still a placeholder
- README does not describe the Windows release path clearly
- Release checklist does not include final URL replacement
```

- [ ] **Step 2: Replace the placeholder release URL**

Once the first GitHub Release exists, change the showcase CTA source to the real release path:

```tsx
const downloadUrl =
  'https://github.com/<owner>/<repo>/releases/latest';
```

If the direct asset URL is preferred, use:

```tsx
const downloadUrl =
  'https://github.com/<owner>/<repo>/releases/download/v0.1.0/Smart-To-Do-Setup-0.1.0.exe';
```

Use the stable `releases/latest` page until asset naming is finalized.

- [ ] **Step 3: Align README with the released product**

Ensure the README includes:

```md
## Windows 使用

1. 前往项目 Release 页面下载最新安装包
2. 运行安装程序
3. 从桌面快捷方式或开始菜单打开应用
```

Also ensure feature descriptions match the OCR-free app.

- [ ] **Step 4: Add final publish notes to the release checklist**

Append this section to `docs/release/windows-release-checklist.md`:

```md
## Post-publish

- Verify the GitHub Release page is public
- Verify the showcase download button opens the expected URL
- Verify the installer filename in the release matches the page copy
```

- [ ] **Step 5: Run final verification**

Run:

```bash
npm run lint
npm run build
```

Expected:

```text
Both the desktop app and showcase page build cleanly with release-ready copy
```

- [ ] **Step 6: Commit**

If Git is available:

```bash
git add README.md src/showcase/App.tsx docs/release/windows-release-checklist.md
git commit -m "docs: finalize Windows release handoff"
```

Otherwise, note the blocked commit and finish the implementation batch.

## Self-Review

### Spec coverage

- OCR removal: covered by Task 1
- Normal Windows close/open behavior: covered by Task 2
- Windows installer packaging: covered by Task 3
- Showcase page creation: covered by Task 4
- Download handoff and release documentation: covered by Task 5

No spec sections are currently uncovered.

### Placeholder scan

- The only intentional placeholders are GitHub repository URL values in release links
- Those placeholders are resolved explicitly in Task 5 before final handoff
- No `TODO`, `TBD`, or vague "handle later" wording remains in executable steps

### Type consistency

- `showcase.html` points to `src/showcase/main.tsx`
- `main.tsx` renders `App` from `src/showcase/App.tsx`
- The showcase stylesheet is consistently named `src/showcase/styles.css`
- OCR-specific runtime API names are removed rather than renamed

### Git note

This workspace is currently not a Git repository. Every commit step in this plan is conditional on Git being initialized before execution reaches that point.
