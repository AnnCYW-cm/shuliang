'use client';

import { useState, useEffect } from 'react';
import { Loader2, Search, Link2, FileText, Sparkles } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { ViralNoteCard } from '@/components/research/viral-note-card';
import { NoteAnalysisCard } from '@/components/research/note-analysis-card';
import { TRACKS } from '@/lib/constants';
import { researchApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

export default function ViralPage() {
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [track, setTrack] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Pre-fill from AI creation page
  useEffect(() => {
    try {
      const prefill = sessionStorage.getItem('research_prefill');
      if (prefill) {
        sessionStorage.removeItem('research_prefill');
        setInput(prefill);
      }
    } catch {}
  }, []);

  const detectInputType = (text: string): 'link' | 'note' | 'topic' => {
    const trimmed = text.trim();
    if (/https?:\/\/(www\.xiaohongshu\.com|xhslink\.com)/i.test(trimmed)) return 'link';
    if (trimmed.length > 100) return 'note';
    return 'topic';
  };

  const inputType = detectInputType(input);

  const handleSearch = async () => {
    if (!input.trim()) {
      toast({ title: '请输入内容', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const payload: Record<string, string | undefined> = {
        track: track !== 'all' ? track : undefined,
      };

      if (inputType === 'link') {
        // Send the full text — API will extract URL + share title from it
        payload.note_url = input.trim();
      } else if (inputType === 'note') {
        payload.note_content = input.trim();
      } else {
        payload.query = input.trim();
      }

      const report = await researchApi.viral(payload as any);
      setResult(report.result_data);
    } catch (e: any) {
      toast({ title: '分析失败', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const inputHint = {
    link: { icon: Link2, text: '检测到小红书链接，将自动抓取笔记内容分析', color: 'text-blue-600' },
    note: { icon: FileText, text: '检测到笔记内容，将深度分析这篇笔记的爆款要素', color: 'text-purple-600' },
    topic: { icon: Sparkles, text: '将搜索该主题下的爆款笔记进行拆解分析', color: 'text-orange-600' },
  }[inputType];

  return (
    <div>
      <Header title="爆款笔记分析" description="粘贴笔记内容、小红书链接或输入主题关键词" />
      <div className="mx-auto max-w-3xl p-6 space-y-6">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label>分析内容</Label>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={'支持三种方式：\n\n1. 粘贴小红书链接（如 https://www.xiaohongshu.com/explore/...）\n2. 直接粘贴笔记全文（从小红书复制的标题+正文+标签）\n3. 输入主题关键词（如"通勤穿搭"）'}
                rows={6}
                className="resize-none"
              />
              {input.trim() && (
                <div className={`mt-2 flex items-center gap-1.5 text-xs ${inputHint.color}`}>
                  <inputHint.icon className="h-3.5 w-3.5" />
                  {inputHint.text}
                </div>
              )}
            </div>
            <div>
              <Label>赛道（可选）</Label>
              <Select value={track} onValueChange={setTrack}>
                <SelectTrigger>
                  <SelectValue placeholder="不限赛道" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">不限</SelectItem>
                  {TRACKS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>{t.emoji} {t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleSearch} disabled={loading} className="w-full">
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />AI 深度分析中...</>
              ) : (
                <><Search className="mr-2 h-4 w-4" />开始分析</>
              )}
            </Button>
          </CardContent>
        </Card>

        {result && (
          result.mode === 'note'
            ? <NoteAnalysisCard data={result} />
            : <ViralNoteCard data={result} />
        )}
      </div>
    </div>
  );
}
