TRACK_DESCRIPTIONS = {
    "lifestyle": "生活方式、日常分享、好物推荐",
    "food": "美食探店、菜谱教程、零食测评",
    "travel": "旅行攻略、景点推荐、旅行日记",
    "beauty": "美妆护肤、穿搭分享、变美技巧",
    "tech": "数码科技、App推荐、效率工具",
}

STYLE_DESCRIPTIONS = {
    "educational": "干货教程型，条理清晰，有实用价值",
    "storytelling": "故事叙述型，有场景感，引发共鸣",
    "listicle": "清单盘点型，条目分明，便于收藏",
    "review": "测评推荐型，真实体验，优缺点分析",
}

FULL_GENERATION_PROMPT = """你是一位资深小红书内容创作专家，擅长写出高互动率的笔记。

## 任务
根据以下信息，生成一篇完整的小红书笔记内容。

## 输入信息
- 主题：{topic}
- 赛道：{track}（{track_desc}）
- 风格：{style}（{style_desc}）
{extra_requirements}

## 输出要求
请严格按照以下 JSON 格式输出，不要输出任何其他内容：
```json
{{
  "titles": ["标题1", "标题2", "标题3"],
  "body": "正文内容",
  "slides": [
    {{"type": "cover", "heading": "封面标题", "subheading": "副标题"}},
    {{"type": "content", "heading": "页面标题", "bullets": ["要点1", "要点2", "要点3"]}},
    {{"type": "ending", "heading": "结尾标题", "subheading": "引导互动"}}
  ],
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"],
  "cover_suggestion": "封面设计建议"
}}
```

## 创作规则
1. **标题**（3个候选）：
   - 15-25字，含emoji
   - 使用数字/疑问/反转等爆款标题技巧
   - 激发好奇心，让人想点击

2. **正文**（500-800字）：
   - 开头用emoji和吸引人的引入
   - 分段清晰，适当使用emoji做段落标记
   - 口语化、亲和力强、有真实感
   - 结尾引导互动（提问/投票/收藏）

3. **标签**（5个）：
   - 包含赛道热门标签
   - 包含主题相关长尾标签
   - 格式如：每日穿搭、好物分享

4. **图文卡片**（3-5页slides）：
   - 第1页为封面（type: cover），包含吸引眼球的标题
   - 中间为内容页（type: content），每页3-5个要点
   - 最后一页为结尾页（type: ending），引导互动

5. **封面建议**：
   - 简短描述封面应该呈现的画面
   - 包含推荐的文字内容和排版风格"""


REFERENCE_PROMPT = """

## 参考内容
以下是一篇爆款笔记的分析，请参考其风格和结构来创作：
{reference}
"""

TITLES_ONLY_PROMPT = """你是小红书标题专家。为以下主题生成3个吸引人的标题。

主题：{topic}
赛道：{track}（{track_desc}）
风格：{style}（{style_desc}）

请严格按照以下 JSON 格式输出：
```json
{{
  "titles": ["标题1", "标题2", "标题3"]
}}
```

标题要求：15-25字，含emoji，使用爆款标题技巧。"""

BODY_ONLY_PROMPT = """你是小红书内容创作专家。根据以下标题和主题，生成笔记正文和标签。

标题：{title}
主题：{topic}
赛道：{track}（{track_desc}）
风格：{style}（{style_desc}）

请严格按照以下 JSON 格式输出：
```json
{{
  "body": "正文内容",
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"]
}}
```

正文要求：500-800字，分段清晰，口语化，有emoji，结尾引导互动。"""
