'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Flame,
  BookOpen,
  ImageIcon,
  Sparkles,
  AlertTriangle,
  Users,
  Heart,
  Type,
  Zap,
  Search,
  Target,
  ListChecks,
  Palette,
} from 'lucide-react';

interface ViralNote {
  title: string;
  estimated_likes: string;
  content_format?: string;
  key_elements: string[];
  emotional_hook?: string;
  target_audience?: string;
  why_viral: string;
  engagement_pattern?: string;
}

interface ViralData {
  query: string;
  summary: string;
  viral_notes: ViralNote[];
  title_patterns: (string | { pattern: string; template: string; example: string; why_works: string })[];
  content_structure: {
    recommended_length?: string;
    opening: string;
    middle: string;
    ending: string;
    tone_guide?: string;
    emoji_strategy?: string;
  };
  cover_features?: string[];
  replication_tips?: string[];
  audience_insights?: {
    who_engages: string;
    save_triggers: string[];
    share_triggers: string[];
    comment_patterns: string[];
  };
  emotional_triggers?: {
    emotion: string;
    how_to_use: string;
    example: string;
  }[];
  hook_techniques?: {
    technique: string;
    description: string;
    example: string;
  }[];
  visual_style_guide?: {
    cover_type: string;
    color_scheme: string;
    layout_tips: string[];
    text_overlay: string;
    image_count: string;
  };
  seo_discovery?: {
    primary_channel: string;
    search_keywords: string[];
    algorithm_tips: string;
    discovery_strategy: string;
  };
  differentiation_tips?: (string | { strategy: string; detail: string; example: string })[];
  replication_roadmap?: {
    step: number;
    action: string;
    detail: string;
  }[];
}

export function ViralNoteCard({ data }: { data: ViralData }) {
  const router = useRouter();

  const handleGenerateSimilar = () => {
    const ref: string[] = [];
    ref.push(`【分析主题】${data.query}`);
    if (data.summary) ref.push(`【该主题爆款特征总结】${data.summary}`);
    if (data.viral_notes?.length) {
      const elements = data.viral_notes.flatMap(n => n.key_elements || []);
      const reasons = data.viral_notes.map(n => n.why_viral).filter(Boolean);
      const emotions = data.viral_notes.map(n => n.emotional_hook).filter(Boolean);
      if (elements.length) ref.push(`【爆款关键元素（学思路不抄内容）】${Array.from(new Set(elements)).join('、')}`);
      if (reasons.length) ref.push(`【为什么能爆（成功方法论）】${reasons.join('；')}`);
      if (emotions.length) ref.push(`【情绪触发（学情绪钩子）】${Array.from(new Set(emotions)).join('、')}`);
    }
    if (data.audience_insights) {
      ref.push(`【受众洞察】关注人群：${data.audience_insights.who_engages}；收藏动机：${data.audience_insights.save_triggers?.join('、')}`);
    }
    if (data.title_patterns?.length) {
      const patterns = data.title_patterns.map(p =>
        typeof p === 'string' ? p : `${p.pattern}：${p.template}`
      );
      ref.push(`【标题套路（学句式技巧，不抄具体标题）】${patterns.join('；')}`);
    }
    if (data.hook_techniques?.length) {
      ref.push(`【开头技巧】${data.hook_techniques.map(h => `${h.technique}：${h.example}`).join('；')}`);
    }
    if (data.content_structure) {
      const cs = data.content_structure;
      ref.push(`【内容框架】${cs.recommended_length ? `字数：${cs.recommended_length}；` : ''}开头：${cs.opening}；中间：${cs.middle}；结尾：${cs.ending}${cs.tone_guide ? '；语气：' + cs.tone_guide : ''}`);
    }
    if (data.visual_style_guide) {
      ref.push(`【视觉方法论】封面：${data.visual_style_guide.cover_type}，配色：${data.visual_style_guide.color_scheme}，图片：${data.visual_style_guide.image_count}`);
    }
    if (data.replication_roadmap?.length) {
      ref.push(`【执行路线】${data.replication_roadmap.map(s => `${s.step}.${s.action}`).join('→')}`);
    } else if (data.replication_tips?.length) {
      ref.push(`【创作方法建议】${data.replication_tips.join('；')}`);
    }

    sessionStorage.setItem('viral_reference', JSON.stringify({
      topic: data.query,
      reference: ref.join('\n'),
    }));
    router.push('/content/new');
  };

  const isNewTitlePattern = (p: unknown): p is { pattern: string; template: string; example: string; why_works: string } =>
    typeof p === 'object' && p !== null && 'pattern' in p;

  const isNewDiffTip = (t: unknown): t is { strategy: string; detail: string; example: string } =>
    typeof t === 'object' && t !== null && 'strategy' in t;

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>以下爆款案例和数据（点赞数等）为 AI 基于联网搜索的推断分析，非小红书站内真实数据。内容框架和方法论可供参考，但具体案例可能并非真实笔记。</span>
      </div>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            爆款深度分析：{data.query}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 leading-relaxed">{data.summary}</p>
        </CardContent>
      </Card>

      {/* Viral Notes - Deep Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">爆款笔记拆解</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.viral_notes?.map((note, i) => (
            <div key={i} className="rounded-lg border p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <span className="font-medium text-sm leading-snug flex-1">{note.title}</span>
                <div className="flex gap-1.5 shrink-0">
                  {note.content_format && (
                    <Badge variant="outline" className="text-xs">{note.content_format}</Badge>
                  )}
                  <Badge variant="secondary" className="text-orange-600 shrink-0">
                    {note.estimated_likes} 赞
                  </Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {note.key_elements?.map((el) => (
                  <Badge key={el} variant="outline" className="text-xs">{el}</Badge>
                ))}
              </div>
              {note.emotional_hook && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Heart className="h-3 w-3 text-pink-500" />
                  <span className="text-pink-600"><strong>情绪钩子：</strong>{note.emotional_hook}</span>
                </div>
              )}
              {note.target_audience && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Users className="h-3 w-3 text-violet-500" />
                  <span className="text-violet-600"><strong>目标人群：</strong>{note.target_audience}</span>
                </div>
              )}
              <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-2.5 leading-relaxed">{note.why_viral}</p>
              {note.engagement_pattern && (
                <p className="text-xs text-blue-600"><strong>互动特征：</strong>{note.engagement_pattern}</p>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Audience Insights */}
      {data.audience_insights && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4 text-violet-500" />
              受众洞察
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-violet-50 p-3">
              <span className="text-xs font-medium text-violet-500">核心受众</span>
              <p className="text-sm text-violet-800 mt-1">{data.audience_insights.who_engages}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-xs font-medium text-emerald-600">收藏动机</span>
                <ul className="mt-1 space-y-1">
                  {data.audience_insights.save_triggers?.map((t, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                      <span className="text-amber-500 shrink-0">★</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-xs font-medium text-blue-600">分享动机</span>
                <ul className="mt-1 space-y-1">
                  {data.audience_insights.share_triggers?.map((t, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                      <span className="text-blue-500 shrink-0">→</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {data.audience_insights.comment_patterns?.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-500">评论区特征</span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {data.audience_insights.comment_patterns.map((p, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">{p}</Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Emotional Triggers */}
      {data.emotional_triggers && data.emotional_triggers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Heart className="h-4 w-4 text-pink-500" />
              情绪触发策略
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.emotional_triggers.map((et, i) => (
              <div key={i} className="rounded-lg border p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge className="bg-pink-100 text-pink-700">{et.emotion}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-1.5">{et.how_to_use}</p>
                <div className="rounded bg-pink-50 p-2 text-xs text-pink-700 italic">
                  &ldquo;{et.example}&rdquo;
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Title Patterns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Type className="h-4 w-4 text-indigo-500" />
            标题公式
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.title_patterns?.map((p, i) => (
            isNewTitlePattern(p) ? (
              <div key={i} className="rounded-lg border p-3 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">{i + 1}</span>
                  <span className="text-sm font-medium text-gray-800">{p.pattern}</span>
                </div>
                <div className="rounded bg-indigo-50 p-2 text-sm text-indigo-700 font-mono">{p.template}</div>
                <p className="text-xs text-gray-500"><strong>例：</strong>{p.example}</p>
                <p className="text-xs text-emerald-600"><strong>为什么有效：</strong>{p.why_works}</p>
              </div>
            ) : (
              <div key={i} className="text-sm text-gray-700 rounded bg-gray-50 p-2.5">{String(p)}</div>
            )
          ))}
        </CardContent>
      </Card>

      {/* Hook Techniques */}
      {data.hook_techniques && data.hook_techniques.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="h-4 w-4 text-amber-500" />
              开头钩子技巧
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.hook_techniques.map((h, i) => (
              <div key={i} className="rounded-lg border p-3">
                <span className="text-sm font-medium text-gray-800">{h.technique}</span>
                <p className="text-xs text-gray-500 mt-1">{h.description}</p>
                <div className="rounded bg-amber-50 p-2 mt-1.5 text-xs text-amber-700 italic">
                  &ldquo;{h.example}&rdquo;
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Content Structure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4" />
            内容框架
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.content_structure?.recommended_length && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary">建议字数：{data.content_structure.recommended_length}</Badge>
              {data.content_structure.tone_guide && (
                <Badge variant="secondary">语气：{data.content_structure.tone_guide}</Badge>
              )}
            </div>
          )}
          <div className="space-y-2.5">
            <div className="rounded-lg border-l-4 border-emerald-400 bg-emerald-50/50 p-3">
              <span className="text-xs font-semibold text-emerald-600">开头 — 抓住注意力</span>
              <p className="text-sm mt-1 text-gray-700">{data.content_structure?.opening}</p>
            </div>
            <div className="rounded-lg border-l-4 border-blue-400 bg-blue-50/50 p-3">
              <span className="text-xs font-semibold text-blue-600">中间 — 提供价值</span>
              <p className="text-sm mt-1 text-gray-700">{data.content_structure?.middle}</p>
            </div>
            <div className="rounded-lg border-l-4 border-violet-400 bg-violet-50/50 p-3">
              <span className="text-xs font-semibold text-violet-600">结尾 — 引导互动</span>
              <p className="text-sm mt-1 text-gray-700">{data.content_structure?.ending}</p>
            </div>
          </div>
          {data.content_structure?.emoji_strategy && (
            <div className="rounded-lg bg-gray-50 p-3">
              <span className="text-xs font-medium text-gray-500">Emoji 策略</span>
              <p className="text-sm text-gray-700 mt-1">{data.content_structure.emoji_strategy}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Visual Style Guide */}
      {data.visual_style_guide && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Palette className="h-4 w-4 text-rose-500" />
              视觉设计指南
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-rose-50 p-3">
                <span className="text-xs font-medium text-rose-500">封面类型</span>
                <p className="text-sm font-semibold text-rose-800 mt-0.5">{data.visual_style_guide.cover_type}</p>
              </div>
              <div className="rounded-lg bg-amber-50 p-3">
                <span className="text-xs font-medium text-amber-500">推荐配色</span>
                <p className="text-sm font-semibold text-amber-800 mt-0.5">{data.visual_style_guide.color_scheme}</p>
              </div>
            </div>
            {data.visual_style_guide.text_overlay && (
              <div className="rounded-lg bg-gray-50 p-3">
                <span className="text-xs font-medium text-gray-500">文字排版</span>
                <p className="text-sm text-gray-700 mt-1">{data.visual_style_guide.text_overlay}</p>
              </div>
            )}
            {data.visual_style_guide.image_count && (
              <div className="rounded-lg bg-gray-50 p-3">
                <span className="text-xs font-medium text-gray-500">图片规划</span>
                <p className="text-sm text-gray-700 mt-1">{data.visual_style_guide.image_count}</p>
              </div>
            )}
            {data.visual_style_guide.layout_tips?.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-500">排版技巧</span>
                <ul className="mt-1 space-y-1">
                  {data.visual_style_guide.layout_tips.map((tip, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                      <span className="text-rose-400 shrink-0">•</span>{tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* SEO & Discovery */}
      {data.seo_discovery && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Search className="h-4 w-4 text-blue-500" />
              流量与发现
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-blue-50 p-3">
              <span className="text-xs font-medium text-blue-500">主要流量来源</span>
              <p className="text-sm font-semibold text-blue-800 mt-0.5">{data.seo_discovery.primary_channel}</p>
            </div>
            {data.seo_discovery.search_keywords?.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-500">搜索关键词</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {data.seo_discovery.search_keywords.map((kw) => (
                    <Badge key={kw} variant="outline" className="text-xs">{kw}</Badge>
                  ))}
                </div>
              </div>
            )}
            {data.seo_discovery.algorithm_tips && (
              <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3">
                <span className="text-xs font-medium text-blue-600">算法偏好</span>
                <p className="text-sm text-blue-800 mt-1">{data.seo_discovery.algorithm_tips}</p>
              </div>
            )}
            {data.seo_discovery.discovery_strategy && (
              <div className="rounded-lg border border-emerald-100 bg-emerald-50/50 p-3">
                <span className="text-xs font-medium text-emerald-600">曝光策略</span>
                <p className="text-sm text-emerald-800 mt-1">{data.seo_discovery.discovery_strategy}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Differentiation Tips */}
      {data.differentiation_tips && data.differentiation_tips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-indigo-500" />
              差异化策略
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.differentiation_tips.map((tip, i) => (
              isNewDiffTip(tip) ? (
                <div key={i} className="rounded-lg border p-3">
                  <span className="text-sm font-medium text-gray-800">{tip.strategy}</span>
                  <p className="text-xs text-gray-500 mt-1">{tip.detail}</p>
                  {tip.example && (
                    <p className="text-xs text-indigo-600 mt-1"><strong>例：</strong>{tip.example}</p>
                  )}
                </div>
              ) : (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs text-indigo-600">{i + 1}</span>
                  <span className="text-gray-700">{String(tip)}</span>
                </div>
              )
            ))}
          </CardContent>
        </Card>
      )}

      {/* Replication Roadmap (new) or Replication Tips (old) */}
      {data.replication_roadmap && data.replication_roadmap.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ListChecks className="h-4 w-4 text-emerald-500" />
              5步复制路线图
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-4 pl-6">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-400 to-emerald-400" />
              {data.replication_roadmap.map((step, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white shadow-sm">
                    {step.step || i + 1}
                  </div>
                  <div className="ml-2">
                    <span className="text-sm font-medium text-gray-800">{step.action}</span>
                    <p className="text-xs text-gray-500 mt-0.5">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : data.replication_tips && data.replication_tips.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">复制建议</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.replication_tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs text-orange-600">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      {/* Cover Features (old format fallback) */}
      {data.cover_features && data.cover_features.length > 0 && !data.visual_style_guide && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ImageIcon className="h-4 w-4" />
              封面特征
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {data.cover_features.map((f, i) => (
                <li key={i} className="text-sm text-gray-700">{f}</li>
              ))}
            </ul>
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
        基于拆解生成同款笔记
      </Button>
    </div>
  );
}
