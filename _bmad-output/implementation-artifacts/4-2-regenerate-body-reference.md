# Story 4.2: 正文重新生成 & 调研参考上下文

Status: review

## Story

As a 内容创作者,
I want 重新生成正文并能将调研结果作为参考上下文注入,
so that AI 能基于数据洞察产出更有针对性的内容。

## Acceptance Criteria

1. 「重新生成正文」功能
2. POST /api/ai/regenerate-body 端点
3. 调研→创作 reference 通过 sessionStorage 传递
4. AI 面板显示参考上下文指示

## Tasks / Subtasks

- [x] Task 1: 验证正文重新生成 (AC: #1, #2)
  - [x] 1.1 确认 api/ai/regenerate-body/route.ts
- [x] Task 2: 验证调研参考 (AC: #3, #4)
  - [x] 2.1 确认 sessionStorage reference 传递逻辑

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 4.2]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 4 ACs verified against existing source code
- api/ai/regenerate-body/route.ts: endpoint confirmed
- sessionStorage reference passing logic confirmed
- AI panel reference context indicator confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
