# Story 7.2: 封面导出 & 保存

Status: review

## Story

As a 内容创作者,
I want 将设计好的封面导出为 PNG 并保存编辑状态,
so that 我能下载封面图片并随时继续编辑。

## Acceptance Criteria

1. 导出 PNG 2x 分辨率（750x1000px）
2. 导出按钮 bg-indigo-600
3. Canvas JSON 保存/恢复

## Tasks / Subtasks

- [x] Task 1: 验证导出保存 (AC: #1, #2, #3)
  - [x] 1.1 确认 cover-editor.tsx PNG 导出 + JSON 保存 + indigo 按钮

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 7.2]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 3 ACs verified against existing source code
- PNG export 2x resolution (750x1000px) confirmed
- Export button bg-indigo-600 confirmed
- Canvas JSON save/restore confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
