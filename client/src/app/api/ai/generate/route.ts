import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, extractJSON } from '@/lib/dashscope';

const TRACK_LABEL: Record<string, string> = {
  lifestyle: '生活方式', food: '美食', travel: '旅行', beauty: '美妆', tech: '科技',
};
const STYLE_LABEL: Record<string, string> = {
  educational: '干货教程', storytelling: '故事叙述', listicle: '清单盘点', review: '测评推荐',
};

const SLIDES_SCHEMA = `"slides": [
    {
      "type": "cover",
      "heading": "封面大标题（10-15字，一句话概括核心价值，带1个emoji点缀）",
      "subheading": "副标题（补充信息或引发好奇，15-20字）"
    },
    {
      "type": "content",
      "heading": "本页小标题（要具体不要泛泛，带emoji，如'🍳 3步做出酒店级早餐'）",
      "bullets": ["每条30-50字，是独立完整的干货点，包含具体数据/方法/案例", "避免空洞的废话，每一条都要让读者觉得'有用，值得收藏'", "用'先结论后解释'的结构，如'选A不选B：因为xxx'"]
    },
    ...更多content页（共6-8页，含封面和结尾）,
    {
      "type": "ending",
      "heading": "行动号召语（如'今天就试试吧！'）",
      "subheading": "补充一句互动引导",
      "bullets": ["互动问题1（如'你们最想学哪个？评论区告诉我'）", "互动问题2"]
    }
  ]`;

const SYSTEM_PROMPT_BASE = `你是一个资深的小红书内容创作专家，擅长写出高互动率的爆款笔记。

用户会给你一个主题、赛道和风格，请你生成完整的小红书笔记内容，包含纯文本版和图文卡片版。

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "titles": ["标题1", "标题2", "标题3"],
  "body": "正文内容（纯文本版，用于直接发布）",
  ${SLIDES_SCHEMA},
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"],
  "cover_suggestion": "封面设计建议"
}

创作要求：
- titles：生成3个不同风格的标题候选，每个标题要有emoji开头，控制在20-30字
- body：800-1200字的完整正文，这是要直接粘贴到小红书发布的纯文本
    - 必须用纯文本格式，禁止使用任何markdown语法（不要**加粗**、不要##标题、不要- 列表）
    - 用emoji作为段落开头来视觉分段（如"🌟 "、"💡 "、"✅ "）
    - 段落之间用空行分隔
    - 语气亲切自然，像朋友聊天
    - 正文末尾不要加标签（标签单独在tags字段中）
- slides（图文卡片，这是小红书最核心的展现形式，质量要高）：
  - 共6-8张卡片，第1张cover、最后1张ending、中间4-6张content
  - cover封面：heading 10-15字，一句话说清"看完能得到什么"，subheading补充悬念或痛点
  - content正文卡片：每页2-3个bullet，每条30-50字，必须是具体可执行的干货
    - 好的bullet："早起第1杯水加半颗柠檬，坚持30天皮肤会透亮"
    - 差的bullet："多喝水对皮肤好"
    - 每页heading要具体，如"🍳 3步做出酒店级早餐"而不是"制作方法"
  - ending结尾：heading是行动号召，bullets是2个互动问题引导评论
  - 每张卡片之间要有逻辑递进关系，像讲故事一样
- tags：5个高搜索量的相关标签（不带#号）
- cover_suggestion：一句话封面设计建议
- 只返回JSON，不要有其他文字`;

const SYSTEM_PROMPT_WITH_REF = `你是一个资深的小红书内容创作专家，擅长拆解爆款笔记的成功方法论，并基于此创作全新的原创内容。

用户会给你一个主题、赛道、风格，以及一篇爆款笔记的分析报告。你的任务是：
1. 学习参考笔记的【方法论】：内容框架、情绪节奏、标题技巧、互动设计、标签策略
2. 基于这些方法论，创作一篇【完全原创】的新笔记

⚠️ 原创性要求（非常重要）：
- 禁止复制或改写参考笔记的任何原文句子
- 必须用自己的语言、自己的案例、自己的观点重新创作
- 可以借鉴其框架结构，但具体内容必须全新
- 目标是"学其精髓，出其新意"

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "titles": ["标题1", "标题2", "标题3"],
  "body": "正文内容（纯文本版）",
  ${SLIDES_SCHEMA},
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"],
  "cover_suggestion": "封面设计建议"
}

创作要求：
- titles：3个标题候选，学习参考笔记的标题技巧但完全原创
- body：800-1200字正文，学习参考笔记的框架和节奏，但内容全新
    - 必须用纯文本格式（禁止markdown语法），用emoji开头分段，段落间空行分隔
    - 正文末尾不要加标签
- slides：6-8张图文卡片，每条bullet 30-50字的具体干货，cover标题10-15字说清价值
- tags：5个相关标签
- 只返回JSON，不要有其他文字`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic, track, style, extra_requirements, reference } = body;

    if (!topic || !track || !style) {
      return NextResponse.json({ error: '请填写主题、赛道和风格' }, { status: 400 });
    }

    const trackName = TRACK_LABEL[track] || track;
    const styleName = STYLE_LABEL[style] || style;
    let prompt = `请为小红书创作一篇关于「${topic}」的笔记。\n赛道：${trackName}\n风格：${styleName}`;
    if (reference) {
      prompt += `\n\n以下是参考爆款笔记的分析报告（请学习方法论，创作全新原创内容）：\n${reference}`;
    }
    if (extra_requirements) {
      prompt += `\n额外要求：${extra_requirements}`;
    }

    const systemPrompt = reference ? SYSTEM_PROMPT_WITH_REF : SYSTEM_PROMPT_BASE;
    const raw = await callDashScope(prompt, systemPrompt);
    const result = extractJSON(raw);

    return NextResponse.json(result);
  } catch (e: any) {
    console.error('AI generate error:', e);
    return NextResponse.json({ error: e.message || '生成失败' }, { status: 500 });
  }
}
