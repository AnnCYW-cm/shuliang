'use client';

import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  AlertTriangle,
  Users,
  Swords,
  Lightbulb,
  Clock,
  Search,
  Zap,
  BarChart3,
} from 'lucide-react';

const ReactECharts = dynamic(() => import('echarts-for-react'), { ssr: false });

interface TrendingData {
  keyword: string;
  heat_level: string;
  heat_score: number;
  trend_direction: string;
  summary: string;
  related_topics: { topic: string; heat_score: number; relation?: string; description?: string; collab_potential?: string }[];
  hot_tags: string[];
  content_suggestions?: string[];
  content_strategies?: {
    angle: string;
    format: string;
    hook_idea: string;
    target_emotion: string;
    estimated_difficulty: string;
    detail: string;
  }[];
  weekly_trend: { period: string; score: number }[];
  audience_profile?: {
    primary_age: string;
    gender_ratio: string;
    interests: string[];
    pain_points: string[];
    consumption_scenario: string;
  };
  competition_analysis?: {
    level: string;
    level_description: string;
    top_account_types: string[];
    entry_difficulty: string;
    differentiation_opportunity: string;
  };
  content_gaps?: {
    gap: string;
    opportunity: string;
    difficulty: string;
  }[];
  long_tail_keywords?: {
    keyword: string;
    search_potential: string;
    competition: string;
    suggestion: string;
  }[];
  posting_strategy?: {
    best_times: string[];
    best_days: string;
    frequency_suggestion: string;
    reason: string;
  };
  platform_insights?: string;
}

const difficultyConfig: Record<string, { label: string; color: string }> = {
  easy: { label: '易', color: 'bg-emerald-100 text-emerald-700' },
  medium: { label: '中', color: 'bg-amber-100 text-amber-700' },
  hard: { label: '难', color: 'bg-red-100 text-red-700' },
};

const potentialConfig: Record<string, { label: string; color: string }> = {
  high: { label: '高', color: 'bg-emerald-100 text-emerald-700' },
  medium: { label: '中', color: 'bg-amber-100 text-amber-700' },
  low: { label: '低', color: 'bg-gray-100 text-gray-600' },
};

export function TrendingChart({ data }: { data: TrendingData }) {
  const router = useRouter();

  const handleGenerateContent = () => {
    const ref: string[] = [];
    ref.push(`【热词主题】${data.keyword}`);
    ref.push(`【热度与趋势】热度等级：${data.heat_level}，趋势方向：${data.trend_direction}`);
    if (data.summary) ref.push(`【热词总结】${data.summary}`);
    if (data.audience_profile) {
      ref.push(`【目标受众】年龄：${data.audience_profile.primary_age}，性别：${data.audience_profile.gender_ratio}，痛点：${data.audience_profile.pain_points?.join('、')}`);
    }
    if (data.hot_tags?.length) {
      ref.push(`【热门标签（供标签参考）】${data.hot_tags.map(t => '#' + t).join('、')}`);
    }
    const strategies = data.content_strategies || [];
    if (strategies.length) {
      ref.push(`【内容策略建议（重点参考）】${strategies.map(s => `${s.angle}(${s.format})：${s.detail}`).join('；')}`);
    } else if (data.content_suggestions?.length) {
      ref.push(`【内容方向建议（重点参考）】${data.content_suggestions.join('；')}`);
    }
    if (data.related_topics?.length) {
      const topicStr = data.related_topics.map(t => `${t.topic}：${t.relation || t.description || ''}`).join('；');
      ref.push(`【关联话题】${topicStr}`);
    }
    if (data.content_gaps?.length) {
      ref.push(`【内容空白机会】${data.content_gaps.map(g => g.gap + '→' + g.opportunity).join('；')}`);
    }

    sessionStorage.setItem('viral_reference', JSON.stringify({
      topic: data.keyword,
      reference: ref.join('\n'),
    }));
    router.push('/content/new');
  };

  const trendIcon = {
    rising: <TrendingUp className="h-4 w-4 text-green-500" />,
    declining: <TrendingDown className="h-4 w-4 text-red-500" />,
    stable: <Minus className="h-4 w-4 text-gray-500" />,
  }[data.trend_direction] || <Minus className="h-4 w-4" />;

  const competitionColor = {
    high: 'text-red-600 bg-red-50',
    medium: 'text-amber-600 bg-amber-50',
    low: 'text-emerald-600 bg-emerald-50',
  }[data.competition_analysis?.level || 'medium'] || 'text-gray-600 bg-gray-50';

  const chartOption = {
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.weekly_trend?.map((t) => t.period) || [],
    },
    yAxis: { type: 'value', min: 0, max: 100 },
    series: [
      {
        data: data.weekly_trend?.map((t) => t.score) || [],
        type: 'line',
        smooth: true,
        areaStyle: { opacity: 0.3 },
        lineStyle: { color: '#6366f1' },
        itemStyle: { color: '#6366f1' },
      },
    ],
  };

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>以下数据为 AI 基于联网搜索的推断分析，非小红书站内真实数据。热度分数和趋势图为模拟数据，仅供创作灵感参考，不作为运营决策依据。</span>
      </div>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {data.keyword}
            {trendIcon}
            <Badge variant="secondary">热度 {data.heat_score}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 leading-relaxed">{data.summary}</p>
        </CardContent>
      </Card>

      {/* Trend Chart */}
      {data.weekly_trend && data.weekly_trend.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-indigo-500" />
              热度趋势
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={chartOption} style={{ height: 250 }} />
          </CardContent>
        </Card>
      )}

      {/* Audience Profile */}
      {data.audience_profile && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4 text-violet-500" />
              目标受众画像
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-violet-50 p-3">
                <span className="text-xs font-medium text-violet-500">年龄段</span>
                <p className="text-sm font-semibold text-violet-800 mt-0.5">{data.audience_profile.primary_age}</p>
              </div>
              <div className="rounded-lg bg-pink-50 p-3">
                <span className="text-xs font-medium text-pink-500">性别分布</span>
                <p className="text-sm font-semibold text-pink-800 mt-0.5">{data.audience_profile.gender_ratio}</p>
              </div>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500">兴趣标签</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {data.audience_profile.interests?.map((interest) => (
                  <Badge key={interest} variant="outline" className="text-xs">{interest}</Badge>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500">用户痛点</span>
              <ul className="mt-1.5 space-y-1">
                {data.audience_profile.pain_points?.map((point, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-red-400 shrink-0 mt-0.5">!</span>{point}
                  </li>
                ))}
              </ul>
            </div>
            {data.audience_profile.consumption_scenario && (
              <div className="rounded-lg bg-gray-50 p-3">
                <span className="text-xs font-medium text-gray-500">典型场景</span>
                <p className="text-sm text-gray-700 mt-1">{data.audience_profile.consumption_scenario}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Competition Analysis */}
      {data.competition_analysis && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Swords className="h-4 w-4 text-orange-500" />
              竞争格局
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${competitionColor}`}>
                竞争{data.competition_analysis.level === 'high' ? '激烈' : data.competition_analysis.level === 'medium' ? '中等' : '较低'}
              </span>
            </div>
            <p className="text-sm text-gray-600">{data.competition_analysis.level_description}</p>
            {data.competition_analysis.top_account_types?.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-500">头部账号类型</span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {data.competition_analysis.top_account_types.map((type) => (
                    <Badge key={type} variant="secondary" className="text-xs">{type}</Badge>
                  ))}
                </div>
              </div>
            )}
            <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3">
              <span className="text-xs font-medium text-blue-600">新人入局建议</span>
              <p className="text-sm text-blue-800 mt-1">{data.competition_analysis.entry_difficulty}</p>
            </div>
            {data.competition_analysis.differentiation_opportunity && (
              <div className="rounded-lg border border-emerald-100 bg-emerald-50/50 p-3">
                <span className="text-xs font-medium text-emerald-600">差异化机会</span>
                <p className="text-sm text-emerald-800 mt-1">{data.competition_analysis.differentiation_opportunity}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Content Gaps */}
      {data.content_gaps && data.content_gaps.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              内容空白与机会
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.content_gaps.map((gap, i) => (
              <div key={i} className="rounded-lg border p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-800">{gap.gap}</span>
                  <Badge className={difficultyConfig[gap.difficulty]?.color || 'bg-gray-100 text-gray-600'}>
                    难度：{difficultyConfig[gap.difficulty]?.label || gap.difficulty}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500">{gap.opportunity}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Content Strategies (new) or Content Suggestions (old) */}
      {data.content_strategies && data.content_strategies.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="h-4 w-4 text-indigo-500" />
              深度内容策略
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.content_strategies.map((s, i) => (
              <div key={i} className="rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">
                      {i + 1}
                    </span>
                    <span className="font-medium text-sm text-gray-800">{s.angle}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <Badge variant="outline" className="text-xs">{s.format}</Badge>
                    <Badge className={difficultyConfig[s.estimated_difficulty]?.color || 'bg-gray-100 text-gray-600'}>
                      {difficultyConfig[s.estimated_difficulty]?.label || s.estimated_difficulty}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">{s.detail}</p>
                <div className="flex gap-4 text-xs">
                  <span className="text-indigo-600"><strong>Hook：</strong>{s.hook_idea}</span>
                </div>
                <div className="mt-1 text-xs text-purple-600">
                  <strong>目标情绪：</strong>{s.target_emotion}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : data.content_suggestions && data.content_suggestions.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">内容方向建议</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.content_suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs text-indigo-600">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      {/* Long Tail Keywords */}
      {data.long_tail_keywords && data.long_tail_keywords.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Search className="h-4 w-4 text-blue-500" />
              长尾关键词机会
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.long_tail_keywords.map((kw, i) => (
              <div key={i} className="rounded-lg border p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-800">{kw.keyword}</span>
                  <div className="flex gap-1.5">
                    <Badge variant="outline" className="text-xs">
                      搜索量：{potentialConfig[kw.search_potential]?.label || kw.search_potential}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      竞争：{potentialConfig[kw.competition]?.label || kw.competition}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{kw.suggestion}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Hot Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">热门标签</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.hot_tags?.map((tag) => (
              <Badge key={tag} variant="outline">#{tag}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Related Topics */}
      {data.related_topics && data.related_topics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">关联话题</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.related_topics.map((t, i) => (
                <div key={i} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{t.topic}</span>
                    <Badge variant="secondary">热度 {t.heat_score}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{t.relation || t.description}</p>
                  {t.collab_potential && (
                    <p className="text-xs text-indigo-600 mt-1"><strong>联动思路：</strong>{t.collab_potential}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Posting Strategy */}
      {data.posting_strategy && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4 text-teal-500" />
              发布策略
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-teal-50 p-3">
                <span className="text-xs font-medium text-teal-500">最佳时间</span>
                <div className="mt-1 space-y-0.5">
                  {data.posting_strategy.best_times?.map((time, i) => (
                    <p key={i} className="text-sm font-semibold text-teal-800">{time}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-lg bg-blue-50 p-3">
                <span className="text-xs font-medium text-blue-500">最佳日期</span>
                <p className="text-sm font-semibold text-blue-800 mt-1">{data.posting_strategy.best_days}</p>
              </div>
            </div>
            {data.posting_strategy.frequency_suggestion && (
              <div className="rounded-lg bg-gray-50 p-3">
                <span className="text-xs font-medium text-gray-500">频率建议</span>
                <p className="text-sm text-gray-700 mt-1">{data.posting_strategy.frequency_suggestion}</p>
              </div>
            )}
            <p className="text-xs text-gray-500">{data.posting_strategy.reason}</p>
          </CardContent>
        </Card>
      )}

      {/* Platform Insights */}
      {data.platform_insights && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-rose-500" />
              平台趋势洞察
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 leading-relaxed">{data.platform_insights}</p>
          </CardContent>
        </Card>
      )}

      {/* Generate Content Button */}
      <Button
        onClick={handleGenerateContent}
        size="lg"
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        基于调研生成内容
      </Button>
    </div>
  );
}
