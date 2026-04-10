'use client';

import { useState } from 'react';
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
import { CompetitorCard } from '@/components/research/competitor-card';
import { TRACKS } from '@/lib/constants';
import { researchApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

export default function CompetitorPage() {
  const { toast } = useToast();
  const [accountName, setAccountName] = useState('');
  const [track, setTrack] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = async () => {
    if (!accountName.trim()) {
      toast({ title: '请输入账号名称', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const report = await researchApi.competitor({
        account_name: accountName.trim(),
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
      <Header title="竞品账号分析" description="AI 搜索博主公开信息（第三方数据平台、公开报道等），分析内容策略" />
      <div className="mx-auto max-w-3xl p-6 space-y-6">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label>账号名称</Label>
              <Input
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="输入小红书账号名称"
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
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />AI 联网搜索 + 分析中...</>
              ) : (
                <><Search className="mr-2 h-4 w-4" />开始分析</>
              )}
            </Button>
          </CardContent>
        </Card>

        {result && <CompetitorCard data={result} />}
      </div>
    </div>
  );
}
