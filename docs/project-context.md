---
project_name: '薯量工坊-poc'
user_name: 'caiyiwen'
date: '2026-02-15'
sections_completed:
  ['technology_stack', 'language_rules', 'framework_rules', 'testing_rules', 'quality_rules', 'workflow_rules', 'anti_patterns']
status: 'complete'
rule_count: 42
optimized_for_llm: true
---

# Project Context for AI Agents

_本文件包含 AI agent 在本项目中实现代码时必须遵循的关键规则和模式。重点是 agent 可能遗漏的非显而易见的细节。_

---

## Technology Stack & Versions

### Frontend（Next.js / React）

- **Next.js** 14.2.35 — App Router 模式（非 Pages Router）
- **React** ^18 + **TypeScript** ^5（strict mode 开启）
- **Tailwind CSS** ^3.4.1 + **shadcn/ui** (new-york style) + **tailwindcss-animate**
- **Radix UI** — 10+ headless 组件（dialog, dropdown-menu, select, tabs, toast 等）
- **lucide-react** ^0.564.0 — 图标库
- **ECharts** ^6.0.0 (echarts-for-react) — 图表
- **Fabric.js** ^7.1.0 — Canvas 封面编辑器
- **date-fns** ^4.1.0 — 日期处理
- **Supabase** (@supabase/supabase-js ^2.95.3, @supabase/ssr ^0.8.0) — Auth

### Backend（FastAPI / Python）

- **FastAPI** 0.109.2 + **uvicorn** 0.27.1
- **SQLAlchemy** 2.0.25 (async mode) + **asyncpg** 0.29.0 — PostgreSQL
- **Alembic** 1.13.1 — 数据库迁移
- **Pydantic** 2.6.1 — 数据验证
- **DashScope** 1.17.0 — 阿里通义千问 AI (qwen-max 生成, qwen-plus 调研)
- **httpx** 0.26.0 — HTTP 客户端
- **Python** 3.11 (Docker: python:3.11-slim)

### 部署

- **Docker** + **Railway** (railway.toml)
- Frontend: Vercel 兼容（CORS 已配置 `https://*.vercel.app`）
- Backend 端口: 8000, Frontend 端口: 3000

---

## Critical Implementation Rules

### Language-Specific Rules

- **TypeScript strict mode 已开启** — 不要用 `// @ts-ignore`，必须正确处理类型
- **`@typescript-eslint/no-explicit-any` 已关闭** — 可以用 `any`，但优先使用具体类型
- **未使用变量规则** — `argsIgnorePattern: "^_"`，用 `_` 前缀标记故意忽略的参数
- **路径别名** — 所有导入使用 `@/` 前缀：`import { X } from '@/components/ui/button'`
- **Supabase 动态导入** — 客户端 Supabase 必须用动态导入：`const { createClient } = await import('@/lib/supabase/client')`
- **Python 后端** — 全部使用 async/await 模式，ORM 操作使用 `AsyncSession`

### Framework-Specific Rules

- **'use client' 指令** — 所有使用 hooks、事件处理、browser API 的组件文件必须声明 `'use client'`
- **App Router 路由分组** — `(auth)` 用于登录注册，`(dashboard)` 用于认证后页面，layout.tsx 在分组级别
- **Next.js API Routes 作为代理** — 前端不直连后端，经由 `/app/api/*/route.ts` 代理转发
- **Demo 模式** — `NEXT_PUBLIC_DEMO_MODE=true` 时，API 客户端返回 mock 数据，跳过 Supabase 认证
- **shadcn/ui 组件** — 位于 `components/ui/`，由 CLI 生成，**不要手动修改**这些文件
- **HSL CSS 变量主题** — 颜色通过 `globals.css` 中的 CSS 变量定义（如 `--primary: 239 84% 67%`），Tailwind 引用变量
- **品牌色系统** — 紫蓝渐变 SaaS 风格：
  - 主渐变: `from-indigo-600 to-violet-600`
  - 主实色: `indigo-600`（按钮、链接、激活态）
  - 浅底色: `indigo-50`（激活背景、Badge）
  - 页面背景: `from-indigo-50/50 via-white to-violet-50/50`
  - 阴影色: `shadow-indigo-500/20`
  - 图表色: `#6366f1`（indigo-500）
  - **红色仅用于语义色**：删除/错误/弱点标记，不是品牌色
- **FastAPI 服务层模式** — 路由 → 服务层 → AI/数据库，业务逻辑在 `services/` 而非 `endpoints/`
- **AI Prompt 模板** — 集中在 `server/app/prompts/` 目录，不要内联 prompt

### Testing Rules

- **目前无正式测试框架配置** — 未发现 jest/vitest/pytest 配置文件
- 如需添加测试，前端用 **Vitest + React Testing Library**（与 Next.js 14 兼容）
- 后端用 **pytest + httpx.AsyncClient**（FastAPI 推荐）
- 测试文件命名：前端 `*.test.tsx`，后端 `test_*.py`

### Code Quality & Style Rules

- **文件命名** — 前端组件用 **kebab-case**：`content-card.tsx`、`ai-writer-panel.tsx`
- **后端文件命名** — Python 用 **snake_case**：`ai_service.py`、`content_service.py`
- **组件结构** — 按功能域组织：`components/ai/`、`components/content/`、`components/research/`
- **Hook 命名** — `use-` 前缀 kebab-case 文件名：`use-auth.ts`、`use-toast.ts`
- **API 客户端模块化** — `lib/api.ts` 导出多个命名空间：`contentApi`、`aiApi`、`researchApi` 等
- **类型定义集中** — 所有共享类型在 `lib/types.ts`，常量在 `lib/constants.ts`
- **ESLint 配置** — 继承 `next/core-web-vitals` + `next/typescript`
- **不要添加多余注释** — 代码自解释，只在非显而易见的逻辑处加注释

### Development Workflow Rules

- **Git 分支** — `main` 是主分支（用于 PR），当前开发在 `master`
- **环境变量** — 不要提交 `.env.local`，参考 `.env.example` 模板
- **关键环境变量**：
  - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase 认证
  - `NEXT_PUBLIC_API_URL` — 后端 API 地址（默认 `http://localhost:8000`）
  - `NEXT_PUBLIC_DEMO_MODE` — `true` 启用 Demo 模式
  - `DASHSCOPE_API_KEY` — 阿里 AI API 密钥
- **开发启动** — 前端: `cd client && npm run dev`，后端: `cd server && uvicorn app.main:app --port 8000`
- **数据库迁移** — 使用 Alembic：`alembic upgrade head`

### Critical Don't-Miss Rules

- **不要使用 Pages Router 写法** — 本项目是 App Router，路由在 `app/` 目录下，不要创建 `pages/` 目录
- **不要在 Server Component 中使用 hooks** — 有 hooks 的组件必须标记 `'use client'`
- **不要修改 shadcn/ui 组件** — `components/ui/` 下的文件由 CLI 生成，修改会被覆盖
- **不要在前端直连 DashScope** — AI 调用链：前端 → Next.js API Route → FastAPI → DashScope
- **不要将品牌色用红色** — 已升级为紫蓝渐变（indigo/violet），红色仅保留为语义色（删除/错误）
- **不要硬编码 AI 模型名称** — 模型配置在 `server/app/config.py`：`DEFAULT_MODEL` 和 `RESEARCH_MODEL`
- **API 路由前缀** — 后端 API 统一使用 `/api/v1/` 前缀
- **UUID 主键** — 所有数据库模型使用 UUID 作为主键，不是自增 ID
- **中文界面** — UI 文案全部使用简体中文，不要混入英文 UI 文案
- **ECharts 动态导入** — 使用 `next/dynamic` + `{ ssr: false }` 导入 echarts-for-react，避免 SSR 报错
- **Fabric.js 动态导入** — Canvas 编辑器中 `await import('fabric')` 动态导入，不要顶层导入

---

## Usage Guidelines

**For AI Agents:**

- 在实现任何代码前阅读本文件
- 严格遵循以上所有规则
- 遇到不确定时，选择更严格的选项
- 发现新模式时更新本文件

**For Humans:**

- 保持本文件精简，聚焦 agent 需要的信息
- 技术栈变更时及时更新
- 每季度审查一次，移除过时规则
- 移除随时间变得显而易见的规则

Last Updated: 2026-02-15
