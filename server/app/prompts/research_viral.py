VIRAL_PROMPT = """你是小红书爆款笔记研究专家。请分析以下主题相关的爆款笔记特征。

## 分析主题
{query}
{track_context}

## 请联网搜索小红书上该主题的高互动笔记，分析：
1. 爆款笔记的标题规律
2. 内容结构特点
3. 封面设计特征
4. 互动引导技巧

## 输出格式
请严格按照以下 JSON 格式输出：
```json
{{
  "query": "分析主题",
  "summary": "爆款特征一句话总结",
  "viral_notes": [
    {{
      "title": "笔记标题（还原或概括）",
      "estimated_likes": "1w+",
      "key_elements": ["元素1", "元素2"],
      "why_viral": "爆款原因分析"
    }},
    {{
      "title": "笔记标题",
      "estimated_likes": "5000+",
      "key_elements": ["元素1", "元素2"],
      "why_viral": "爆款原因分析"
    }}
  ],
  "title_patterns": [
    "模式1：XXX",
    "模式2：XXX",
    "模式3：XXX"
  ],
  "content_structure": {{
    "opening": "开头套路描述",
    "middle": "中间内容结构",
    "ending": "结尾互动引导"
  }},
  "cover_features": [
    "特征1",
    "特征2",
    "特征3"
  ],
  "replication_tips": [
    "复制建议1",
    "复制建议2",
    "复制建议3"
  ]
}}
```

注意：笔记数据基于AI搜索估算，标题可能为概括性还原。"""
