"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Loader2, Search } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { researchApi } from "@/lib/api";
import { TRACKS } from "@/lib/constants";
import type { ResearchReport } from "@/lib/types";

interface CompetitorData {
  account_name: string;
  follower_range: string;
  note_count_range: string;
  positioning: string;
  content_style: string;
  strengths: string[];
  content_categories: { category: string; percentage: number; description: string }[];
  posting_pattern: {
    frequency: string;
    best_time: string;
    description: string;
  };
  top_notes_features: string[];
  actionable_insights: string[];
}

export default function CompetitorPage() {
  const [accountName, setAccountName] = useState("");
  const [track, setTrack] = useState<string>("all");
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName.trim()) return;
    setLoading(true);
    try {
      const res = await researchApi.competitor({
        account_name: accountName.trim(),
        track: track === "all" ? undefined : track,
      });
      setReport(res);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "分析失败");
    } finally {
      setLoading(false);
    }
  };

  const result = report?.result_data as unknown as CompetitorData | undefined;

  return (
    <div>
      <Header
        title="竞品分析"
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
        <Card>
          <CardContent className="p-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-[1fr_180px]">
                <div className="space-y-2">
                  <Label htmlFor="account">小红书账号名</Label>
                  <Input
                    id="account"
                    placeholder="例如：xxx美妆日记"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    required
                    minLength={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="track">赛道（可选）</Label>
                  <Select value={track} onValueChange={setTrack}>
                    <SelectTrigger id="track">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部</SelectItem>
                      {TRACKS.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.emoji} {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" disabled={loading || !accountName.trim()}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    分析中...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-4 w-4" />
                    分析账号
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {loading && (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              AI 正在分析账号，预计 15-30 秒...
            </CardContent>
          </Card>
        )}

        {result && !loading && (
          <div className="space-y-4">
            {/* Header */}
            <Card>
              <CardContent className="space-y-4 p-5">
                <div>
                  <div className="text-xs text-muted-foreground">账号</div>
                  <div className="mt-1 text-2xl font-semibold text-foreground">
                    {result.account_name}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground">粉丝量级</div>
                    <div className="mt-1 font-medium text-foreground">
                      {result.follower_range}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">笔记数量</div>
                    <div className="mt-1 font-medium text-foreground">
                      {result.note_count_range}
                    </div>
                  </div>
                </div>
                <div className="space-y-1 border-t border-border pt-3">
                  <div className="text-xs text-muted-foreground">定位</div>
                  <p className="text-sm text-foreground">{result.positioning}</p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">内容风格</div>
                  <p className="text-sm text-foreground">{result.content_style}</p>
                </div>
              </CardContent>
            </Card>

            {/* Strengths */}
            {result.strengths?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">核心优势</h3>
                  <ul className="space-y-1.5">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm text-foreground">
                        <span className="text-primary">·</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Content categories */}
            {result.content_categories?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">内容分布</h3>
                  <div className="space-y-2">
                    {result.content_categories.map((c, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-foreground">
                            {c.category}
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {c.percentage}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${c.percentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Posting pattern */}
            {result.posting_pattern && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">发布规律</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">频率</div>
                      <div className="mt-1 font-medium text-foreground">
                        {result.posting_pattern.frequency}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">最佳时间</div>
                      <div className="mt-1 font-medium text-foreground">
                        {result.posting_pattern.best_time}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {result.posting_pattern.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Top notes features */}
            {result.top_notes_features?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">爆款笔记特征</h3>
                  <ul className="space-y-1.5">
                    {result.top_notes_features.map((f, i) => (
                      <li key={i} className="flex gap-2 text-sm text-foreground">
                        <span className="text-primary">·</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Actionable insights */}
            {result.actionable_insights?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">可借鉴点</h3>
                  <ul className="space-y-2">
                    {result.actionable_insights.map((i, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2 rounded-md bg-muted/50 p-3 text-sm text-foreground"
                      >
                        <span className="text-primary">{idx + 1}.</span>
                        {i}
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
