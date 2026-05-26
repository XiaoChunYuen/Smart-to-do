# 智能待办 Smart To-Do

一款专为高效生活打造的桌面端待办与日程管理工具。采用现代玻璃拟态设计，支持窗口贴边停靠、本地离线运行，让你的时间管理既轻盈又安全。

---

## 功能概览

- 待办事项管理：快速添加、优先级、截止时间、提醒、批量删除
- 日程管理：添加日程、按时间排序、周视图预览
- 桌面交互：贴边折叠、始终置顶、拖拽、窗口尺寸调整、托盘入口
- 本地优先：所有数据保存在本地 JSON 文件，不依赖云端账号

## 技术栈

- Electron 29
- React 19 + TypeScript
- Vite + electron-vite
- Tailwind CSS v4
- Zustand
- Lucide React

## 开发运行

### 环境要求

- Node.js 18+
- Windows 10/11

### 安装依赖

```bash
npm install
```

### 启动开发环境

```bash
npm run electron:dev
```

### 构建

```bash
npm run build
```

### Windows 安装包

```bash
npm run build
npx electron-builder --win nsis
```

安装包会输出到 `release/` 目录。

## Windows 使用

1. 前往项目 Release 页面下载最新安装包
2. 运行安装程序
3. 从桌面快捷方式或开始菜单打开应用

Release 地址：

`https://github.com/XiaoChunYuen/Smart-to-do/releases/latest`

## 项目结构

```text
smart-to-do/
├── src/
│   ├── App.tsx
│   ├── main/
│   │   ├── index.ts
│   │   ├── ipc/
│   │   ├── store/
│   │   └── window/
│   ├── modules/
│   │   ├── common/
│   │   ├── modal/
│   │   ├── schedule/
│   │   └── todo/
│   ├── preload/
│   ├── renderer/
│   │   ├── app/
│   │   └── shared/
│   ├── shared/
│   └── styles/
├── public/
├── out/
├── dist/
└── docs/
```

## 数据存储

应用数据默认保存在本地：

- Windows: `%APPDATA%\\smart-to-do\\smart-todo-data.json`

## 发布说明

当前发布目标是 `Windows` 单平台桌面应用。

- 默认定位为正常桌面软件
- 关闭窗口时按普通 Windows 应用行为退出
- 托盘作为辅助入口保留

后续会补充：

- 展示页
- GitHub Releases 下载入口
