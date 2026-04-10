COMPETITOR_PROMPT = """你是小红书账号分析专家。请分析以下小红书账号的运营策略。

## 分析账号
{account_name}
{track_context}

## 请联网搜索以下信息
1. 该账号的基本信息（粉丝量级、笔记数量）
2. 内容定位和风格特点
3. 高互动笔记的共同特征
4. 发布频率和时间规律

## 输出格式
请严格按照以下 JSON 格式输出：
```json
{{
  "account_name": "账号名称",
  "follower_range": "10w-50w",
  "note_count_range": "100-500",
  "positioning": "一句话定位描述",
  "content_style": "内容风格描述",
  "strengths": ["优势1", "优势2", "优势3"],
  "content_categories": [
    {{"category": "类目", "percentage": 40, "description": "说明"}},
    {{"category": "类目", "percentage": 30, "description": "说明"}}
  ],
  "posting_pattern": {{
    "frequency": "每周3-4篇",
    "best_time": "晚8-10点",
    "description": "发布规律描述"
  }},
  "top_notes_features": [
    "特征1：XXX",
    "特征2：XXX",
    "特征3：XXX"
  ],
  "actionable_insights": [
    "可借鉴点1",
    "可借鉴点2",
    "可借鉴点3"
  ]
}}
```

注意：数据基于AI估算和公开信息，请标注数据仅供参考。"""
