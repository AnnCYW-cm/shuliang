'use client';

import { Header } from '@/components/layout/header';
import { CalendarView } from '@/components/calendar/calendar-view';

export default function CalendarPage() {
  return (
    <div>
      <Header title="发布日历" description="规划你的内容发布时间" />
      <div className="p-8">
        <CalendarView />
      </div>
    </div>
  );
}
