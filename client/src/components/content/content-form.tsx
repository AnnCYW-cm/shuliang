'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TRACKS, STYLES } from '@/lib/constants';
import { contentApi } from '@/lib/api';
import type { Content, Track, Style } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface ContentFormProps {
  content?: Content;
  initialData?: {
    title?: string;
    body?: string;
    tags?: string[];
    track?: Track;
    style?: Style;
    topic?: string;
    ai_generated?: boolean;
    ai_titles?: string[];
    ai_cover_suggestion?: string;
  };
}

export function ContentForm({ content, initialData }: ContentFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState(content?.title || initialData?.title || '');
  const [body, setBody] = useState(content?.body || initialData?.body || '');
  const [tagsStr, setTagsStr] = useState(
    (content?.tags || initialData?.tags || []).join(', ')
  );
  const [track, setTrack] = useState<string>(content?.track || initialData?.track || '');
  const [style, setStyle] = useState<string>(content?.style || initialData?.style || '');
  const [plannedDate, setPlannedDate] = useState(content?.planned_publish_date || '');

  // Track dirty state for unsaved changes warning
  const savedRef = useRef(false);
  const initialRef = useRef({ title, body, tagsStr, track, style, plannedDate });

  const isDirty = useCallback(() => {
    if (savedRef.current) return false;
    const init = initialRef.current;
    return (
      title !== init.title ||
      body !== init.body ||
      tagsStr !== init.tagsStr ||
      track !== init.track ||
      style !== init.style ||
      plannedDate !== init.plannedDate
    );
  }, [title, body, tagsStr, track, style, plannedDate]);

  // Warn on browser close/refresh
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty()) {
        e.preventDefault();
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isDirty]);

  const handleSave = async () => {
    if (!title.trim() || !track) {
      toast({ title: '请填写标题和赛道', variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      const data: Record<string, any> = {
        title: title.trim(),
        body: body.trim() || undefined,
        tags: tagsStr.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
        track,
        style: style || undefined,
        topic: initialData?.topic,
        ai_generated: initialData?.ai_generated || content?.ai_generated,
        ai_titles: initialData?.ai_titles || content?.ai_titles,
        ai_cover_suggestion: initialData?.ai_cover_suggestion || content?.ai_cover_suggestion,
        planned_publish_date: plannedDate || undefined,
      };

      savedRef.current = true;

      if (content) {
        await contentApi.update(content.id, data);
        toast({ title: '保存成功' });
        // Update initial ref so dirty tracking resets
        initialRef.current = { title, body, tagsStr, track, style, plannedDate };
        savedRef.current = false;
      } else {
        const created = await contentApi.create(data);
        toast({ title: '创建成功' });
        router.push(`/content/${created.id}`);
      }
    } catch (e: any) {
      savedRef.current = false;
      toast({ title: '保存失败', description: e.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (isDirty()) {
      if (!window.confirm('有未保存的更改，确定离开吗？')) return;
    }
    router.push('/content');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="track">赛道 *</Label>
          <Select value={track} onValueChange={setTrack}>
            <SelectTrigger id="track">
              <SelectValue placeholder="选择赛道" />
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
        <div>
          <Label htmlFor="style">风格</Label>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger id="style">
              <SelectValue placeholder="选择风格" />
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

      <div>
        <Label htmlFor="title">标题 *</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入笔记标题"
          maxLength={100}
        />
      </div>

      <div>
        <Label htmlFor="body">正文</Label>
        <Textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="输入笔记正文..."
          rows={12}
          className="font-sans"
        />
      </div>

      <div>
        <Label htmlFor="tags">标签（逗号分隔）</Label>
        <Input
          id="tags"
          value={tagsStr}
          onChange={(e) => setTagsStr(e.target.value)}
          placeholder="好物推荐, 日常分享, 干货"
        />
      </div>

      <div>
        <Label htmlFor="date">计划发布日期</Label>
        <Input
          id="date"
          type="date"
          value={plannedDate}
          onChange={(e) => setPlannedDate(e.target.value)}
        />
      </div>

      <div className="flex gap-3">
        <Button onClick={handleSave} disabled={saving} className="bg-indigo-600 hover:bg-indigo-700">
          {saving ? '保存中...' : content ? '更新内容' : '保存为草稿'}
        </Button>
        <Button variant="outline" onClick={handleCancel}>
          取消
        </Button>
      </div>
    </div>
  );
}
