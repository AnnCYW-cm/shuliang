'use client';

import { useState, useEffect } from 'react';
import { Loader2, Search } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingChart } from '@/components/research/trending-chart';
import { TRACKS } from '@/lib/constants';
import { researchApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

export default function TrendingPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Pre-fill from AI creation page
  useEffect(() => {
    try {
      const prefill = sessionStorage.getItem('research_prefill');
      if (prefill) {
        sessionStorage.removeItem('research_prefill');
        setQuery(prefill);
      }
    } catch {}
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) {
      toast({ title: '请输入关键词', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const report = await researchApi.trending({
        query: query.trim(),
        track: track !== 'all' ? track : undefined,
      });
      setResult(report.result_data);
    } catch (e: any) {
      toast({ title: '分析失败', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header title="热词趋势分析" description="分析关键词在小红书上的热度和趋势" />
      <div className="mx-auto max-w-3xl p-6 space-y-6">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label>搜索关键词</Label>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="例如：露营、早C晚A、极简穿搭"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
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
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />AI 分析中...</>
              ) : (
                <><Search className="mr-2 h-4 w-4" />开始分析</>
              )}
            </Button>
          </CardContent>
        </Card>

        {result && <TrendingChart data={result} />}
      </div>
    </div>
  );
}
