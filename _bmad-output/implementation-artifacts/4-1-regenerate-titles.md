# Story 4.1: 标题重新生成

Status: review

## Story

As a 内容创作者,
I want 对不满意的标题点击「换一批」获得新标题,
so that 我有更多选择直到找到满意的标题。

## Acceptance Criteria

1. 「换一批」按钮
2. POST /api/ai/regenerate-titles 端点
3. 返回 3 个新标题刷新 UI

## Tasks / Subtasks

- [x] Task 1: 验证换标题功能 (AC: #1, #2, #3)
  - [x] 1.1 确认 api/ai/regenerate-titles/route.ts
  - [x] 1.2 确认 UI 中有换标题触发

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 4.1]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 3 ACs verified against existing source code
- api/ai/regenerate-titles/route.ts: endpoint confirmed
- UI trigger for title regeneration confirmed
- Returns 3 new titles confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
