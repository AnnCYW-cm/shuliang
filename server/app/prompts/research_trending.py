TRENDING_PROMPT = """你是小红书平台趋势分析专家。请分析以下关键词在小红书上的热度趋势。

## 分析关键词
{query}
{track_context}

## 请联网搜索以下信息
1. 该关键词在小红书的热度（搜索结果数量级）
2. 相关的热门话题和标签
3. 近期趋势走向（上升/平稳/下降）
4. 关联的热门子话题

## 输出格式
请严格按照以下 JSON 格式输出：
```json
{{
  "keyword": "分析的关键词",
  "heat_level": "hot/warm/cool",
  "heat_score": 85,
  "trend_direction": "rising/stable/declining",
  "summary": "整体趋势一句话总结",
  "related_topics": [
    {{"topic": "话题名", "heat_score": 80, "description": "简述"}},
    {{"topic": "话题名", "heat_score": 75, "description": "简述"}}
  ],
  "hot_tags": ["标签1", "标签2", "标签3", "标签4", "标签5"],
  "content_suggestions": [
    "建议方向1",
    "建议方向2",
    "建议方向3"
  ],
  "weekly_trend": [
    {{"period": "本周", "score": 85}},
    {{"period": "上周", "score": 78}},
    {{"period": "两周前", "score": 70}},
    {{"period": "三周前", "score": 65}}
  ]
}}
```

注意：数据基于AI估算，请在 summary 中说明这一点。"""
