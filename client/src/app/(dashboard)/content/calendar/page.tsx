"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { StatusBadge } from "@/components/content/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { calendarApi } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Content, ContentStatus } from "@/lib/types";

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

export default function CalendarPage() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  const [items, setItems] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await calendarApi.getMonth(year, month);
        setItems(data);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "加载失败");
      } finally {
        setLoading(false);
      }
    })();
  }, [year, month]);

  const cells = useMemo(() => {
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const startWeekday = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const result: { day: number | null; date: string }[] = [];
    for (let i = 0; i < startWeekday; i++) {
      result.push({ day: null, date: "" });
    }
    for (let d = 1; d <= totalDays; d++) {
      const date = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      result.push({ day: d, date });
    }
    return result;
  }, [year, month]);

  const itemsByDate = useMemo(() => {
    const map: Record<string, Content[]> = {};
    for (const item of items) {
      const date = item.published_at?.slice(0, 10) || item.planned_publish_date;
      if (!date) continue;
      (map[date] ||= []).push(item);
    }
    return map;
  }, [items]);

  const upcoming = items
    .filter((i) => i.status !== "published" && i.planned_publish_date)
    .sort((a, b) =>
      (a.planned_publish_date || "").localeCompare(b.planned_publish_date || "")
    );

  const published = items
    .filter((i) => i.status === "published")
    .sort((a, b) => (b.published_at || "").localeCompare(a.published_at || ""));

  const handlePrev = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNext = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const today = new Date();
  const todayDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div>
      <Header
        title="发布日历"
        description="规划你的内容发布节奏"
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrev}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="min-w-[100px] text-center text-sm font-medium">
              {year} 年 {month} 月
            </div>
            <Button variant="outline" size="sm" onClick={handleNext}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_280px]">
        {/* Calendar grid */}
        <div className="rounded-lg border border-border bg-card">
          {/* Weekday header */}
          <div className="grid grid-cols-7 border-b border-border">
            {WEEKDAYS.map((w) => (
              <div
                key={w}
                className="p-2 text-center text-xs font-medium text-muted-foreground"
              >
                {w}
              </div>
            ))}
          </div>
          {/* Days */}
          <div className="grid grid-cols-7">
            {cells.map((cell, i) => {
              const dayItems = cell.date ? itemsByDate[cell.date] || [] : [];
              const isToday = cell.date === todayDate;
              return (
                <div
                  key={i}
                  className={cn(
                    "min-h-[90px] border-b border-r border-border p-1.5",
                    (i + 1) % 7 === 0 && "border-r-0",
                    !cell.day && "bg-muted/30"
                  )}
                >
                  {cell.day && (
                    <>
                      <div
                        className={cn(
                          "mb-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs",
                          isToday
                            ? "bg-primary text-primary-foreground font-medium"
                            : "text-muted-foreground"
                        )}
                      >
                        {cell.day}
                      </div>
                      <div className="space-y-0.5">
                        {dayItems.slice(0, 3).map((item) => (
                          <Link
                            key={item.id}
                            href={`/content/${item.id}`}
                            className="block truncate rounded bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary hover:bg-primary/20"
                          >
                            {item.title || "未命名"}
                          </Link>
                        ))}
                        {dayItems.length > 3 && (
                          <div className="px-1.5 text-[10px] text-muted-foreground">
                            +{dayItems.length - 3} 条
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Side panels */}
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-3 p-4">
              <h3 className="text-sm font-medium text-foreground">
                待发布 <span className="text-muted-foreground">({upcoming.length})</span>
              </h3>
              {loading ? (
                <Skeleton className="h-20 w-full" />
              ) : upcoming.length === 0 ? (
                <p className="text-xs text-muted-foreground">本月暂无计划发布</p>
              ) : (
                <div className="space-y-2">
                  {upcoming.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      href={`/content/${item.id}`}
                      className="block rounded-md border border-border p-2 transition-colors hover:border-primary/30"
                    >
                      <div className="truncate text-xs font-medium text-foreground">
                        {item.title || "未命名"}
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[10px] text-muted-foreground">
                          {item.planned_publish_date}
                        </span>
                        <StatusBadge status={item.status as ContentStatus} />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-4">
              <h3 className="text-sm font-medium text-foreground">
                已发布 <span className="text-muted-foreground">({published.length})</span>
              </h3>
              {loading ? (
                <Skeleton className="h-20 w-full" />
              ) : published.length === 0 ? (
                <p className="text-xs text-muted-foreground">本月暂无已发布</p>
              ) : (
                <div className="space-y-2">
                  {published.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      href={`/content/${item.id}`}
                      className="block rounded-md border border-border p-2 transition-colors hover:border-primary/30"
                    >
                      <div className="truncate text-xs font-medium text-foreground">
                        {item.title || "未命名"}
                      </div>
                      <div className="mt-1 text-[10px] text-muted-foreground">
                        {item.published_at?.slice(0, 10)}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
