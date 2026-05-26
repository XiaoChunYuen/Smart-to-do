/**
 * 跨进程共享常量
 */

import type { ImportanceConfig } from './types';

export const QUOTES = [
  "纵有狂风拔地起，我亦乘风破万里。",
  "流水不争先，争的是滔滔不绝。",
  "种一棵树最好的时间是十年前，其次是现在。",
  "星光不问赶路人，时光不负有心人。",
  "不要等待机会，而要创造机会。",
  "心之所向，素履以往；生如逆旅，一苇以航。"
];

export const SCHEDULE_COLORS = [
  'bg-[#D4E5F7]/70 text-[#3D5A80]',   // 雾霾蓝
  'bg-[#D5E4D4]/70 text-[#4A6B4A]',   // 灰豆绿
  'bg-[#F2E2D4]/70 text-[#7A5C3C]',   // 奶油杏
  'bg-[#E4D5E2]/70 text-[#6B4E7A]',   // 雾紫
  'bg-[#D4E4E0]/70 text-[#3D6A6A]',   // 薄荷灰
  'bg-[#E2D5D5]/70 text-[#7A4E4E]',   // 藕粉
  'bg-[#E8D5C4]/70 text-[#7A5C3C]',   // 暖沙
];

export const WEEK_DAYS = ['一', '二', '三', '四', '五', '六', '日'];

export const IMPORTANCE_CONFIG: Record<string, ImportanceConfig> = {
  high: {
    label: '高',
    color: 'bg-red-500',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-500',
    shadowColor: 'shadow-red-500/30'
  },
  medium: {
    label: '中',
    color: 'bg-orange-400',
    bgColor: 'bg-[#FF8C00]',
    borderColor: 'border-[#FF8C00]',
    shadowColor: 'shadow-[#FF8C00]/30'
  },
  low: {
    label: '低',
    color: 'bg-blue-400',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-500',
    shadowColor: 'shadow-blue-500/30'
  }
};

export const REMINDER_OPTIONS = [15, 30, 60, 1440];
