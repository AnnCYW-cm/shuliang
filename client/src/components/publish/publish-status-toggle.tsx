'use client';

import { useState } from 'react';
import { Send, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contentApi } from '@/lib/api';
import type { ContentStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface PublishStatusToggleProps {
  contentId: string;
  currentStatus: ContentStatus;
  onStatusChange?: (newStatus: ContentStatus) => void;
}

export function PublishStatusToggle({ contentId, currentStatus, onStatusChange }: PublishStatusToggleProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const transitions: Record<ContentStatus, { label: string; next: ContentStatus; icon: typeof Send }[]> = {
    draft: [{ label: '标记为待发布', next: 'ready', icon: Send }],
    ready: [
      { label: '标记为已发布', next: 'published', icon: Send },
      { label: '退回草稿', next: 'draft', icon: Undo2 },
    ],
    published: [{ label: '退回草稿', next: 'draft', icon: Undo2 }],
  };

  const [confirmPublish, setConfirmPublish] = useState(false);

  const handleTransition = async (nextStatus: ContentStatus) => {
    if (nextStatus === 'published' && !confirmPublish) {
      setConfirmPublish(true);
      return;
    }
    setLoading(true);
    try {
      await contentApi.updateStatus(contentId, nextStatus);
      setConfirmPublish(false);
      toast({ title: '状态更新成功' });
      onStatusChange?.(nextStatus);
    } catch (e: any) {
      toast({ title: '更新失败', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {confirmPublish && (
        <div className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <span className="text-sm text-amber-800">确认标记为已发布？发布后状态将变为「已发布」</span>
          <div className="flex gap-2 ml-auto shrink-0">
            <Button size="sm" variant="outline" onClick={() => setConfirmPublish(false)} className="h-7 text-xs">
              取消
            </Button>
            <Button
              size="sm"
              onClick={() => handleTransition('published')}
              disabled={loading}
              className="h-7 text-xs bg-green-600 hover:bg-green-700"
            >
              确认发布
            </Button>
          </div>
        </div>
      )}
      <div className="flex gap-2">
        {transitions[currentStatus]?.map((t) => (
          <Button
            key={t.next}
            variant={t.next === 'published' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleTransition(t.next)}
            disabled={loading}
            className={t.next === 'published' ? 'bg-green-600 hover:bg-green-700' : ''}
          >
            <t.icon className="mr-1 h-4 w-4" />
            {t.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
