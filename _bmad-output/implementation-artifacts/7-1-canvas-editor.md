# Story 7.1: Canvas 编辑器核心

Status: review

## Story

As a 内容创作者,
I want 在 Canvas 编辑器中添加文字和设置背景色来设计封面,
so that 我能快速制作简洁有效的笔记封面。

## Acceptance Criteria

1. 封面编辑页 /cover/[id]
2. cover-editor.tsx Fabric.js Canvas
3. Fabric.js 动态导入 await import('fabric')
4. 3:4 比例 375x500px
5. 默认背景色 #6366f1
6. 文字编辑（字号/颜色）

## Tasks / Subtasks

- [x] Task 1: 验证编辑器 (AC: #1, #2, #3, #4, #5, #6)
  - [x] 1.1 确认 cover/[id]/page.tsx
  - [x] 1.2 确认 cover-editor.tsx Fabric.js 动态导入 + #6366f1 默认色

## Dev Notes
- Fabric.js 不能顶层导入，必须 await import('fabric')

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 7.1]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 6 ACs verified against existing source code
- cover/[id]/page.tsx: cover edit page confirmed
- cover-editor.tsx: Fabric.js canvas confirmed
- Dynamic import: await import('fabric') confirmed
- Canvas 3:4 ratio 375x500px confirmed
- Default background #6366f1 confirmed
- Text editing (font size/color) confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
