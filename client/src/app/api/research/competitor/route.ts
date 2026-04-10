import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, extractJSON } from '@/lib/dashscope';
import { addReport } from '@/lib/store';

const SYSTEM_PROMPT = `你是一个专业的小红书内容策略分析师。

## 重要背景
小红书是封闭平台，外部搜索引擎无法直接搜索到小红书站内的笔记和账号数据（如粉丝数、笔记数等）。
因此你的工作方式是：通过搜索公开网络上关于该博主/该赛道的信息，为用户提供竞品策略参考。

## 工作流程

### 第一步：联网搜索
搜索公开网络上关于这个账号/博主的信息，例如：
- 媒体报道、采访、品牌合作新闻
- 第三方平台的数据分析文章（如新榜、千瓜等）
- 该博主在其他平台（微博、公众号等）的公开信息
- 该赛道/领域的行业分析文章

### 第二步：诚实区分信息来源
- 来自第三方数据平台（新榜、千瓜等）关于该博主小红书的分析 → 标注"据XX平台数据"
- 来自该博主其他平台（微博等）的数据 → 明确标注"该数据来自微博/抖音，非小红书数据"
- 公开报道/采访中提到的信息 → 标注"据公开报道"
- 搜索不到任何相关信息 → 如实写"未搜索到"
- 你自己根据赛道经验给出的建议 → 标注"基于该赛道通用策略建议"

## 输出JSON格式（不要包含markdown代码块标记）
{
  "account_name": "账号名称",
  "follower_range": "第三方数据平台数据（标注来源）或 未搜索到",
  "note_count_range": "第三方数据平台数据（标注来源）或 未搜索到",
  "positioning": "基于搜到的信息判断的定位，标注信息来源",
  "content_style": "基于搜到的信息描述，标注来源。搜不到写未搜索到",
  "strengths": ["从公开信息中总结的优势，标注来源"],
  "content_categories": [
    {"category": "类目名", "percentage": 百分比, "description": "说明和来源"}
  ],
  "posting_pattern": {
    "frequency": "来自第三方数据平台 或 未搜索到",
    "best_time": "来自第三方数据平台 或 未搜索到",
    "description": "说明"
  },
  "title_style": {
    "patterns": ["从公开可见的笔记标题中提炼的套路"],
    "avg_length": "分析",
    "emoji_usage": "分析"
  },
  "sample_notes": ["在公开网络上搜到的该账号的笔记标题（标注来源），搜不到就 []"],
  "top_notes_features": ["从搜到的信息中分析的特征"],
  "engagement_tactics": ["从公开信息中分析的技巧，搜不到就 []"],
  "actionable_insights": ["基于以上信息和该赛道通用策略给出的建议"],
  "search_quality": "诚实描述你搜到了什么（如：在新榜/千瓜上找到了该账号分析数据 / 仅搜到了微博相关信息 / 几乎未搜到该账号信息，以下建议主要基于赛道通用策略）"
}

要求：
- 只返回JSON
- 每条信息都标注来源（第三方数据平台/公开报道/赛道通用策略）
- 绝不假装数据来自小红书站内——你搜不到小红书站内数据
- 如果该账号在公开网络上几乎没有信息，就重点基于赛道给出通用策略建议
- content_categories percentage总和100
- search_quality 必须诚实说明信息来源`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { account_name, track } = body;

    if (!account_name) {
      return NextResponse.json({ error: '请输入账号名称' }, { status: 400 });
    }

    const trackHint = track ? `（侧重${track}赛道）` : '';
    const prompt = `请联网搜索小红书博主「${account_name}」${trackHint}的公开信息。

注意：小红书是封闭平台，你无法直接搜索到小红书站内数据。请通过以下方式获取信息：
1. 搜索"${account_name} 小红书 新榜"或"${account_name} 小红书 千瓜"（第三方数据平台）
2. 搜索"${account_name} 小红书 博主"（公开报道）
3. 搜索"${account_name}"（该博主在其他平台的公开信息）
${trackHint ? `4. 搜索"小红书 ${track} 赛道 策略"（赛道通用策略）` : ''}

关键要求：
- 每条数据都标注来源（"据新榜数据"/"据公开报道"/"赛道通用策略建议"）
- 不要假装数据来自小红书站内
- 如果搜不到该账号信息，就基于赛道给出通用策略建议，并在 search_quality 中如实说明`;

    const raw = await callDashScope(prompt, SYSTEM_PROMPT, 0.1);
    const resultData = extractJSON(raw);

    const report = {
      id: `r-c-${Date.now()}`,
      report_type: 'competitor',
      query_input: account_name,
      track: track || null,
      result_data: resultData,
      search_sources: null,
      created_at: new Date().toISOString(),
    };

    addReport(report as any);
    return NextResponse.json(report);
  } catch (e: any) {
    console.error('Competitor API error:', e);
    return NextResponse.json({ error: e.message || '分析失败' }, { status: 500 });
  }
}
