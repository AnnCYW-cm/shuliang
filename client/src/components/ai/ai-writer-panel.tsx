'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Loader2, Flame, X, TrendingUp, Search } from 'lucide-react';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TRACKS, STYLES } from '@/lib/constants';
import { aiApi } from '@/lib/api';
import type { AIGenerateResponse, Track, Style } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AIWriterPanelProps {
  onGenerated: (result: AIGenerateResponse & { topic: string; track: Track; style: Style }) => void;
}

export function AIWriterPanel({ onGenerated }: AIWriterPanelProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [topic, setTopic] = useState('');
  const [track, setTrack] = useState<string>('');
  const [style, setStyle] = useState<string>('');
  const [extra, setExtra] = useState('');
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const [viralRef, setViralRef] = useState<string | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Load viral reference from sessionStorage (from "生成同款" button)
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('viral_reference');
      if (stored) {
        sessionStorage.removeItem('viral_reference');
        const { topic: refTopic, reference } = JSON.parse(stored);
        if (refTopic) setTopic(refTopic);
        if (reference) setViralRef(reference);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleClearRef = () => {
    setViralRef(null);
  };

  const handleGenerate = async () => {
    if (!topic.trim() || !track || !style) {
      toast({ title: '请填写主题、赛道和风格', variant: 'destructive' });
      return;
    }

    setLoading(true);
    setStage('正在连接 AI...');
    const stages = [
      { text: '正在分析主题...', delay: 2000 },
      { text: '正在生成标题方案...', delay: 5000 },
      { text: '正在撰写正文内容...', delay: 10000 },
      { text: '正在生成标签和封面建议...', delay: 18000 },
      { text: '即将完成，请稍候...', delay: 25000 },
    ];
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    stages.forEach(({ text, delay }) => {
      timersRef.current.push(setTimeout(() => setStage(text), delay));
    });

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await aiApi.generate({
        topic: topic.trim(),
        track: track as Track,
        style: style as Style,
        extra_requirements: extra.trim() || undefined,
        reference: viralRef || undefined,
      }, controller.signal);
      if (!controller.signal.aborted) {
        onGenerated({ ...result, topic: topic.trim(), track: track as Track, style: style as Style });
      }
    } catch (e: any) {
      if (!controller.signal.aborted) {
        toast({ title: 'AI 生成失败', description: e.message, variant: 'destructive' });
      }
    } finally {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      setLoading(false);
      setStage('');
      abortRef.current = null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          AI 智能创作
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="topic">创作主题 *</Label>
          <Input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="例如：适合学生党的平价护肤好物"
            maxLength={200}
          />
          {topic.trim() && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-gray-400">先调研再写？</span>
              <button
                type="button"
                onClick={() => {
                  sessionStorage.setItem('research_prefill', topic.trim());
                  router.push('/research/trending');
                }}
                className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 hover:bg-blue-100 transition-colors"
              >
                <TrendingUp className="h-3 w-3" />
                热词趋势
              </button>
              <button
                type="button"
                onClick={() => {
                  sessionStorage.setItem('research_prefill', topic.trim());
                  router.push('/research/viral');
                }}
                className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-600 hover:bg-orange-100 transition-colors"
              >
                <Search className="h-3 w-3" />
                爆款拆解
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>赛道 *</Label>
            <Select value={track} onValueChange={setTrack}>
              <SelectTrigger>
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
            <Label>风格 *</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue placeholder="选择风格" />
              </SelectTrigger>
              <SelectContent>
                {STYLES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label} - {s.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="extra">额外要求（可选）</Label>
          <Textarea
            id="extra"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            placeholder="例如：突出性价比、加入对比表格..."
            rows={2}
          />
        </div>

        {viralRef && (
          <div className="rounded-lg border border-orange-200 bg-orange-50 p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="flex items-center gap-1.5 text-sm font-medium text-orange-700">
                <Flame className="h-4 w-4" />
                已加载爆款参考
              </span>
              <button
                onClick={handleClearRef}
                className="text-xs text-orange-500 hover:text-orange-700"
              >
                清除
              </button>
            </div>
            <p className="text-xs text-orange-600 line-clamp-2">{viralRef.split('\n').slice(0, 2).join(' | ')}</p>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3 rounded-xl bg-indigo-50 border border-indigo-100 py-4 px-6">
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              <span className="text-sm font-medium text-indigo-700">{stage}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                abortRef.current?.abort();
                setLoading(false);
                setStage('');
                toast({ title: '已取消生成' });
              }}
            >
              <X className="mr-1.5 h-4 w-4" />
              取消
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleGenerate}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            开始生成
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
