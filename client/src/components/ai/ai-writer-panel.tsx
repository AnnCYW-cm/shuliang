"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STYLES, TRACKS } from "@/lib/constants";
import type { AIGenerateRequest, Style, Track } from "@/lib/types";

interface AIWriterPanelProps {
  onGenerate: (data: AIGenerateRequest) => void;
  loading: boolean;
  reference?: string;
}

export function AIWriterPanel({ onGenerate, loading, reference }: AIWriterPanelProps) {
  const [topic, setTopic] = useState("");
  const [track, setTrack] = useState<Track>("lifestyle");
  const [style, setStyle] = useState<Style>("educational");
  const [extra, setExtra] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate({
      topic: topic.trim(),
      track,
      style,
      extra_requirements: extra.trim() || undefined,
      reference,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {reference && (
            <div className="rounded-md border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
              <span className="font-medium text-primary">参考爆款：</span>
              将基于研究结果生成同款笔记
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="topic">笔记主题</Label>
            <Input
              id="topic"
              placeholder="例如：北京周末小众咖啡店探店"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
              minLength={2}
              maxLength={200}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="track">赛道</Label>
              <Select value={track} onValueChange={(v) => setTrack(v as Track)}>
                <SelectTrigger id="track">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRACKS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.emoji} {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="style">风格</Label>
              <Select value={style} onValueChange={(v) => setStyle(v as Style)}>
                <SelectTrigger id="style">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STYLES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="extra">补充要求（可选）</Label>
            <Textarea
              id="extra"
              placeholder="例如：突出性价比，适合学生党"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              rows={3}
            />
          </div>

          <Button type="submit" disabled={loading || !topic.trim()} className="w-full">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                AI 创作中...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                开始生成
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
