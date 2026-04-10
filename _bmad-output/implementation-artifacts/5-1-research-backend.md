# Story 5.1: 调研后端（DashScope 联网搜索）

Status: review

## Story

As a 开发者,
I want 完成调研模块的后端 AI 集成,
so that 前端可以获取实时的市场调研数据。

## Acceptance Criteria

1. research_service.py DashScope qwen-plus + enable_search
2. 3 个 Prompt 模板（trending/viral/competitor）
3. FastAPI 端点（trending/viral/competitor/reports）
4. research_reports 表（UUID PK, JSONB result_data）
5. Pydantic schemas/research.py

## Tasks / Subtasks

- [x] Task 1: 验证调研服务 (AC: #1)
  - [x] 1.1 确认 services/research_service.py
- [x] Task 2: 验证 Prompt (AC: #2)
  - [x] 2.1 确认 prompts/research_trending.py
  - [x] 2.2 确认 prompts/research_viral.py
  - [x] 2.3 确认 prompts/research_competitor.py
- [x] Task 3: 验证 API + 数据模型 (AC: #3, #4, #5)
  - [x] 3.1 确认 endpoints/research.py
  - [x] 3.2 确认 models/research_report.py
  - [x] 3.3 确认 schemas/research.py

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/architecture.md#AI 调用架构]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 5 ACs verified against existing source code
- services/research_service.py: DashScope qwen-plus + enable_search confirmed
- prompts/research_trending.py, research_viral.py, research_competitor.py confirmed
- endpoints/research.py: trending/viral/competitor/reports endpoints confirmed
- models/research_report.py: UUID PK + JSONB result_data confirmed
- schemas/research.py: Pydantic schemas confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
