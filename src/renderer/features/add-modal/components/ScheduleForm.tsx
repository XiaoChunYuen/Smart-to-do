import { Clock } from 'lucide-react';
import { useMemo } from 'react';

interface ScheduleFormProps {
  title: string;
  setTitle: (v: string) => void;
  start: string;
  setStart: (v: string) => void;
  end: string;
  setEnd: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
  onSubmit: () => void;
}

function formatDuration(start: string, end: string): string | null {
  if (!start || !end) return null;
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let diff = (eh * 60 + em) - (sh * 60 + sm);
  if (diff < 0) diff += 24 * 60;
  if (diff <= 0) return null;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  if (h === 0) return `${m} 分钟`;
  if (m === 0) return `${h} 小时`;
  return `${h} 小时 ${m} 分`;
}

export function ScheduleForm({
  title, setTitle, start, setStart, end, setEnd, location, setLocation, onSubmit,
}: ScheduleFormProps) {
  const duration = useMemo(() => formatDuration(start, end), [start, end]);

  const handleStartChange = (val: string) => {
    setStart(val);
    if (end && val > end) {
      const [h, m] = val.split(':').map(Number);
      const nextH = (h + 1) % 24;
      setEnd(`${String(nextH).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
  };

  return (
    <div className="p-5 flex-1">
      <div className="bg-white rounded-3xl p-5 shadow-sm space-y-5">
        <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">日程标题</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm"
                placeholder="例如：下午开会"
              />
            </div>

            {/* Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">开始时间</label>
                <div className="relative">
                  <input
                    type="time"
                    value={start}
                    onChange={e => handleStartChange(e.target.value)}
                    className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute"
                  />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">结束时间</label>
                <div className="relative">
                  <input
                    type="time"
                    value={end}
                    onChange={e => setEnd(e.target.value)}
                    className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute"
                  />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Duration hint */}
            {duration && (
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-blue-500 font-medium bg-blue-50 rounded-xl py-1.5">
                <Clock className="w-3.5 h-3.5" />
                共 {duration}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">地点 (选填)</label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm"
                placeholder="例如：B201"
              />
            </div>
            <button
              onClick={onSubmit}
              disabled={!title || !start || !end}
              className="w-full mt-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              保存日程
            </button>
          </div>
        </div>
      </div>
  );
}
