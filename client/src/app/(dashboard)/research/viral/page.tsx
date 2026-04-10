"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { ResearchForm } from "@/components/research/research-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { researchApi } from "@/lib/api";
import type { ResearchReport } from "@/lib/types";

interface ViralData {
  query: string;
  summary: string;
  viral_notes: {
    title: string;
    estimated_likes: string;
    key_elements: string[];
    why_viral: string;
  }[];
  title_patterns: string[];
  content_structure: {
    opening: string;
    middle: string;
    ending: string;
  };
  cover_features: string[];
  replication_tips: string[];
}

export default function ViralPage() {
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: { query: string; track: string | undefined }) => {
    setLoading(true);
    try {
      const res = await researchApi.viral(data);
      setReport(res);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "分析失败");
    } finally {
      setLoading(false);
    }
  };

  const result = report?.result_data as unknown as ViralData | undefined;

  return (
    <div>
      <Header
        title="爆款拆解"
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
          inputLabel="主题"
          inputPlaceholder="例如：一人食、新手化妆、考研学习"
          buttonLabel="拆解爆款"
          loading={loading}
          onSubmit={handleSubmit}
        />

        {loading && (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              AI 正在拆解爆款笔记，预计 15-30 秒...
            </CardContent>
          </Card>
        )}

        {result && !loading && (
          <div className="space-y-4">
            {/* Summary + CTA */}
            <Card>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">主题</div>
                    <div className="mt-1 text-xl font-semibold text-foreground">
                      {result.query}
                    </div>
                  </div>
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
                <p className="text-sm text-muted-foreground">{result.summary}</p>
              </CardContent>
            </Card>

            {/* Viral notes */}
            {result.viral_notes?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">爆款案例</h3>
                  <div className="space-y-3">
                    {result.viral_notes.map((note, i) => (
                      <div
                        key={i}
                        className="rounded-md border border-border p-3 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 text-sm font-medium text-foreground">
                            {note.title}
                          </div>
                          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            ❤ {note.estimated_likes}
                          </span>
                        </div>
                        {note.key_elements?.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {note.key_elements.map((el, j) => (
                              <span
                                key={j}
                                className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
                              >
                                {el}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">爆款原因：</span>
                          {note.why_viral}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Title patterns */}
            {result.title_patterns?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">标题套路</h3>
                  <ul className="space-y-2">
                    {result.title_patterns.map((p, i) => (
                      <li
                        key={i}
                        className="flex gap-2 rounded-md bg-muted/50 p-3 text-sm text-foreground"
                      >
                        <span className="text-primary">{i + 1}.</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Content structure */}
            {result.content_structure && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">内容结构</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-xs font-medium text-primary">开头</div>
                      <p className="mt-1 text-foreground">
                        {result.content_structure.opening}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-primary">中间</div>
                      <p className="mt-1 text-foreground">
                        {result.content_structure.middle}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-primary">结尾</div>
                      <p className="mt-1 text-foreground">
                        {result.content_structure.ending}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Cover features */}
            {result.cover_features?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">封面特征</h3>
                  <ul className="space-y-1.5">
                    {result.cover_features.map((f, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm text-foreground"
                      >
                        <span className="text-primary">·</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Replication tips */}
            {result.replication_tips?.length > 0 && (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-sm font-medium text-foreground">复制建议</h3>
                  <ul className="space-y-2">
                    {result.replication_tips.map((tip, i) => (
                      <li
                        key={i}
                        className="flex gap-2 rounded-md bg-muted/50 p-3 text-sm text-foreground"
                      >
                        <span className="text-primary">{i + 1}.</span>
                        {tip}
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
