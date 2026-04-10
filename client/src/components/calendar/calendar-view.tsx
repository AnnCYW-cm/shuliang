'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDay, isAfter, isBefore, addDays } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Clock, FileText, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { calendarApi, contentApi } from '@/lib/api';
import { TRACKS, STATUS_CONFIG } from '@/lib/constants';
import type { Content } from '@/lib/types';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  draft: { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-400' },
  ready: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500' },
  published: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
};

export function CalendarView() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const fetchCalendar = async () => {
      setLoading(true);
      try {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        const data = await calendarApi.getMonth(year, month);
        setContents(data);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchCalendar();
  }, [currentDate]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDayOfWeek = getDay(monthStart);

  const totalCells = startDayOfWeek + days.length;
  const rows = Math.ceil(totalCells / 7);
  const endPadding = rows * 7 - totalCells;

  const getContentsForDay = (day: Date) => {
    return contents.filter((c) => {
      if (c.planned_publish_date && isSameDay(new Date(c.planned_publish_date), day)) return true;
      if (c.published_at && isSameDay(new Date(c.published_at), day)) return true;
      return false;
    });
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToday = () => {
    setCurrentDate(new Date());
  };

  // Upcoming & recent items for the bottom panel
  const today = new Date();
  const upcoming = contents
    .filter((c) => {
      const d = c.planned_publish_date ? new Date(c.planned_publish_date) : null;
      return d && (isSameDay(d, today) || isAfter(d, today)) && c.status !== 'published';
    })
    .sort((a, b) => new Date(a.planned_publish_date!).getTime() - new Date(b.planned_publish_date!).getTime());

  const recentPublished = contents
    .filter((c) => c.status === 'published' && c.published_at)
    .sort((a, b) => new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime());

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const getTrackEmoji = (track: string) => {
    return TRACKS.find((t) => t.value === track)?.emoji || '📝';
  };

  const handleQuickCreate = async (day: Date) => {
    if (creating) return;
    setCreating(true);
    try {
      const dateStr = format(day, 'yyyy-MM-dd');
      const created = await contentApi.create({
        title: `${format(day, 'M月d日')}待排内容`,
        track: 'lifestyle',
        planned_publish_date: dateStr,
      });
      router.push(`/content/${created.id}`);
    } catch (e: any) {
      toast({ title: '创建失败', description: e.message, variant: 'destructive' });
      setCreating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Calendar Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-gray-900">
            {format(currentDate, 'yyyy年MM月', { locale: zhCN })}
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={goToday}
            className="ml-2 rounded-lg text-xs"
          >
            今天
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={prevMonth} className="h-9 w-9 rounded-lg">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={nextMonth} className="h-9 w-9 rounded-lg">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px rounded-2xl border border-gray-200 bg-gray-200 overflow-hidden">
        {/* Weekday headers */}
        {weekDays.map((day) => (
          <div key={day} className="bg-gray-50 py-3 text-center text-sm font-semibold text-gray-500">
            {day}
          </div>
        ))}

        {/* Empty cells for start offset */}
        {Array.from({ length: startDayOfWeek }).map((_, i) => (
          <div key={`empty-start-${i}`} className="min-h-[80px] sm:min-h-[120px] bg-white" />
        ))}

        {/* Day cells */}
        {days.map((day) => {
          const dayContents = getContentsForDay(day);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={day.toISOString()}
              className={`group/cell min-h-[80px] sm:min-h-[120px] bg-white p-1 sm:p-2 transition-colors hover:bg-gray-50/50 ${
                isToday ? 'ring-2 ring-inset ring-indigo-500 bg-indigo-50/30' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div
                  className={`text-sm font-semibold ${
                    isToday
                      ? 'flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white'
                      : 'text-gray-700 pl-1'
                  }`}
                >
                  {format(day, 'd')}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleQuickCreate(day); }}
                  className="flex sm:hidden sm:group-hover/cell:flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 hover:bg-indigo-200 active:bg-indigo-300 transition-colors"
                  title="快速创建内容"
                  disabled={creating}
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-1">
                {dayContents.slice(0, 3).map((c) => {
                  const colors = STATUS_COLORS[c.status] || STATUS_COLORS.draft;
                  return (
                    <Link
                      key={c.id}
                      href={`/content/${c.id}`}
                      className={`flex items-center gap-1.5 rounded-lg ${colors.bg} px-2 py-1 text-xs ${colors.text} truncate hover:opacity-80 transition-opacity`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot} shrink-0`} />
                      <span className="truncate">{c.title}</span>
                    </Link>
                  );
                })}
                {dayContents.length > 3 && (
                  <span className="block text-xs text-gray-400 pl-1">+{dayContents.length - 3} 更多</span>
                )}
              </div>
            </div>
          );
        })}

        {/* Empty cells at the end */}
        {Array.from({ length: endPadding }).map((_, i) => (
          <div key={`empty-end-${i}`} className="min-h-[80px] sm:min-h-[120px] bg-white" />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gray-400" />
          草稿
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          待发布
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          已发布
        </div>
      </div>

      {/* Bottom panels: Upcoming + Recent */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Upcoming */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-bold text-gray-900">待发布排期</h3>
          </div>
          {upcoming.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-400">
              本月暂无待发布内容
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((c) => {
                const colors = STATUS_COLORS[c.status] || STATUS_COLORS.draft;
                return (
                  <Link
                    key={c.id}
                    href={`/content/${c.id}`}
                    className="flex items-center gap-4 rounded-xl p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-center shrink-0">
                      <div className="text-2xl font-bold text-gray-900">
                        {format(new Date(c.planned_publish_date!), 'd')}
                      </div>
                      <div className="text-xs text-gray-400">
                        {format(new Date(c.planned_publish_date!), 'EEE', { locale: zhCN })}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{c.title}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                        <span>{getTrackEmoji(c.track)} {TRACKS.find(t => t.value === c.track)?.label}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
                          {STATUS_CONFIG[c.status as keyof typeof STATUS_CONFIG]?.label}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Published */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <FileText className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-bold text-gray-900">已发布记录</h3>
          </div>
          {recentPublished.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-400">
              本月暂无已发布内容
            </div>
          ) : (
            <div className="space-y-3">
              {recentPublished.map((c) => (
                <Link
                  key={c.id}
                  href={`/content/${c.id}`}
                  className="flex items-center gap-4 rounded-xl p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="text-center shrink-0">
                    <div className="text-2xl font-bold text-green-600">
                      {format(new Date(c.published_at!), 'd')}
                    </div>
                    <div className="text-xs text-gray-400">
                      {format(new Date(c.published_at!), 'EEE', { locale: zhCN })}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{c.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                      <span>{getTrackEmoji(c.track)} {TRACKS.find(t => t.value === c.track)?.label}</span>
                      <span>·</span>
                      <span>{format(new Date(c.published_at!), 'HH:mm')} 发布</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    已发布
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
