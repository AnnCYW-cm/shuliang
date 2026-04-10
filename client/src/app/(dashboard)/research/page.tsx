'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { TrendingUp, Flame, ArrowRight } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { researchApi } from '@/lib/api';
import type { ResearchReport } from '@/lib/types';

export default function ResearchPage() {
  const [reports, setReports] = useState<ResearchReport[]>([]);

  useEffect(() => {
    researchApi.listReports().then((res) => setReports(res.items)).catch(() => {});
  }, []);

  const tools = [
    {
      href: '/research/trending',
      icon: TrendingUp,
      color: 'text-blue-600 bg-blue-50',
      title: '热词趋势',
      description: '分析关键词热度和趋势走向',
    },
    {
      href: '/research/viral',
      icon: Flame,
      color: 'text-orange-600 bg-orange-50',
      title: '爆款拆解',
      description: '拆解爆款笔记的成功要素',
    },
  ];

  const typeLabel: Record<string, string> = {
    trending: '热词趋势',
    competitor: '竞品分析',
    viral: '爆款拆解',
  };

  return (
    <div>
      <Header title="智能调研" description="AI 驱动的小红书市场洞察" />
      <div className="p-6 space-y-6">
        {/* Tools */}
        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="flex items-center gap-4 pt-6">
                  <div className={`rounded-lg p-3 ${tool.color}`}>
                    <tool.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{tool.title}</p>
                    <p className="text-xs text-gray-500">{tool.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Recent Reports */}
        {reports.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>最近调研</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reports.slice(0, 10).map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{typeLabel[r.report_type]}</Badge>
                      <span className="font-medium text-sm">{r.query_input}</span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {format(new Date(r.created_at), 'MM/dd HH:mm')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
