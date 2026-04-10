# Story 6.2: 日历视图页面

Status: review

## Story

As a 内容创作者,
I want 在月历中直观查看每日的内容排期和发布状态,
so that 我能合理安排发布节奏。

## Acceptance Criteria

1. 日历页 /content/calendar
2. calendar-view.tsx 月历网格
3. 今日高亮 ring-indigo-500 bg-indigo-50/30
4. 今日圆点 bg-indigo-600
5. 月份切换

## Tasks / Subtasks

- [x] Task 1: 验证日历视图 (AC: #1, #2, #3, #4, #5)
  - [x] 1.1 确认 content/calendar/page.tsx
  - [x] 1.2 确认 calendar-view.tsx 月历 + indigo 今日高亮

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 6.2]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 5 ACs verified against existing source code
- content/calendar/page.tsx: calendar page confirmed
- calendar-view.tsx: monthly grid + month navigation confirmed
- Today highlight ring-indigo-500 bg-indigo-50/30 confirmed
- Today dot bg-indigo-600 confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
