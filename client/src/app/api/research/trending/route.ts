import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, extractJSON } from '@/lib/dashscope';
import { addReport } from '@/lib/store';

const SYSTEM_PROMPT = `你是一个资深的小红书内容运营分析师，拥有丰富的平台数据分析和内容策略经验。用户会给你一个关键词，请你联网搜索并深度分析该关键词在小红书平台上的热度、趋势、竞争格局和创作机会。

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "keyword": "用户输入的关键词",
  "heat_level": "hot/warm/normal 三选一",
  "heat_score": 0-100的整数,
  "trend_direction": "rising/stable/declining 三选一",
  "summary": "3-4句话深度总结该关键词的整体热度、趋势走向和创作机会",
  "weekly_trend": [
    {"period": "三周前", "score": 数字},
    {"period": "两周前", "score": 数字},
    {"period": "上周", "score": 数字},
    {"period": "本周", "score": 数字}
  ],
  "audience_profile": {
    "primary_age": "主要年龄段，如18-25岁",
    "gender_ratio": "性别分布描述，如女性为主(约70%)",
    "interests": ["兴趣标签1", "兴趣标签2", "兴趣标签3"],
    "pain_points": ["用户痛点1", "用户痛点2", "用户痛点3"],
    "consumption_scenario": "典型的内容消费场景描述"
  },
  "competition_analysis": {
    "level": "high/medium/low 三选一",
    "level_description": "竞争程度的具体描述",
    "top_account_types": ["头部账号类型1", "头部账号类型2"],
    "entry_difficulty": "新人入局难度评估和建议",
    "differentiation_opportunity": "差异化切入点"
  },
  "content_gaps": [
    {"gap": "内容缺口描述", "opportunity": "创作机会说明", "difficulty": "easy/medium/hard"}
  ],
  "related_topics": [
    {"topic": "关联话题名", "heat_score": 0-100, "relation": "关联关系说明", "collab_potential": "联动创作思路"}
  ],
  "hot_tags": ["标签1", "标签2", "标签3", "标签4", "标签5", "标签6", "标签7", "标签8", "标签9", "标签10"],
  "long_tail_keywords": [
    {"keyword": "长尾关键词", "search_potential": "high/medium/low", "competition": "high/medium/low", "suggestion": "创作角度建议"}
  ],
  "content_strategies": [
    {
      "angle": "创作角度名称",
      "format": "推荐格式：图文/视频/合集/教程/测评/清单",
      "hook_idea": "开头 hook 创意",
      "target_emotion": "目标激发的用户情绪",
      "estimated_difficulty": "easy/medium/hard",
      "detail": "详细的内容策略说明，包括标题思路、正文框架、互动引导"
    }
  ],
  "posting_strategy": {
    "best_times": ["最佳发布时间段1", "最佳发布时间段2"],
    "best_days": "最佳发布日",
    "frequency_suggestion": "发布频率建议",
    "reason": "时间策略的依据"
  },
  "platform_insights": "当前小红书平台针对这个领域的算法偏好、流量扶持方向或内容趋势洞察"
}

要求：
- weekly_trend 模拟最近4周的热度走势（基于你的分析判断，数值要有合理波动）
- audience_profile 要具体到年龄、性别、兴趣和痛点
- competition_analysis 需要评估竞争激烈程度和新人入局建议
- content_gaps 提供3-4个内容空白和创作机会
- related_topics 提供5-6个关联话题，每个要说明关联关系和联动创作思路
- hot_tags 提供10个热门标签（包含大标签和精准长尾标签）
- long_tail_keywords 提供4-5个长尾关键词，附带搜索潜力和竞争度评估
- content_strategies 提供4-5条详细的内容策略，每条包含角度、格式、hook创意和难度评估
- posting_strategy 要给出具体的时间和频率建议
- platform_insights 要分析当前平台对这个领域的态度和趋势
- 所有内容要基于真实的小红书平台趋势，深度分析而非泛泛而谈
- 只返回JSON，不要有其他文字`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, track } = body;

    if (!query) {
      return NextResponse.json({ error: '请输入关键词' }, { status: 400 });
    }

    const trackHint = track ? `，赛道方向：${track}` : '';
    const prompt = `分析小红书关键词「${query}」的热度趋势${trackHint}。请联网搜索最新数据后分析。`;

    const raw = await callDashScope(prompt, SYSTEM_PROMPT);
    const resultData = extractJSON(raw);

    const report = {
      id: `r-t-${Date.now()}`,
      report_type: 'trending',
      query_input: query,
      track: track || null,
      result_data: resultData,
      search_sources: null,
      created_at: new Date().toISOString(),
    };

    addReport(report as any);
    return NextResponse.json(report);
  } catch (e: any) {
    console.error('Trending API error:', e);
    return NextResponse.json({ error: e.message || '分析失败' }, { status: 500 });
  }
}
