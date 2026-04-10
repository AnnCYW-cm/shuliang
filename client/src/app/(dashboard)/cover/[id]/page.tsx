'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Header } from '@/components/layout/header';
import { contentApi } from '@/lib/api';
import type { Content } from '@/lib/types';

const CoverEditor = dynamic(
  () => import('@/components/cover/cover-editor').then((mod) => mod.CoverEditor),
  { ssr: false, loading: () => <div className="h-96 animate-pulse rounded-lg bg-gray-100" /> }
);

export default function CoverEditorPage() {
  const params = useParams();
  const router = useRouter();
  const [content, setContent] = useState<Content | null>(null);
  const contentId = params.id as string;

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await contentApi.get(contentId);
        setContent(data);
      } catch {
        router.push('/content');
      }
    };
    fetch();
  }, [contentId, router]);

  const handleSave = async (canvasJson: Record<string, unknown>, imageUrl: string) => {
    try {
      await contentApi.update(contentId, {
        cover_canvas_json: canvasJson,
        cover_image_url: imageUrl,
      });
    } catch {
      // ignore save errors for canvas
    }
  };

  return (
    <div>
      <Header
        title="封面编辑器"
        description={content?.title || '加载中...'}
      />
      <div className="p-6">
        {content ? (
          <CoverEditor
            contentId={contentId}
            initialTitle={content.title}
            canvasJson={content.cover_canvas_json}
            onSave={handleSave}
          />
        ) : (
          <div className="h-96 animate-pulse rounded-lg bg-gray-100" />
        )}
      </div>
    </div>
  );
}
