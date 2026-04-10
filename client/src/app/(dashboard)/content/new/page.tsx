"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";

import { AIResultDisplay } from "@/components/ai/ai-result-display";
import { AIWriterPanel } from "@/components/ai/ai-writer-panel";
import { Header } from "@/components/layout/header";
import { aiApi, contentApi } from "@/lib/api";
import type {
  AIGenerateRequest,
  AIGenerateResponse,
  Style,
  Track,
} from "@/lib/types";

export default function NewContentPage() {
  return (
    <Suspense fallback={null}>
      <NewContentPageInner />
    </Suspense>
  );
}

function NewContentPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || undefined;

  const [result, setResult] = useState<AIGenerateResponse | null>(null);
  const [request, setRequest] = useState<AIGenerateRequest | null>(null);
  const [generating, setGenerating] = useState(false);
  const [regenerating, setRegenerating] = useState<"titles" | "body" | null>(null);
  const [saving, setSaving] = useState(false);

  const handleGenerate = async (data: AIGenerateRequest) => {
    setGenerating(true);
    setResult(null);
    try {
      const res = await aiApi.generate(data);
      setResult(res);
      setRequest(data);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "生成失败");
    } finally {
      setGenerating(false);
    }
  };

  const handleRegenerateTitles = async () => {
    if (!request) return;
    setRegenerating("titles");
    try {
      const res = await aiApi.regenerateTitles({
        topic: request.topic,
        track: request.track,
        style: request.style,
      });
      setResult((prev) => (prev ? { ...prev, titles: res.titles } : null));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "重新生成失败");
    } finally {
      setRegenerating(null);
    }
  };

  const handleRegenerateBody = async (selectedTitle: string) => {
    if (!request) return;
    setRegenerating("body");
    try {
      const res = await aiApi.regenerateBody({
        title: selectedTitle,
        topic: request.topic,
        track: request.track,
        style: request.style,
      });
      setResult((prev) =>
        prev ? { ...prev, body: res.body, tags: res.tags } : null
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "重新生成失败");
    } finally {
      setRegenerating(null);
    }
  };

  const handleSave = async (selectedTitle: string) => {
    if (!result || !request) return;
    setSaving(true);
    try {
      const created = await contentApi.create({
        title: selectedTitle,
        body: result.body,
        tags: result.tags,
        track: request.track as Track,
        style: request.style as Style,
        topic: request.topic,
        ai_generated: true,
        ai_titles: result.titles,
        ai_cover_suggestion: result.cover_suggestion,
      });
      toast.success("已保存为草稿");
      router.push(`/content/${created.id}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "保存失败");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Header
        title="AI 创作"
        description={
          reference ? "基于参考爆款生成同款笔记" : "用 AI 一键生成小红书笔记"
        }
      />
      <div className="mx-auto max-w-3xl space-y-6 p-6">
        <AIWriterPanel
          onGenerate={handleGenerate}
          loading={generating}
          reference={reference}
        />

        {generating && (
          <div className="rounded-lg border border-border bg-card p-8 text-center">
            <div className="mx-auto mb-3 h-1 w-32 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-1/2 animate-[shimmer_1.5s_ease-in-out_infinite] rounded-full bg-primary" />
            </div>
            <p className="text-sm text-muted-foreground">
              AI 正在创作你的笔记，预计 10-30 秒...
            </p>
          </div>
        )}

        {result && !generating && (
          <AIResultDisplay
            result={result}
            onRegenerateTitles={handleRegenerateTitles}
            onRegenerateBody={handleRegenerateBody}
            onSave={handleSave}
            regenerating={regenerating}
            saving={saving}
          />
        )}
      </div>
    </div>
  );
}
