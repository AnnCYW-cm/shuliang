"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { ResearchForm } from "@/components/research/research-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { researchApi } from "@/lib/api";
import type { ResearchReport } from "@/lib/types";

interface TrendingData {
  keyword: string;
  heat_level: string;
  heat_score: number;
  trend_direction: string;
  summary: string;
  related_topics: { topic: string; heat_score: number; description: string }[];
  hot_tags: string[];
  content_suggestions: string[];
  weekly_trend: { period: string; score: number }[];
}

export default function TrendingPage() {
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: { query: string; track: string | undefined }) => {
    setLoading(true);
    try {
      const res = await researchApi.trending(data);
      setReport(res);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "分析失败");
    } finally {
      setLoading(false);
    }
  };

  const result = report?.result_data as unknown as TrendingData | undefined;

  return (
    <div>
      <Header
        title="热门趋势分析"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/research">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              返回
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-4xl space-y-6 p-6">
        <ResearchForm
          inputLabel="关键词"
          inputPlaceholder="例如：露营、冷萃咖啡、多巴胺穿搭"
          buttonLabel="分析热度"
          loading={loading}
          onSubmit={handleSubmit}
        />

        {loading && (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              AI 正在联网搜索分析，预计 15-30 秒...
            </CardContent>
          </Card>
        )}

        {result && !loading && (
          <div className="space-y-4">
            {/* Summary */}
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">关键词</div>
                    <div className="mt-1 text-2xl font-semibold text-foreground">
                      {result.keyword}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">热度评分</div>
                    <div className="mt-1 text-2xl font-semibold text-primary tabular-nums">
                      {result.heat_score}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendDirection direction={result.trend_direction} />
                  <span className="text-muted-foreground">{result.summary}</span>
                </div>
              </CardContent>
            </Card>

            {/* Weekly trend */}
            {result.weekly_trend?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">趋势走向</h3>
                  <div className="space-y-2">
                    {result.weekly_trend.map((w) => (
                      <div key={w.period} className="flex items-center gap-3">
                        <div className="w-16 text-xs text-muted-foreground">
                          {w.period}
                        </div>
                        <div className="flex-1 h-6 rounded-md bg-muted relative overflow-hidden">
                          <div
                            className="h-full bg-primary/30"
                            style={{ width: `${w.score}%` }}
                          />
                          <div className="absolute inset-0 flex items-center px-2 text-xs font-medium text-foreground">
                            {w.score}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Related topics */}
            {result.related_topics?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">相关热门话题</h3>
                  <div className="space-y-2">
                    {result.related_topics.map((t, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-3 rounded-md border border-border p-3"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium text-foreground">
                            {t.topic}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {t.description}
                          </div>
                        </div>
                        <span className="text-xs font-medium text-primary tabular-nums">
                          {t.heat_score}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Hot tags */}
            {result.hot_tags?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">热门标签</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.hot_tags.map((tag, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Content suggestions */}
            {result.content_suggestions?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-foreground">内容方向建议</h3>
                    <Button size="sm" asChild>
                      <Link
                        href={`/content/new?reference=${encodeURIComponent(
                          JSON.stringify(result)
                        )}`}
                      >
                        <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                        生成同款
                      </Link>
                    </Button>
                  </div>
                  <ul className="space-y-2">
                    {result.content_suggestions.map((s, i) => (
                      <li
                        key={i}
                        className="flex gap-2 rounded-md bg-muted/50 p-3 text-sm text-foreground"
                      >
                        <span className="text-primary">{i + 1}.</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TrendDirection({ direction }: { direction: string }) {
  if (direction === "rising") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
        <TrendingUp className="h-3 w-3" />
        上升
      </span>
    );
  }
  if (direction === "declining") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/10 px-2 py-0.5 text-xs font-medium text-orange-700 dark:text-orange-400">
        <TrendingDown className="h-3 w-3" />
        下降
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      平稳
    </span>
  );
}
