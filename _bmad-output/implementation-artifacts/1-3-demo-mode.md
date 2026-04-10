# Story 1.3: Demo 模式

Status: review

## Story

As a 潜在用户,
I want 无需注册就能体验薯量工坊的所有功能,
so that 我可以在决定注册前了解产品价值。

## Acceptance Criteria

1. 登录页有「体验 Demo」按钮（indigo/violet 渐变）
2. Demo 模式跳过 Supabase 认证
3. 文件存储 lib/store.ts（.data/contents.json, .data/reports.json）
4. API Routes 直调 DashScope（lib/dashscope.ts）
5. 预置种子数据

## Tasks / Subtasks

- [x] Task 1: 验证 Demo 入口 (AC: #1, #2)
  - [x] 1.1 确认 login/page.tsx 有 Demo 按钮 + indigo/violet 渐变
- [x] Task 2: 验证文件存储 (AC: #3, #5)
  - [x] 2.1 确认 lib/store.ts 文件存储实现 + 种子数据
- [x] Task 3: 验证 DashScope 直调 (AC: #4)
  - [x] 3.1 确认 lib/dashscope.ts 直接调用 DashScope API

## Dev Notes

- NEXT_PUBLIC_DEMO_MODE=true 时激活
- 不经过 FastAPI，直接从 Next.js API Route 调用 DashScope

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.3]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- All 5 ACs verified against existing source code
- login/page.tsx: Demo button with indigo/violet gradient confirmed
- lib/store.ts: file storage (.data/contents.json, .data/reports.json) + seed data confirmed
- lib/dashscope.ts: direct DashScope API call confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
