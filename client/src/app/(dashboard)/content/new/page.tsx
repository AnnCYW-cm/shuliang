'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { AIWriterPanel } from '@/components/ai/ai-writer-panel';
import { AIResultDisplay } from '@/components/ai/ai-result-display';
import { ContentForm } from '@/components/content/content-form';
import type { AIGenerateResponse, Track, Style } from '@/lib/types';

type Stage = 'input' | 'result' | 'edit';

export default function NewContentPage() {
  const [stage, setStage] = useState<Stage>('input');
  const [aiResult, setAiResult] = useState<(AIGenerateResponse & { topic: string; track: Track; style: Style }) | null>(null);
  const [selectedData, setSelectedData] = useState<{
    title: string; body: string; tags: string[];
    topic: string; track: Track; style: Style;
    ai_titles: string[]; ai_cover_suggestion: string;
  } | null>(null);

  const handleGenerated = (result: AIGenerateResponse & { topic: string; track: Track; style: Style }) => {
    setAiResult(result);
    setStage('result');
  };

  const handleConfirm = (data: { title: string; body: string; tags: string[] }) => {
    if (!aiResult) return;
    setSelectedData({
      ...data,
      topic: aiResult.topic,
      track: aiResult.track,
      style: aiResult.style,
      ai_titles: aiResult.titles,
      ai_cover_suggestion: aiResult.cover_suggestion,
    });
    setStage('edit');
  };

  return (
    <div>
      <Header
        title="AI 创作"
        description="输入主题，AI 为你生成小红书爆款内容"
      />
      <div className="mx-auto max-w-3xl p-6">
        {stage === 'input' && (
          <AIWriterPanel onGenerated={handleGenerated} />
        )}

        {stage === 'result' && aiResult && (
          <div className="space-y-4">
            <button
              onClick={() => setStage('input')}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← 重新输入
            </button>
            <AIResultDisplay
              result={aiResult}
              topic={aiResult.topic}
              track={aiResult.track}
              style={aiResult.style}
              onConfirm={handleConfirm}
            />
          </div>
        )}

        {stage === 'edit' && selectedData && (
          <div className="space-y-4">
            <button
              onClick={() => setStage('result')}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← 返回 AI 结果
            </button>
            <ContentForm
              initialData={{
                title: selectedData.title,
                body: selectedData.body,
                tags: selectedData.tags,
                track: selectedData.track,
                style: selectedData.style,
                topic: selectedData.topic,
                ai_generated: true,
                ai_titles: selectedData.ai_titles,
                ai_cover_suggestion: selectedData.ai_cover_suggestion,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
