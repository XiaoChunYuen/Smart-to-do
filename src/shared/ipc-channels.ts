/**
 * IPC 通道名常量
 * 集中管理所有主进程 ↔ 渲染进程通信通道，避免拼写错误
 */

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
