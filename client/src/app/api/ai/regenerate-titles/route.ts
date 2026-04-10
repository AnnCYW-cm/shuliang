import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, extractJSON } from '@/lib/dashscope';

const TRACK_LABEL: Record<string, string> = {
  lifestyle: '生活方式', food: '美食', travel: '旅行', beauty: '美妆', tech: '科技',
};
const STYLE_LABEL: Record<string, string> = {
  educational: '干货教程', storytelling: '故事叙述', listicle: '清单盘点', review: '测评推荐',
};

const SYSTEM_PROMPT = `你是一个资深的小红书标题创作专家。请为给定主题生成3个全新的小红书笔记标题。

你必须返回严格的JSON格式（不要包含markdown代码块标记）：
{
  "titles": ["标题1", "标题2", "标题3"]
}

标题要求：
- 每个标题以emoji开头
- 控制在20-30字
- 三个标题风格不同（如：痛点型、好奇型、清单型）
- 包含数字或对比更有吸引力
- 只返回JSON，不要有其他文字`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic, track, style } = body;

    const trackName = TRACK_LABEL[track] || track;
    const styleName = STYLE_LABEL[style] || style;
    const prompt = `主题：${topic}\n赛道：${trackName}\n风格：${styleName}\n\n请生成3个全新的小红书标题（和之前的不一样）。`;

    const raw = await callDashScope(prompt, SYSTEM_PROMPT);
    const result = extractJSON(raw);

    return NextResponse.json(result);
  } catch (e: any) {
    console.error('Regenerate titles error:', e);
    return NextResponse.json({ error: e.message || '生成失败' }, { status: 500 });
  }
}
