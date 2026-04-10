import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, extractJSON } from '@/lib/dashscope';

const TRACK_LABEL: Record<string, string> = {
  lifestyle: '生活方式', food: '美食', travel: '旅行', beauty: '美妆', tech: '科技',
};
const STYLE_LABEL: Record<string, string> = {
  educational: '干货教程', storytelling: '故事叙述', listicle: '清单盘点', review: '测评推荐',
};

const SYSTEM_PROMPT = `你是一个资深的小红书内容创作专家。请根据给定的标题和主题，重新生成一篇小红书笔记正文和标签。

你必须返回严格的JSON格式（不要包含markdown代码块标记）：
{
  "body": "正文内容",
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"]
}

正文要求：
- 800-1200字，使用emoji分段
- 语气亲切自然，像在和朋友聊天
- 包含：引入（引起共鸣）→ 核心内容（干货/故事）→ 互动引导
- tags提供5个高搜索量标签（不带#号）
- 只返回JSON，不要有其他文字`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, topic, track, style } = body;

    const trackName = TRACK_LABEL[track] || track;
    const styleName = STYLE_LABEL[style] || style;
    const prompt = `标题：${title}\n主题：${topic}\n赛道：${trackName}\n风格：${styleName}\n\n请基于这个标题重新生成一篇完整的小红书笔记正文（和之前的内容不同）。`;

    const raw = await callDashScope(prompt, SYSTEM_PROMPT);
    const result = extractJSON(raw);

    return NextResponse.json(result);
  } catch (e: any) {
    console.error('Regenerate body error:', e);
    return NextResponse.json({ error: e.message || '生成失败' }, { status: 500 });
  }
}
