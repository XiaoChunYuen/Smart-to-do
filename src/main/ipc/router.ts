import { registerDbHandlers } from './db.handlers';
import { registerWindowHandlers } from './window.handlers';
import { registerNotificationHandlers } from './notification.handlers';

export function setupIpcHandlers(): void {
  registerDbHandlers();
  registerWindowHandlers();
  registerNotificationHandlers();
}
