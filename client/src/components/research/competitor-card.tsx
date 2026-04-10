'use client';

import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Clock, Lightbulb, Type, MessageCircle, Star, FileText, AlertTriangle, Sparkles } from 'lucide-react';

const ReactECharts = dynamic(() => import('echarts-for-react'), { ssr: false });

interface CompetitorData {
  account_name: string;
  follower_range: string;
  note_count_range: string;
  positioning: string;
  content_style: string;
  strengths: string[];
  content_categories: { category: string; percentage: number; description: string }[];
  posting_pattern: { frequency: string; best_time: string; description: string };
  title_style?: { patterns: string[]; avg_length: string; emoji_usage: string };
  sample_notes?: string[];
  top_notes_features: string[];
  engagement_tactics?: string[];
  actionable_insights: string[];
  search_quality?: string;
}

function isAvailable(val: string) {
  if (!val) return false;
  const empty = ['未公开', '未知', '未搜索到', '信息不足', '无法判断'];
  return !empty.some(k => val.includes(k));
}

export function CompetitorCard({ data }: { data: CompetitorData }) {
  const router = useRouter();

  const handleGenerateContent = () => {
    const ref: string[] = [];
    ref.push(`【竞品账号】${data.account_name}`);
    if (data.positioning) ref.push(`【账号定位】${data.positioning}`);
    if (data.content_style) ref.push(`【内容风格】${data.content_style}`);
    if (data.title_style?.patterns?.length) {
      ref.push(`【标题技巧（学套路不抄标题）】${data.title_style.patterns.join('；')}`);
    }
    if (data.content_categories?.length) {
      const catStr = data.content_categories.map(c => `${c.category}：${c.description}`).join('；');
      ref.push(`【内容类目分布】${catStr}`);
    }
    if (data.top_notes_features?.length) {
      ref.push(`【爆款特征】${data.top_notes_features.join('；')}`);
    }
    if (data.engagement_tactics?.length) {
      ref.push(`【互动技巧】${data.engagement_tactics.join('；')}`);
    }
    if (data.actionable_insights?.length) {
      ref.push(`【可借鉴经验（重点参考）】${data.actionable_insights.join('；')}`);
    }

    sessionStorage.setItem('viral_reference', JSON.stringify({
      topic: `借鉴「${data.account_name}」的创作灵感`,
      reference: ref.join('\n'),
    }));
    router.push('/content/new');
  };

  const pieOption = data.content_categories ? {
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        data: data.content_categories.map((c) => ({
          name: c.category,
          value: c.percentage,
        })),
        label: { formatter: '{b}: {d}%' },
      },
    ],
  } : null;

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-500">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <div>
          <span>分析基于公开网络信息（第三方数据平台、公开报道等），非小红书站内数据。小红书是封闭平台，站内数据无法通过外部搜索获取。</span>
          {data.search_quality && (
            <span className="block mt-1 font-medium text-gray-600">搜索质量：{data.search_quality}</span>
          )}
        </div>
      </div>

      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {data.account_name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(isAvailable(data.follower_range) || isAvailable(data.note_count_range)) && (
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-lg bg-gray-50 p-3 text-center">
                <div className="text-lg font-bold text-indigo-600">{data.follower_range}</div>
                <div className="text-xs text-gray-500">粉丝量</div>
              </div>
              <div className="rounded-lg bg-gray-50 p-3 text-center">
                <div className="text-lg font-bold text-indigo-600">{data.note_count_range}</div>
                <div className="text-xs text-gray-500">笔记数</div>
              </div>
            </div>
          )}
          {isAvailable(data.positioning) && (
            <p className="text-sm text-gray-600 mb-2"><strong>定位：</strong>{data.positioning}</p>
          )}
          {isAvailable(data.content_style) && (
            <p className="text-sm text-gray-600 leading-relaxed"><strong>风格：</strong>{data.content_style}</p>
          )}
        </CardContent>
      </Card>

      {/* Strengths */}
      {data.strengths && data.strengths.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Star className="h-4 w-4" />
              核心优势
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs text-indigo-600 font-bold">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Sample Notes */}
      {data.sample_notes && data.sample_notes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="h-4 w-4" />
              搜到的笔记标题
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {data.sample_notes.map((n, i) => (
                <li key={i} className="text-sm text-gray-600 pl-4 border-l-2 border-gray-200 py-1">
                  {n}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Content Mix */}
      {pieOption && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">内容类目分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={pieOption} style={{ height: 250 }} />
            <div className="space-y-2 mt-3">
              {data.content_categories.map((c, i) => (
                <div key={i} className="text-xs text-gray-500">
                  <strong className="text-gray-700">{c.category}：</strong>{c.description}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Title Style */}
      {data.title_style && data.title_style.patterns && data.title_style.patterns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Type className="h-4 w-4" />
              标题技巧分析
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="space-y-2">
              {data.title_style.patterns?.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="shrink-0 text-amber-500 mt-0.5">&#x270E;</span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
            {data.title_style.avg_length && (
              <p className="text-xs text-gray-500"><strong>长度特点：</strong>{data.title_style.avg_length}</p>
            )}
            {data.title_style.emoji_usage && (
              <p className="text-xs text-gray-500"><strong>Emoji 用法：</strong>{data.title_style.emoji_usage}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Engagement Tactics */}
      {data.engagement_tactics && data.engagement_tactics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageCircle className="h-4 w-4" />
              互动引导技巧
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.engagement_tactics.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="shrink-0 text-blue-500 mt-0.5">&#x1F4AC;</span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Posting Pattern - only show if we have real data */}
      {data.posting_pattern && (isAvailable(data.posting_pattern.frequency) || isAvailable(data.posting_pattern.best_time)) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4" />
              发布规律
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 mb-2">
              {isAvailable(data.posting_pattern.frequency) && (
                <div className="text-sm">
                  <span className="text-gray-500">频率：</span>{data.posting_pattern.frequency}
                </div>
              )}
              {isAvailable(data.posting_pattern.best_time) && (
                <div className="text-sm">
                  <span className="text-gray-500">建议时间：</span>{data.posting_pattern.best_time}
                </div>
              )}
            </div>
            {isAvailable(data.posting_pattern.description) && (
              <p className="text-sm text-gray-600">{data.posting_pattern.description}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Top Notes Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">爆款笔记特征</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {data.top_notes_features?.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="shrink-0 text-orange-500 mt-0.5">&#x1F525;</span>
                <span className="leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Actionable Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="h-4 w-4" />
            可借鉴经验
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {data.actionable_insights?.map((insight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs text-green-600 font-bold">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{insight}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Generate Content Button */}
      <Button
        onClick={handleGenerateContent}
        size="lg"
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        借鉴竞品生成内容
      </Button>
    </div>
  );
}
