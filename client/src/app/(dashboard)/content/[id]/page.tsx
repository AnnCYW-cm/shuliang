"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Copy, Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { StatusBadge } from "@/components/content/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contentApi } from "@/lib/api";
import { TRACKS } from "@/lib/constants";
import type { Content, ContentStatus, Track } from "@/lib/types";

const STATUS_TRANSITIONS: Record<ContentStatus, { next: ContentStatus; label: string }[]> = {
  draft: [{ next: "ready", label: "标记为就绪" }],
  ready: [
    { next: "published", label: "标记为已发布" },
    { next: "draft", label: "退回草稿" },
  ],
  published: [{ next: "draft", label: "退回草稿" }],
};

export default function ContentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [content, setContent] = useState<Content | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [track, setTrack] = useState<Track>("lifestyle");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await contentApi.get(id);
        setContent(data);
        setTitle(data.title);
        setBody(data.body || "");
        setTagsInput((data.tags || []).join(" "));
        setTrack(data.track);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "加载失败");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const tags = tagsInput.split(/\s+/).filter(Boolean);
      const updated = await contentApi.update(id, { title, body, tags, track });
      setContent(updated);
      toast.success("已保存");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "保存失败");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (newStatus: ContentStatus) => {
    setUpdatingStatus(true);
    try {
      const updated = await contentApi.updateStatus(id, newStatus);
      setContent(updated);
      toast.success("状态已更新");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "更新失败");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleCopy = async () => {
    try {
      const data = await contentApi.getCopyData(id);
      await navigator.clipboard.writeText(data.full_text);
      toast.success("已复制到剪贴板");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "复制失败");
    }
  };

  if (loading) {
    return (
      <div>
        <Header title="加载中..." />
        <div className="space-y-4 p-6">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div>
        <Header title="笔记不存在" />
      </div>
    );
  }

  const transitions = STATUS_TRANSITIONS[content.status as ContentStatus] || [];

  return (
    <div>
      <Header
        title={content.title || "未命名笔记"}
        action={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => router.push("/content")}>
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              返回
            </Button>
            <Button size="sm" onClick={handleSave} disabled={saving}>
              {saving ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-1.5 h-4 w-4" />
              )}
              保存
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 p-6 lg:grid-cols-3">
        {/* Main editor */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="space-y-2">
                <Label htmlFor="title">标题</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="body">正文</Label>
                <Textarea
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={16}
                  className="font-mono text-sm leading-relaxed"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">标签（空格分隔）</Label>
                <Input
                  id="tags"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="例如：每日穿搭 好物分享"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Status */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  状态
                </span>
                <StatusBadge status={content.status as ContentStatus} />
              </div>
              {transitions.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    {transitions.map((t) => (
                      <Button
                        key={t.next}
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => handleStatusChange(t.next)}
                        disabled={updatingStatus}
                      >
                        {t.label}
                      </Button>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Metadata */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="space-y-2">
                <Label htmlFor="track-select" className="text-xs text-muted-foreground">
                  赛道
                </Label>
                <Select value={track} onValueChange={(v) => setTrack(v as Track)}>
                  <SelectTrigger id="track-select">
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
              <div className="space-y-1 text-xs text-muted-foreground">
                <div>创建于 {new Date(content.created_at).toLocaleString("zh-CN")}</div>
                <div>更新于 {new Date(content.updated_at).toLocaleString("zh-CN")}</div>
                {content.published_at && (
                  <div>
                    发布于 {new Date(content.published_at).toLocaleString("zh-CN")}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Copy */}
          <Card>
            <CardContent className="p-5">
              <Button onClick={handleCopy} variant="outline" className="w-full">
                <Copy className="mr-2 h-4 w-4" />
                一键复制到剪贴板
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                复制后可直接粘贴到小红书 App
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
