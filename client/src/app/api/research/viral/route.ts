import { NextRequest, NextResponse } from 'next/server';
import { callDashScope, callDashScopeVision, extractJSON } from '@/lib/dashscope';
import { addReport } from '@/lib/store';

const XHS_LINK_REGEX = /https?:\/\/(www\.xiaohongshu\.com|xhslink\.com)\S*/i;
const XHS_SHARE_TITLE_REGEX = /【([^】]+?)(?:\s*[-|]\s*[^】]*?\|\s*小红书[^】]*)?】/;

function extractUrlFromText(text: string): string {
  const match = text.match(XHS_LINK_REGEX);
  if (match) return match[0];
  throw new Error('未找到有效的小红书链接');
}

function extractShareTitle(text: string): string | null {
  const match = text.match(XHS_SHARE_TITLE_REGEX);
  return match ? match[1].trim() : null;
}

interface ScrapedNote {
  title: string;
  body: string;
  tags: string[];
  imageUrls: string[];
  hasRichContent: boolean; // true if we got meaningful body text
}

async function fetchNoteFromUrl(url: string): Promise<ScrapedNote> {
  const result: ScrapedNote = { title: '', body: '', tags: [], imageUrls: [], hasRichContent: false };

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
    });
    if (!res.ok) return result;
    const html = await res.text();

    // Parse __INITIAL_STATE__
    const stateMatch = html.match(/__INITIAL_STATE__\s*=\s*({[\s\S]*?})\s*<\/script>/);
    let state: Record<string, any> | null = null;
    if (stateMatch) {
      try {
        state = JSON.parse(stateMatch[1].replace(/undefined/g, 'null'));
      } catch {}
    }

    if (state) {
      const noteData = state.note?.noteDetailMap;
      if (noteData) {
        const firstNote = Object.values(noteData)[0] as any;
        if (firstNote?.note) {
          const n = firstNote.note;
          result.title = n.title || '';
          result.body = n.desc || '';
          result.tags = (n.tagList || []).map((t: any) => t.name);
          // Extract image URLs from imageList
          const imageList = n.imageList || n.images || [];
          for (const img of imageList) {
            const imgUrl = img.urlDefault || img.url || img.infoList?.[0]?.url;
            if (imgUrl) {
              const fullUrl = imgUrl.startsWith('//') ? 'https:' + imgUrl : imgUrl;
              result.imageUrls.push(fullUrl);
            }
          }
        }
      }
    }

    // Fallback to meta tags
    if (!result.title) {
      const titleMatch = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/)
        || html.match(/<meta[^>]*name="og:title"[^>]*content="([^"]*)"/)
        || html.match(/<title>([^<]*)<\/title>/);
      result.title = titleMatch?.[1]?.replace(/\s*[-|]?\s*小红书.*$/, '').trim() || '';
    }
    if (!result.body) {
      const descMatch = html.match(/<meta[^>]*property="og:description"[^>]*content="([^"]*)"/)
        || html.match(/<meta[^>]*name="og:description"[^>]*content="([^"]*)"/)
        || html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)">/);
      result.body = descMatch?.[1] || '';
    }
    // Fallback: extract og:image as cover
    if (result.imageUrls.length === 0) {
      const ogImage = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/);
      if (ogImage?.[1]) {
        const imgUrl = ogImage[1].startsWith('//') ? 'https:' + ogImage[1] : ogImage[1];
        result.imageUrls.push(imgUrl);
      }
    }
  } catch {
    // Network error — return empty result
  }

  // Consider content "rich" if body has at least 30 chars of real text
  result.hasRichContent = result.body.length >= 30;
  return result;
}

/**
 * Use vision model to OCR text from note images
 */
async function ocrNoteImages(imageUrls: string[], title?: string): Promise<string> {
  // Send up to 6 images to avoid token limits
  const urls = imageUrls.slice(0, 6);
  const prompt = `这是一篇小红书笔记的图片${title ? `（标题：${title}）` : ''}。请提取图片中的所有文字内容，包括正文、标签等。按顺序整理输出，不要遗漏。只输出提取到的文字，不要加任何解释。`;
  const text = await callDashScopeVision(urls, prompt);
  return text;
}

function formatScrapedNote(note: ScrapedNote): string {
  const parts: string[] = [];
  if (note.title) parts.push(`标题：${note.title}`);
  if (note.body) parts.push(`正文：${note.body}`);
  if (note.tags.length > 0) parts.push(`标签：${note.tags.map(t => '#' + t).join(' ')}`);
  return parts.join('\n\n');
}

const SYSTEM_PROMPT_TOPIC = `你是一个资深的小红书爆款内容研究专家，精通内容运营、用户心理和平台算法。用户会给你一个主题，请你联网搜索该主题下近期的爆款笔记，进行深度拆解分析。

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "query": "用户输入的主题",
  "summary": "3-4句话深度总结该主题下爆款笔记的核心成功模式、用户心理和内容趋势",
  "viral_notes": [
    {
      "title": "爆款笔记标题（尽量还原真实标题风格和语气）",
      "estimated_likes": "估算点赞量，如2w+/8000+",
      "content_format": "图文/视频/合集/教程",
      "key_elements": ["关键元素1", "关键元素2", "关键元素3", "关键元素4"],
      "emotional_hook": "这篇笔记触发的核心情绪（如焦虑、好奇、FOMO、共鸣、惊喜等）",
      "target_audience": "主要吸引的受众描述",
      "why_viral": "深度分析为什么能爆：从标题、内容、视觉、情绪、时机等多维度拆解",
      "engagement_pattern": "互动特征：用户主要在评论区聊什么、收藏动机是什么"
    }
  ],
  "audience_insights": {
    "who_engages": "什么样的人在看这类内容",
    "save_triggers": ["触发收藏的因素1", "触发收藏的因素2", "触发收藏的因素3"],
    "share_triggers": ["触发分享的因素1", "触发分享的因素2"],
    "comment_patterns": ["常见评论类型1", "常见评论类型2", "常见评论类型3"]
  },
  "emotional_triggers": [
    {"emotion": "情绪名称", "how_to_use": "如何在内容中运用这种情绪", "example": "具体的句式或表达示例"}
  ],
  "title_patterns": [
    {"pattern": "标题公式名称", "template": "标题模板（用[]表示可替换部分）", "example": "实际示例", "why_works": "为什么有效"}
  ],
  "hook_techniques": [
    {"technique": "开头技巧名称", "description": "如何运用", "example": "示例开头语"}
  ],
  "content_structure": {
    "recommended_length": "建议正文字数范围",
    "opening": "开头写法的详细建议（含具体示例）",
    "middle": "中间内容的组织方式（含信息密度建议）",
    "ending": "结尾写法建议（含互动引导技巧）",
    "tone_guide": "整体语气风格建议",
    "emoji_strategy": "emoji使用策略"
  },
  "visual_style_guide": {
    "cover_type": "推荐的封面类型（纯图/文字图/对比图/数字图等）",
    "color_scheme": "推荐配色方案",
    "layout_tips": ["排版建议1", "排版建议2"],
    "text_overlay": "封面文字建议（字数、字体、位置）",
    "image_count": "建议图片数量和每张图的内容安排"
  },
  "seo_discovery": {
    "primary_channel": "主要流量来源（搜索/推荐/关注）",
    "search_keywords": ["搜索发现的关键词1", "搜索发现的关键词2", "搜索发现的关键词3"],
    "algorithm_tips": "当前算法对这类内容的偏好",
    "discovery_strategy": "提升曝光的具体策略"
  },
  "differentiation_tips": [
    {"strategy": "差异化策略名称", "detail": "具体怎么做", "example": "示例说明"}
  ],
  "replication_roadmap": [
    {"step": 1, "action": "第一步做什么", "detail": "详细说明"},
    {"step": 2, "action": "第二步做什么", "detail": "详细说明"},
    {"step": 3, "action": "第三步做什么", "detail": "详细说明"},
    {"step": 4, "action": "第四步做什么", "detail": "详细说明"},
    {"step": 5, "action": "第五步做什么", "detail": "详细说明"}
  ]
}

要求：
- viral_notes 提供5个典型爆款笔记的深度拆解，每个都要多维度分析（标题、情绪、受众、互动）
- audience_insights 要深入分析用户的收藏/分享/评论动机
- emotional_triggers 提供3-4种有效的情绪触发策略
- title_patterns 提供4-5种标题公式，每种都要有模板和实例
- hook_techniques 提供3-4种开头技巧
- content_structure 要给出详细的写作框架和字数建议
- visual_style_guide 要覆盖封面设计到图文排版的完整视觉策略
- seo_discovery 要分析流量来源和搜索关键词
- differentiation_tips 提供3-4条差异化建议
- replication_roadmap 提供5步可执行的复制路线图
- 基于真实的小红书爆款笔记分析，数据和案例尽量贴近真实
- 分析要深入具体，每个字段都要有干货，不要泛泛而谈
- 只返回JSON，不要有其他文字`;

const SYSTEM_PROMPT_NOTE_SEARCH = `你是一个专业的小红书内容运营分析师。用户会给你一篇小红书笔记的链接和部分信息，这篇笔记可能是图文笔记（文字在图片中），所以提供的文字内容可能不完整。

请你通过联网搜索这篇笔记的链接或标题，尽可能找到这篇笔记的完整信息（标题、正文、评论区讨论、点赞数据等），然后进行深度分析。

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "query": "笔记标题或主题的简短概括",
  "mode": "note",
  "summary": "2-3句话总结这篇笔记的整体质量和爆款潜力",
  "score": {
    "overall": 0-100的整数,
    "title_score": 0-100,
    "content_score": 0-100,
    "tag_score": 0-100,
    "structure_score": 0-100
  },
  "title_analysis": {
    "current_title": "当前标题",
    "strengths": ["标题优点1", "标题优点2"],
    "weaknesses": ["标题不足1"],
    "suggested_titles": ["优化标题建议1", "优化标题建议2", "优化标题建议3"]
  },
  "content_analysis": {
    "strengths": ["内容优点1", "内容优点2", "内容优点3"],
    "weaknesses": ["内容不足1", "内容不足2"],
    "structure_review": "对正文结构的评价",
    "emotion_tone": "情感基调分析"
  },
  "tag_analysis": {
    "current_tags": ["当前使用的标签"],
    "missing_tags": ["建议补充的高搜索量标签"],
    "tag_strategy": "标签策略建议"
  },
  "viral_potential": {
    "level": "high/medium/low",
    "reasons": ["爆款理由1", "爆款理由2"],
    "risks": ["风险点1"]
  },
  "improvement_tips": ["具体改进建议1", "具体改进建议2", "具体改进建议3", "具体改进建议4", "具体改进建议5"],
  "cover_suggestion": "封面优化建议"
}

要求：
- 必须先联网搜索这篇笔记获取更多信息，再进行分析
- 如果是图文笔记，请在分析中考虑图片内容的可能性
- score 各维度打分要客观
- improvement_tips 提供5条具体可操作的改进建议
- suggested_titles 提供3个优化后的标题
- 只返回JSON，不要有其他文字`;

const SYSTEM_PROMPT_NOTE = `你是一个专业的小红书内容运营分析师。用户会给你一篇具体的小红书笔记内容，请你深度分析这篇笔记的爆款要素。

你必须返回严格的JSON格式（不要包含markdown代码块标记），结构如下：
{
  "query": "笔记标题或主题的简短概括",
  "mode": "note",
  "summary": "2-3句话总结这篇笔记的整体质量和爆款潜力",
  "score": {
    "overall": 0-100的整数,
    "title_score": 0-100,
    "content_score": 0-100,
    "tag_score": 0-100,
    "structure_score": 0-100
  },
  "title_analysis": {
    "current_title": "当前标题",
    "strengths": ["标题优点1", "标题优点2"],
    "weaknesses": ["标题不足1"],
    "suggested_titles": ["优化标题建议1", "优化标题建议2", "优化标题建议3"]
  },
  "content_analysis": {
    "strengths": ["内容优点1", "内容优点2", "内容优点3"],
    "weaknesses": ["内容不足1", "内容不足2"],
    "structure_review": "对正文结构的评价（开头是否吸引、中间是否有干货、结尾是否有互动引导）",
    "emotion_tone": "情感基调分析（如：亲切、专业、幽默等）"
  },
  "tag_analysis": {
    "current_tags": ["当前使用的标签"],
    "missing_tags": ["建议补充的高搜索量标签"],
    "tag_strategy": "标签策略建议"
  },
  "viral_potential": {
    "level": "high/medium/low",
    "reasons": ["爆款理由1", "爆款理由2"],
    "risks": ["风险点1"]
  },
  "improvement_tips": ["具体改进建议1", "具体改进建议2", "具体改进建议3", "具体改进建议4", "具体改进建议5"],
  "cover_suggestion": "封面优化建议"
}

要求：
- score 各维度打分要客观，不要都打高分
- improvement_tips 提供5条具体可操作的改进建议
- suggested_titles 提供3个优化后的标题
- 分析要深入具体，不要泛泛而谈
- 只返回JSON，不要有其他文字`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, note_url, note_content, track } = body;

    // Determine input type
    let content = '';
    let inputType: 'topic' | 'note' = 'topic';
    let queryInput = query || '';

    let noteUrl: string | null = null;
    let shareTitle: string | null = null;
    let scrapedImages: string[] = [];

    if (note_content) {
      // Direct pasted content — always has rich content
      content = note_content;
      inputType = 'note';
      queryInput = note_content.slice(0, 50) + '...';
    } else if (note_url) {
      // Extract clean URL from share text (user may paste full share text)
      noteUrl = extractUrlFromText(note_url);
      shareTitle = extractShareTitle(note_url);
      const scraped = await fetchNoteFromUrl(noteUrl);
      if (scraped.hasRichContent) {
        content = formatScrapedNote(scraped);
      }
      scrapedImages = scraped.imageUrls;
      if (!shareTitle && scraped.title) shareTitle = scraped.title;
      inputType = 'note';
      queryInput = shareTitle || noteUrl;
    } else if (query) {
      // Check if query contains a URL
      const urlMatch = query.match(XHS_LINK_REGEX);
      if (urlMatch) {
        noteUrl = urlMatch[0];
        shareTitle = extractShareTitle(query);
        const scraped = await fetchNoteFromUrl(urlMatch[0]);
        if (scraped.hasRichContent) {
          content = formatScrapedNote(scraped);
        }
        scrapedImages = scraped.imageUrls;
        if (!shareTitle && scraped.title) shareTitle = scraped.title;
        inputType = 'note';
        queryInput = shareTitle || noteUrl;
      } else if (query.length > 100) {
        // Long text = pasted note content
        content = query;
        inputType = 'note';
        queryInput = query.slice(0, 50) + '...';
      }
    }

    if (inputType === 'note') {
      let raw: string;

      if (content) {
        // Rich content available — direct analysis
        const prompt = `请深度分析以下小红书笔记的爆款要素：\n\n${content}`;
        raw = await callDashScope(prompt, SYSTEM_PROMPT_NOTE);
      } else if (scrapedImages.length > 0) {
        // Image-based note — OCR first, then analyze
        console.log(`[Viral] Image note detected, OCR ${scrapedImages.length} images...`);
        const ocrText = await ocrNoteImages(scrapedImages, shareTitle || undefined);
        const parts: string[] = [];
        if (shareTitle) parts.push(`标题：${shareTitle}`);
        parts.push(`以下是从笔记图片中提取的文字内容：\n${ocrText}`);
        const prompt = `请深度分析以下小红书笔记的爆款要素：\n\n${parts.join('\n\n')}`;
        raw = await callDashScope(prompt, SYSTEM_PROMPT_NOTE);
      } else {
        // No images and no content — fallback to web search
        const hints: string[] = [];
        if (noteUrl) hints.push(`笔记链接：${noteUrl}`);
        if (shareTitle) hints.push(`笔记标题：${shareTitle}`);
        const prompt = `请联网搜索并深度分析以下小红书笔记的爆款要素（这可能是一篇图文笔记，文字内容在图片中）：\n\n${hints.join('\n')}`;
        raw = await callDashScope(prompt, SYSTEM_PROMPT_NOTE_SEARCH);
      }

      const resultData = extractJSON(raw);

      const report = {
        id: `r-v-${Date.now()}`,
        report_type: 'viral' as const,
        query_input: queryInput,
        track: track || null,
        result_data: resultData,
        search_sources: null,
        created_at: new Date().toISOString(),
      };

      addReport(report as any);
      return NextResponse.json(report);
    } else {
      // Topic-based analysis
      if (!query) {
        return NextResponse.json({ error: '请输入分析主题、粘贴笔记内容或小红书链接' }, { status: 400 });
      }

      const trackHint = track ? `，赛道方向：${track}` : '';
      const prompt = `分析小红书上「${query}」主题的爆款笔记${trackHint}。请联网搜索最新的热门笔记后进行拆解分析。`;

      const raw = await callDashScope(prompt, SYSTEM_PROMPT_TOPIC);
      const resultData = extractJSON(raw);

      const report = {
        id: `r-v-${Date.now()}`,
        report_type: 'viral' as const,
        query_input: query,
        track: track || null,
        result_data: resultData,
        search_sources: null,
        created_at: new Date().toISOString(),
      };

      addReport(report as any);
      return NextResponse.json(report);
    }
  } catch (e: any) {
    console.error('Viral API error:', e);
    return NextResponse.json({ error: e.message || '分析失败' }, { status: 500 });
  }
}
