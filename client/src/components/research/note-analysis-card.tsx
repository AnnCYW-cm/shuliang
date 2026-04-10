'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, FileText, Hash, TrendingUp, Lightbulb, ImageIcon, Sparkles, AlertTriangle } from 'lucide-react';

interface NoteAnalysisData {
  query: string;
  mode: string;
  summary: string;
  score: {
    overall: number;
    title_score: number;
    content_score: number;
    tag_score: number;
    structure_score: number;
  };
  title_analysis: {
    current_title: string;
    strengths: string[];
    weaknesses: string[];
    suggested_titles: string[];
  };
  content_analysis: {
    strengths: string[];
    weaknesses: string[];
    structure_review: string;
    emotion_tone: string;
  };
  tag_analysis: {
    current_tags: string[];
    missing_tags: string[];
    tag_strategy: string;
  };
  viral_potential: {
    level: string;
    reasons: string[];
    risks: string[];
  };
  improvement_tips: string[];
  cover_suggestion: string;
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  const color = score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 w-16 shrink-0">{label}</span>
      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-sm font-semibold text-gray-800 w-8 text-right">{score}</span>
    </div>
  );
}

export function NoteAnalysisCard({ data }: { data: NoteAnalysisData }) {
  const router = useRouter();

  const handleGenerateSimilar = () => {
    const ref: string[] = [];
    // 方法论层面的提取，而非具体内容
    ref.push(`【参考笔记主题】${data.title_analysis?.current_title || data.query}`);
    ref.push(`【综合评分】${data.score?.overall || 0}/100`);
    if (data.content_analysis?.emotion_tone) {
      ref.push(`【成功的情绪基调】${data.content_analysis.emotion_tone}（请学习这种情绪风格，但用自己的方式表达）`);
    }
    if (data.title_analysis?.strengths?.length) {
      ref.push(`【标题技巧（学方法不抄句子）】${data.title_analysis.strengths.join('；')}`);
    }
    if (data.content_analysis?.strengths?.length) {
      ref.push(`【内容方法论（学框架不抄内容）】${data.content_analysis.strengths.join('；')}`);
    }
    if (data.content_analysis?.structure_review) {
      ref.push(`【内容结构分析】${data.content_analysis.structure_review}`);
    }
    if (data.viral_potential?.reasons?.length) {
      ref.push(`【爆款成功因素】${data.viral_potential.reasons.join('；')}`);
    }
    if (data.tag_analysis?.current_tags?.length) {
      ref.push(`【标签策略参考】${data.tag_analysis.current_tags.join('、')}${data.tag_analysis.missing_tags?.length ? '；建议补充：' + data.tag_analysis.missing_tags.join('、') : ''}`);
    }
    if (data.improvement_tips?.length) {
      ref.push(`【可改进的方向（新笔记应避免这些问题）】${data.improvement_tips.slice(0, 3).join('；')}`);
    }

    sessionStorage.setItem('viral_reference', JSON.stringify({
      topic: data.query || data.title_analysis?.current_title || '',
      reference: ref.join('\n'),
    }));
    router.push('/content/new');
  };

  const levelConfig: Record<string, { label: string; color: string }> = {
    high: { label: '爆款潜力高', color: 'bg-emerald-100 text-emerald-700' },
    medium: { label: '有一定潜力', color: 'bg-amber-100 text-amber-700' },
    low: { label: '需要优化', color: 'bg-red-100 text-red-700' },
  };

  const level = levelConfig[data.viral_potential?.level] || levelConfig.medium;

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-500">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>评分和分析为 AI 基于内容质量的主观评估，非小红书算法真实数据。仅供优化参考，不代表实际流量表现。</span>
      </div>

      {/* Overall Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-indigo-600" />
              笔记诊断报告
            </div>
            <div className="flex items-center gap-2">
              <Badge className={level.color}>{level.label}</Badge>
              <span className="text-3xl font-bold text-indigo-600">{data.score?.overall || 0}</span>
              <span className="text-sm text-gray-400">/100</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">{data.summary}</p>
          <div className="space-y-2.5">
            <ScoreBar label="标题" score={data.score?.title_score || 0} />
            <ScoreBar label="内容" score={data.score?.content_score || 0} />
            <ScoreBar label="标签" score={data.score?.tag_score || 0} />
            <ScoreBar label="结构" score={data.score?.structure_score || 0} />
          </div>
        </CardContent>
      </Card>

      {/* Title Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">标题分析</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.title_analysis?.current_title && (
            <div className="rounded-lg bg-gray-50 p-3 text-sm font-medium">
              {data.title_analysis.current_title}
            </div>
          )}
          {data.title_analysis?.strengths?.length > 0 && (
            <div>
              <span className="text-xs font-medium text-emerald-600">优点</span>
              <ul className="mt-1 space-y-1">
                {data.title_analysis.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-emerald-500 shrink-0">+</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.title_analysis?.weaknesses?.length > 0 && (
            <div>
              <span className="text-xs font-medium text-red-600">不足</span>
              <ul className="mt-1 space-y-1">
                {data.title_analysis.weaknesses.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-red-500 shrink-0">-</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.title_analysis?.suggested_titles?.length > 0 && (
            <div>
              <span className="text-xs font-medium text-blue-600">优化建议标题</span>
              <div className="mt-1 space-y-1.5">
                {data.title_analysis.suggested_titles.map((t, i) => (
                  <div key={i} className="rounded-lg border border-blue-100 bg-blue-50/50 p-2.5 text-sm text-blue-800">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Content Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="h-4 w-4" />
            内容分析
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.content_analysis?.emotion_tone && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">情感基调：</span>
              <Badge variant="secondary">{data.content_analysis.emotion_tone}</Badge>
            </div>
          )}
          {data.content_analysis?.structure_review && (
            <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{data.content_analysis.structure_review}</p>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-xs font-medium text-emerald-600">优点</span>
              <ul className="mt-1 space-y-1">
                {data.content_analysis?.strengths?.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-emerald-500 shrink-0">+</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-xs font-medium text-red-600">不足</span>
              <ul className="mt-1 space-y-1">
                {data.content_analysis?.weaknesses?.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-red-500 shrink-0">-</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tag Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Hash className="h-4 w-4" />
            标签分析
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.tag_analysis?.current_tags?.length > 0 && (
            <div>
              <span className="text-xs text-gray-500">当前标签</span>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {data.tag_analysis.current_tags.map((tag) => (
                  <Badge key={tag} variant="outline">#{tag}</Badge>
                ))}
              </div>
            </div>
          )}
          {data.tag_analysis?.missing_tags?.length > 0 && (
            <div>
              <span className="text-xs text-emerald-600">建议补充</span>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {data.tag_analysis.missing_tags.map((tag) => (
                  <Badge key={tag} className="bg-emerald-50 text-emerald-700 border-emerald-200">+#{tag}</Badge>
                ))}
              </div>
            </div>
          )}
          {data.tag_analysis?.tag_strategy && (
            <p className="text-sm text-gray-600">{data.tag_analysis.tag_strategy}</p>
          )}
        </CardContent>
      </Card>

      {/* Viral Potential */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4" />
            爆款潜力评估
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.viral_potential?.reasons?.length > 0 && (
            <div>
              <span className="text-xs font-medium text-emerald-600">有利因素</span>
              <ul className="mt-1 space-y-1">
                {data.viral_potential.reasons.map((r, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-emerald-500 shrink-0">+</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.viral_potential?.risks?.length > 0 && (
            <div>
              <span className="text-xs font-medium text-amber-600">风险因素</span>
              <ul className="mt-1 space-y-1">
                {data.viral_potential.risks.map((r, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-amber-500 shrink-0">!</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Improvement Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="h-4 w-4" />
            改进建议
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {data.improvement_tips?.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs text-indigo-600 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Cover Suggestion */}
      {data.cover_suggestion && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ImageIcon className="h-4 w-4" />
              封面优化建议
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{data.cover_suggestion}</p>
          </CardContent>
        </Card>
      )}

      {/* Generate Similar */}
      <Button
        onClick={handleGenerateSimilar}
        size="lg"
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        生成同款笔记
      </Button>
    </div>
  );
}
