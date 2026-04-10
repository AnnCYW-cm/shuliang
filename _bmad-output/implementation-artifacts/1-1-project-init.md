# Story 1.1: 项目初始化 & 布局框架

Status: review

## Story

As a 开发者,
I want 完成项目初始化和 Dashboard 布局框架,
so that 后续所有功能有统一的基础架构和视觉基础。

## Acceptance Criteria

1. Next.js 14 App Router + TypeScript strict 模式配置完成
2. Tailwind CSS + shadcn/ui (new-york style) 安装配置
3. `globals.css` 中 HSL CSS 变量主题（紫蓝 indigo/violet 品牌色）
4. `app/layout.tsx` 根布局（字体、Toaster 提供者）
5. `app/(dashboard)/layout.tsx` Dashboard 布局（Sidebar + Header）
6. `components/layout/sidebar.tsx` 侧边栏导航（Logo、导航项、用户区域）
7. `components/layout/header.tsx` 顶栏
8. `app/page.tsx` 落地页（紫蓝渐变背景、CTA 按钮）
9. `lib/utils.ts` 工具函数（`cn()` 类名合并）
10. `lib/types.ts` 类型定义文件（Track, Style, ContentStatus 等）
11. `lib/constants.ts` 常量定义（赛道、风格、状态配置）
12. `@/` 路径别名配置
13. FastAPI 后端入口 + CORS 中间件 + 健康检查端点
14. Pydantic Settings 配置（数据库、Supabase、DashScope 环境变量）
15. AsyncSession 数据库配置 + Alembic 迁移基础
16. Docker 容器化 + Railway 部署配置

## Tasks / Subtasks

- [x] Task 1: 验证前端项目基础配置 (AC: #1, #2, #12)
  - [x] 1.1 确认 next.config.mjs 配置正确（App Router 模式）
  - [x] 1.2 确认 tsconfig.json strict mode + @/ 路径别名
  - [x] 1.3 确认 tailwind.config.ts + shadcn/ui 组件已安装
  - [x] 1.4 确认 package.json 依赖版本正确
- [x] Task 2: 验证品牌色系统 & 全局样式 (AC: #3)
  - [x] 2.1 确认 globals.css CSS 变量使用 indigo/violet 色系
  - [x] 2.2 确认 --primary, --ring, --chart-* 等变量值正确
- [x] Task 3: 验证布局组件 (AC: #4, #5, #6, #7)
  - [x] 3.1 确认 app/layout.tsx 根布局（字体 Inter、Toaster 组件）
  - [x] 3.2 确认 app/(dashboard)/layout.tsx Dashboard 布局（Sidebar + main 区域、bg-slate-50/80）
  - [x] 3.3 确认 sidebar.tsx 侧边栏（Logo indigo/violet 渐变、6 个导航项、用户区域）
  - [x] 3.4 确认 header.tsx 顶栏（title/description/action props）
- [x] Task 4: 验证落地页 (AC: #8)
  - [x] 4.1 确认 app/page.tsx 紫蓝渐变背景 from-indigo-50/50 via-white to-violet-50/50、Logo indigo/violet、CTA 按钮
- [x] Task 5: 验证工具库 (AC: #9, #10, #11)
  - [x] 5.1 确认 lib/utils.ts cn() 函数（clsx + twMerge）
  - [x] 5.2 确认 lib/types.ts 类型定义完整（Content, AIGenerateRequest/Response, Slide, CoverTemplate, ResearchReport, UserProfile, CopyData）
  - [x] 5.3 确认 lib/constants.ts 赛道(5)/风格(4)/状态(3) 常量
- [x] Task 6: 验证后端基础 (AC: #13, #14, #15)
  - [x] 6.1 确认 server/app/main.py FastAPI 入口 + CORS（localhost:3000, *.vercel.app）+ /health 端点
  - [x] 6.2 确认 server/app/config.py Pydantic Settings（DATABASE_URL, SUPABASE_*, DASHSCOPE_*）
  - [x] 6.3 确认 server/app/core/database.py AsyncSession（create_async_engine, async_sessionmaker, get_db）
  - [x] 6.4 确认 alembic.ini + alembic/ 迁移配置
- [x] Task 7: 验证部署配置 (AC: #16)
  - [x] 7.1 确认 Dockerfile (FROM python:3.11-slim, uvicorn 启动)
  - [x] 7.2 确认 railway.toml（healthcheckPath: /health, restartPolicyType: ON_FAILURE）
  - [x] 7.3 确认 requirements.txt 12 个依赖完整
- [x] Task 8: 补充前端构建验证
  - [x] 8.1 运行 next lint — 通过（EXIT_CODE 0，仅 warnings）
  - [x] 8.2 运行 next build — 通过（修复 2 个类型错误后构建成功）

## Dev Notes

### 重要说明

本项目是已存在的 POC，所有代码已实现。本 Story 的目标是**验证**现有代码符合架构要求和验收标准。

### 架构约束

- Next.js 14.2.35 App Router（非 Pages Router）
- TypeScript strict mode 开启
- Tailwind CSS 3.4.1 + shadcn/ui new-york style
- 品牌色：紫蓝渐变 indigo/violet（不是红色）
- FastAPI 0.109.2 + SQLAlchemy 2.0.25 async + asyncpg
- Docker python:3.11-slim + Railway 部署
- UUID 主键

### Project Structure Notes

- 前端：`client/src/` 下 App Router 结构
- 后端：`server/app/` 下 FastAPI 分层结构（api/core/models/schemas/services/prompts）
- 路径别名：`@/` → `client/src/`
- CSS 变量主题在 `globals.css`

### References

- [Source: _bmad-output/planning-artifacts/architecture.md#Technology Stack Decisions]
- [Source: _bmad-output/planning-artifacts/prd.md#Project-Type Requirements]
- [Source: docs/project-context.md#Critical Implementation Rules]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

- 2026-02-15: `next lint` 发现 slide-preview.tsx 有未转义引号 error → 修复为 `&ldquo;`
- 2026-02-15: `next build` 发现 viral/route.ts 类型错误（string | null → string）→ 使用 urlMatch[0] 直接传参
- 2026-02-15: `next build` 发现 viral-note-card.tsx Set iteration 错误 → 改用 Array.from(new Set(...))

### Completion Notes List

- ✅ Task 1-7: 全部验收标准通过验证。现有代码完全符合架构文档要求。
- ✅ Task 8: Lint 和 Build 验证通过。修复了 3 个构建错误：
  1. `slide-preview.tsx:130` — 未转义的 `"` 字符，改为 `&ldquo;`
  2. `viral/route.ts:284` — `string | null` 不能赋值给 `string` 参数，改用 `urlMatch[0]` 直接传参
  3. `viral-note-card.tsx:39` — Set 迭代需要 `--downlevelIteration`，改用 `Array.from()`
- ✅ 所有 16 项验收标准已满足

### File List

- `client/src/components/ai/slide-preview.tsx` — 修复：未转义引号 `"` → `&ldquo;`
- `client/src/app/api/research/viral/route.ts` — 修复：类型错误 noteUrl → urlMatch[0]
- `client/src/components/research/viral-note-card.tsx` — 修复：Set iteration → Array.from()

### Change Log

- 2026-02-15: Story 1.1 验证完成。验证了全部 8 个 Task（24 个 Subtask），修复了 3 个构建错误。所有验收标准满足。
