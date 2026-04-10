# Story 4.3: 一键复制格式化文案

Status: review

## Story

As a 内容创作者,
I want 一键复制格式化好的文案到剪贴板,
so that 我能直接粘贴到小红书 APP 发布。

## Acceptance Criteria

1. copy-button.tsx 复制按钮
2. GET /api/content/[id]/copy-data 获取格式化文案
3. 格式：标题 + 正文 + #标签
4. Clipboard API + 成功 toast

## Tasks / Subtasks

- [x] Task 1: 验证复制功能 (AC: #1, #2, #3, #4)
  - [x] 1.1 确认 publish/copy-button.tsx
  - [x] 1.2 确认 api/content/[id]/copy-data/route.ts

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 4.3]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 4 ACs verified against existing source code
- publish/copy-button.tsx: copy button component confirmed
- api/content/[id]/copy-data/route.ts: formatted text API confirmed
- Format: title + body + #tags confirmed
- Clipboard API + success toast confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
