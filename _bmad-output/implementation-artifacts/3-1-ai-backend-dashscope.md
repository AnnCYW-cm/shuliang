# Story 3.1: AI 生成后端（DashScope 集成）

Status: review

## Story

As a 开发者,
I want 完成 DashScope AI 内容生成的后端集成,
so that 前端可以调用 API 获得 AI 生成的内容。

## Acceptance Criteria

1. ai_service.py DashScope 集成（qwen-max）
2. prompts/content_generation.py Prompt 模板
3. POST /api/v1/ai/generate 端点
4. Pydantic Schema（AIGenerateRequest/Response）
5. 不硬编码模型名（使用 config.py）

## Tasks / Subtasks

- [x] Task 1: 验证 AI 服务 (AC: #1, #5)
  - [x] 1.1 确认 services/ai_service.py
  - [x] 1.2 确认 config.py DASHSCOPE_GENERATION_MODEL
- [x] Task 2: 验证 Prompt (AC: #2)
  - [x] 2.1 确认 prompts/content_generation.py
- [x] Task 3: 验证 API (AC: #3, #4)
  - [x] 3.1 确认 endpoints/ai.py
  - [x] 3.2 确认 schemas/ai.py

## Dev Notes
### References
- [Source: _bmad-output/planning-artifacts/architecture.md#AI 调用架构]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6
### Debug Log References
### Completion Notes List
- All 5 ACs verified against existing source code
- services/ai_service.py: DashScope qwen-max integration confirmed
- config.py: DASHSCOPE_GENERATION_MODEL config confirmed
- prompts/content_generation.py: prompt template confirmed
- endpoints/ai.py: POST /api/v1/ai/generate confirmed
- schemas/ai.py: Pydantic request/response confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
