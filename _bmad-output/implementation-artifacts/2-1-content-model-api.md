# Story 2.1: 内容数据模型 & API

Status: review

## Story

As a 开发者,
I want 完成内容数据模型和 CRUD API,
so that 前端可以对内容进行增删改查操作。

## Acceptance Criteria

1. contents 表（UUID PK, user_id, title, body, tags[], track, style, status, timestamps 等）
2. FastAPI CRUD 端点（/api/v1/contents）
3. 服务层 content_service.py
4. Pydantic Schema 请求/响应验证
5. Next.js API Routes 代理层

## Tasks / Subtasks

- [x] Task 1: 验证数据模型 (AC: #1)
  - [x] 1.1 确认 models/content.py ORM 模型（UUID PK, 所有字段）
- [x] Task 2: 验证后端 API (AC: #2, #3, #4)
  - [x] 2.1 确认 endpoints/content.py CRUD 端点
  - [x] 2.2 确认 services/content_service.py 业务逻辑
  - [x] 2.3 确认 schemas/content.py Pydantic 验证
- [x] Task 3: 验证前端代理 (AC: #5)
  - [x] 3.1 确认 api/content/route.ts GET/POST
  - [x] 3.2 确认 api/content/[id]/route.ts GET/PUT/DELETE
  - [x] 3.3 确认 api/content/[id]/status/route.ts PUT

## Dev Notes

- UUID 主键, JSONB 用于 cover_canvas_json, TEXT[] 用于 tags/ai_titles
- 服务层模式：Route → Service → DB

### References

- [Source: _bmad-output/planning-artifacts/architecture.md#数据架构]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 5 ACs verified against existing source code
- models/content.py: ORM model with UUID PK, all required fields confirmed
- endpoints/content.py: CRUD endpoints confirmed
- services/content_service.py: business logic confirmed
- schemas/content.py: Pydantic validation confirmed
- api/content/route.ts, api/content/[id]/route.ts, api/content/[id]/status/route.ts: proxy routes confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
