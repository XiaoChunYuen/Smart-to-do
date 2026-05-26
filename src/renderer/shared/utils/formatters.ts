export function formatReminderTime(mins: number): string {
  if (mins >= 1440) {
    return `${mins / 1440}天`;
  }
  if (mins >= 60) {
    return `${mins / 60}小时`;
  }
  return `${mins}分钟`;
}

export function getCountdown(deadline: Date): string | null {
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();

  if (diff > 0 && diff < 24 * 60 * 60 * 1000) {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours === 0 && minutes === 0) return '即将到期';
    return `剩 ${hours}时${minutes}分`;
  }
  return null;
}

export function calculateCompletionRate(tasks: { completed: boolean }[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);
}

export function getTodayInfo() {
  const now = new Date();
  const todayIndex = now.getDay() === 0 ? 6 : now.getDay() - 1;
  const currentDayNum = now.getDate();

  return {
    dateString: now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }),
    timeString: now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    fullTimeString: now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
    todayIndex,
    currentDayNum,
    weekNumber: Math.ceil((now.getDate() + new Date(now.getFullYear(), now.getMonth(), 1).getDay()) / 7)
  };
}

export function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substring(7);
}
