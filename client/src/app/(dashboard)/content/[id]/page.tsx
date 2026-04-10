'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { ContentForm } from '@/components/content/content-form';
import { StatusBadge } from '@/components/content/status-badge';
import { CopyButton } from '@/components/publish/copy-button';
import { PublishStatusToggle } from '@/components/publish/publish-status-toggle';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { contentApi } from '@/lib/api';
import type { Content, ContentStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function ContentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [content, setContent] = useState<Content | null>(null);
  const [loading, setLoading] = useState(true);

  const contentId = params.id as string;

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await contentApi.get(contentId);
        setContent(data);
      } catch {
        toast({ title: '内容不存在或已删除', variant: 'destructive' });
        router.push('/content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [contentId, router]);

  if (loading) {
    return (
      <div>
        <Header title="加载中..." />
        <div className="p-6">
          <div className="h-96 animate-pulse rounded-lg bg-gray-100" />
        </div>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div>
      <Header
        title="编辑内容"
        action={
          <div className="flex items-center gap-2">
            <StatusBadge status={content.status} />
            <CopyButton contentId={contentId} />
            <a href="https://www.canva.cn/design/create/xiaohongshu" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-1 h-4 w-4" />
                用 Canva 做封面
              </Button>
            </a>
            <PublishStatusToggle
              contentId={contentId}
              currentStatus={content.status}
              onStatusChange={(s: ContentStatus) => setContent({ ...content, status: s })}
            />
          </div>
        }
      />
      <div className="mx-auto max-w-3xl p-6">
        <ContentForm content={content} />
      </div>
    </div>
  );
}
