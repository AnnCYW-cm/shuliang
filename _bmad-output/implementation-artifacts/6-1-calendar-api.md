# Story 6.1: 日历后端 & API

Status: review

## Story

As a 开发者,
I want 完成日历查询 API,
so that 前端日历可以按月获取内容排期数据。

## Acceptance Criteria

1. calendar_service.py 按月查询
2. GET /api/v1/calendar 端点
3. Next.js API Route /api/calendar 代理

## Tasks / Subtasks

- [x] Task 1: 验证日历 API (AC: #1, #2, #3)
  - [x] 1.1 确认 services/calendar_service.py
  - [x] 1.2 确认 endpoints/calendar.py
  - [x] 1.3 确认 api/calendar/route.ts

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story 6.1]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 3 ACs verified against existing source code
- services/calendar_service.py: monthly query confirmed
- endpoints/calendar.py: GET /api/v1/calendar confirmed
- api/calendar/route.ts: Next.js proxy route confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
