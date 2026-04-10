# Story 5.2: 热词趋势分析页面

Status: review

## Story

As a 内容创作者,
I want 搜索关键词查看小红书热度趋势和内容建议,
so that 我能找到热门话题来创作。

## Acceptance Criteria

1. 热词趋势页 /research/trending
2. trending-chart.tsx ECharts 图表（动态导入 ssr:false）
3. 图表主色 #6366f1
4. 编号圆圈 bg-indigo-100 text-indigo-600
5. 「生成同款」按钮 indigo-violet 渐变

## Tasks / Subtasks

- [x] Task 1: 验证趋势页 (AC: #1, #2, #3, #4, #5)
  - [x] 1.1 确认 research/trending/page.tsx
  - [x] 1.2 确认 trending-chart.tsx ECharts + indigo 品牌色
  - [x] 1.3 确认 api/research/trending/route.ts

## Dev Notes
- ECharts 必须 next/dynamic + { ssr: false }

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 5.2]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 5 ACs verified against existing source code
- research/trending/page.tsx: trending page confirmed
- trending-chart.tsx: ECharts dynamic import (ssr:false) confirmed
- Chart color #6366f1, number circles bg-indigo-100 text-indigo-600 confirmed
- Generate button indigo-violet gradient confirmed
- api/research/trending/route.ts confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
