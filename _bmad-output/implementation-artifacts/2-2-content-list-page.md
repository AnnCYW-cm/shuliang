# Story 2.2: 内容列表页面

Status: review

## Story

As a 内容创作者,
I want 在列表页浏览所有笔记并快速搜索筛选,
so that 我能高效管理大量内容。

## Acceptance Criteria

1. 内容列表页 /content
2. content-list.tsx 列表容器（搜索+筛选）
3. content-card.tsx 卡片（标题/预览/标签/状态/AI标记/时间）
4. status-badge.tsx 状态指示器
5. 「新建内容」按钮 indigo-600
6. 标题悬停 hover:text-indigo-600

## Tasks / Subtasks

- [x] Task 1: 验证列表页 (AC: #1, #2, #5)
  - [x] 1.1 确认 content/page.tsx 页面
  - [x] 1.2 确认 content-list.tsx 搜索/筛选/新建按钮
- [x] Task 2: 验证卡片组件 (AC: #3, #4, #6)
  - [x] 2.1 确认 content-card.tsx 展示字段 + hover:text-indigo-600
  - [x] 2.2 确认 status-badge.tsx 状态颜色

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.2]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 6 ACs verified against existing source code
- content/page.tsx: list page confirmed
- content-list.tsx: search, filter, new button (indigo-600) confirmed
- content-card.tsx: all display fields + hover:text-indigo-600 confirmed
- status-badge.tsx: status color system confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
