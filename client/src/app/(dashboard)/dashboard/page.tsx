'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Sparkles, CalendarDays, Search, Plus, TrendingUp, ArrowRight, Zap } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { contentApi } from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, draft: 0, ready: 0, published: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [all, drafts, ready, published] = await Promise.all([
          contentApi.list({ page: 1 }),
          contentApi.list({ page: 1, status: 'draft' }),
          contentApi.list({ page: 1, status: 'ready' }),
          contentApi.list({ page: 1, status: 'published' }),
        ]);
        setStats({
          total: all.total,
          draft: drafts.total,
          ready: ready.total,
          published: published.total,
        });
      } catch {
        // ignore
      } finally {
        setLoaded(true);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <Header
        title="工作台"
        description="欢迎回到 Wootile Redbook，开始今天的创作吧"
        action={
          <Link href="/content/new">
            <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-sm px-5">
              <Plus className="mr-2 h-4 w-4" />
              AI 创作
            </Button>
          </Link>
        }
      />

      <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-10 text-white">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-5 w-5" />
              <span className="text-sm font-medium text-white/80">AI 内容工厂</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">一键生成小红书爆款内容</h2>
            <p className="text-lg text-white/70 mb-6 max-w-xl">
              输入一个主题，AI 为你生成标题、正文、标签和封面建议，分钟级产出高质量笔记
            </p>
            <Link href="/content/new">
              <Button size="lg" className="bg-white text-indigo-700 hover:bg-white/90 shadow-lg px-8 h-12 text-base font-semibold">
                <Sparkles className="mr-2 h-5 w-5" />
                开始 AI 创作
              </Button>
            </Link>
          </div>
          <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -right-5 -bottom-20 h-40 w-40 rounded-full bg-white/10 blur-xl" />
        </div>

        {/* New User Onboarding */}
        {loaded && stats.total === 0 && (
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-violet-50/80 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-2">快速上手指南</h3>
            <p className="text-sm text-gray-500 mb-5">只需 3 步，开始你的小红书内容创作之旅</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  step: 1,
                  title: 'AI 生成内容',
                  desc: '输入主题，AI 自动生成标题、正文和标签',
                  href: '/content/new',
                  cta: '开始创作',
                },
                {
                  step: 2,
                  title: '编辑和排期',
                  desc: '微调内容细节，设置计划发布日期',
                  href: '/content',
                  cta: '查看内容',
                },
                {
                  step: 3,
                  title: '复制去发布',
                  desc: '一键复制文案，粘贴到小红书发布',
                  href: '/content',
                  cta: '内容管理',
                },
              ].map((item) => (
                <Link key={item.step} href={item.href}>
                  <div className="group rounded-xl bg-white border border-gray-100 p-5 hover:shadow-md transition-all h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                        {item.step}
                      </span>
                      <span className="text-sm font-semibold text-gray-800">{item.title}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">{item.desc}</p>
                    <span className="text-xs font-medium text-indigo-600 group-hover:text-indigo-700">
                      {item.cta} <ArrowRight className="inline h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {[
            { label: '全部内容', value: stats.total, icon: FileText, bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-600' },
            { label: '草稿', value: stats.draft, icon: FileText, bg: 'bg-slate-500', light: 'bg-slate-50', text: 'text-slate-600' },
            { label: '待发布', value: stats.ready, icon: CalendarDays, bg: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-600' },
            { label: '已发布', value: stats.published, icon: TrendingUp, bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-600' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white border border-gray-100 p-7 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.light}`}>
                  <s.icon className={`h-7 w-7 ${s.text}`} />
                </div>
                <div>
                  <p className="text-5xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-sm text-gray-400 mt-1">{s.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions - 2x2 Grid, bigger cards */}
        <div>
          <h2 className="mb-5 text-xl font-bold text-gray-800">快捷操作</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              {
                href: '/content/new',
                icon: Sparkles,
                color: 'text-purple-600',
                bg: 'bg-gradient-to-br from-purple-50 to-fuchsia-50',
                iconBg: 'bg-purple-100',
                title: 'AI 智能创作',
                desc: '输入一个主题，AI 自动生成3个候选标题、完整正文、推荐标签和封面建议，一站式完成内容创作',
              },
              {
                href: '/content',
                icon: FileText,
                color: 'text-blue-600',
                bg: 'bg-gradient-to-br from-blue-50 to-sky-50',
                iconBg: 'bg-blue-100',
                title: '内容管理',
                desc: '查看所有创作内容，按状态和赛道筛选，编辑修改、一键复制文案去小红书发布',
              },
              {
                href: '/content/calendar',
                icon: CalendarDays,
                color: 'text-orange-600',
                bg: 'bg-gradient-to-br from-orange-50 to-amber-50',
                iconBg: 'bg-orange-100',
                title: '发布日历',
                desc: '月历视图查看排期计划，合理安排每周发布节奏，保持稳定的更新频率',
              },
              {
                href: '/research',
                icon: Search,
                color: 'text-emerald-600',
                bg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
                iconBg: 'bg-emerald-100',
                title: '智能调研',
                desc: 'AI 联网分析热词趋势、解构爆款笔记成功要素',
              },
            ].map((action) => (
              <Link key={action.href} href={action.href}>
                <div className={`group relative rounded-2xl ${action.bg} border border-gray-100/50 p-8 transition-all hover:shadow-xl hover:scale-[1.01] h-full`}>
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${action.iconBg} mb-5`}>
                    <action.icon className={`h-7 w-7 ${action.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{action.desc}</p>
                  <div className="mt-5 flex items-center text-sm font-semibold text-gray-400 group-hover:text-indigo-600 transition-colors">
                    进入使用
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
