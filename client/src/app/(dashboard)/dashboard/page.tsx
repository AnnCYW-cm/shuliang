"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Loader2,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { contentApi } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Content } from "@/lib/types";

interface Stats {
  total: number;
  draft: number;
  ready: number;
  published: number;
}

const QUICK_ACTIONS = [
  {
    href: "/content/new",
    icon: Sparkles,
    title: "AI 创作",
    description: "用 AI 一键生成小红书笔记",
  },
  {
    href: "/research",
    icon: Search,
    title: "智能研究",
    description: "分析爆款笔记和竞品账号",
  },
  {
    href: "/content",
    icon: FileText,
    title: "内容管理",
    description: "查看和管理所有笔记",
  },
  {
    href: "/content/calendar",
    icon: CalendarDays,
    title: "发布日历",
    description: "规划发布节奏",
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const list = await contentApi.list({ page: 1 });
        const items = list.items;
        setRecent(items.slice(0, 5));
        setStats({
          total: list.total,
          draft: items.filter((c) => c.status === "draft").length,
          ready: items.filter((c) => c.status === "ready").length,
          published: items.filter((c) => c.status === "published").length,
        });
      } catch (e) {
        console.error(e);
        setStats({ total: 0, draft: 0, ready: 0, published: 0 });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <Header title="工作台" description="欢迎使用薯量工坊" />

      <div className="space-y-8 p-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="总笔记" value={stats?.total ?? 0} loading={loading} />
          <StatCard label="草稿" value={stats?.draft ?? 0} loading={loading} />
          <StatCard label="就绪" value={stats?.ready ?? 0} loading={loading} />
          <StatCard label="已发布" value={stats?.published ?? 0} loading={loading} />
        </div>

        {/* Quick Actions */}
        <section>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">
            快捷操作
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ACTIONS.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={cn(
                  "group rounded-lg border border-border bg-card p-4 transition-all",
                  "hover:border-primary/30 hover:shadow-sm"
                )}
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <action.icon className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">
                    {action.title}
                  </h3>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent / Onboarding */}
        <section>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">
            最近内容
          </h2>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : recent.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground">
                    开始你的第一篇 AI 笔记
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    输入主题，AI 将为你生成完整的小红书笔记
                  </p>
                </div>
                <Link
                  href="/content/new"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  立即创作
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {recent.map((item) => (
                <Link
                  key={item.id}
                  href={`/content/${item.id}`}
                  className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 transition-colors hover:border-primary/30"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-foreground">
                      {item.title || "未命名笔记"}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {new Date(item.updated_at).toLocaleString("zh-CN", {
                        month: "numeric",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                      })}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  loading,
}: {
  label: string;
  value: number;
  loading: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-xs font-medium text-muted-foreground">{label}</div>
        {loading ? (
          <Loader2 className="mt-2 h-5 w-5 animate-spin text-muted-foreground" />
        ) : (
          <div className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {value}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
