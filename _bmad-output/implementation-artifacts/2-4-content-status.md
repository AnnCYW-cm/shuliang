# Story 2.4: 内容状态管理

Status: review

## Story

As a 内容创作者,
I want 通过状态标记管理内容的发布流程,
so that 我能区分草稿、待发布和已发布内容。

## Acceptance Criteria

1. 状态流转 draft → ready → published（可回退）
2. 状态颜色：draft=灰, ready=蓝, published=绿
3. 状态 API PUT /contents/{id}/status

## Tasks / Subtasks

- [x] Task 1: 验证状态系统 (AC: #1, #2, #3)
  - [x] 1.1 确认 STATUS_CONFIG 常量（灰/蓝/绿）
  - [x] 1.2 确认状态切换 API 和 UI

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.4]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 3 ACs verified against existing source code
- STATUS_CONFIG: draft=gray, ready=blue, published=green confirmed
- Status flow: draft → ready → published (reversible) confirmed
- PUT /contents/{id}/status API confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
