---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - 'docs/project-context.md'
workflowType: 'architecture'
project_name: '薯量工坊-poc'
user_name: 'caiyiwen'
date: '2026-02-15'
status: 'complete'
---

# Architecture Decision Document — Wootile Redbook（薯量工坊）

**Author:** caiyiwen
**Date:** 2026-02-15
**Version:** 1.0

---

## 1. Project Context Analysis

### 1.1 Requirements Overview

基于 PRD 和现有代码分析，薯量工坊是一个 **AI 驱动的小红书内容创作 SaaS 工作台**，核心功能域包括：

| 功能域 | 复杂度 | 关键技术需求 |
|--------|--------|------------|
| AI 内容生成 | 高 | LLM 调用（DashScope）、流式响应、Prompt 工程 |
| 内容管理 CRUD | 中 | PostgreSQL、全文搜索、状态机 |
| 智能调研 | 高 | 联网搜索、数据解析、可视化（ECharts） |
| 发布日历 | 低 | 日期查询、月历 UI |
| 封面编辑器 | 中 | Canvas（Fabric.js）、图片导出 |
| 认证 & 用户 | 低 | Supabase Auth JWT、Demo 模式旁路 |

### 1.2 Non-Functional Requirements Summary

- **性能：** AI 生成 P95 < 15s，页面 LCP < 2s，列表加载 < 500ms
- **可用性：** ≥ 99.5%，AI API 降级重试
- **安全：** API Key 服务端隔离、Supabase RLS 行级安全、CORS 白名单
- **可维护性：** TypeScript strict、服务层分离、Alembic 迁移

### 1.3 Technical Constraints & Dependencies

1. **DashScope 供应商依赖** — AI 功能 100% 依赖阿里通义千问，存在单点故障风险
2. **小红书无开放 API** — 发布只能通过「复制文案」手动操作
3. **POC 双模式架构** — 当前 Demo 模式使用 Next.js API Routes + 文件存储，生产模式使用 FastAPI + PostgreSQL
4. **Fabric.js SSR 不兼容** — 必须动态导入，不能在服务端渲染
5. **ECharts SSR 不兼容** — 必须 `next/dynamic` + `{ ssr: false }`

### 1.4 Cross-Cutting Concerns

- **认证传播：** 前端 Supabase JWT → Next.js API Route → FastAPI（Header 透传）
- **错误处理：** 统一 toast 提示，AI 超时特殊处理（重试 + 友好提示）
- **Demo 模式旁路：** `NEXT_PUBLIC_DEMO_MODE=true` 时跳过所有认证和后端调用
- **中文 UI：** 全部界面文案使用简体中文

---

## 2. Technology Stack Decisions

### 2.1 Primary Technology Domain

**全栈 Web 应用（Full-Stack SaaS）**，前后端分离架构。

### 2.2 Frontend Stack

| 技术 | 版本 | 选择理由 |
|------|------|---------|
| **Next.js** | 14.2.35 | App Router SSR/CSR 混合渲染，API Routes 代理层，Vercel 一键部署 |
| **React** | ^18 | 生态成熟，hooks + 函数组件 |
| **TypeScript** | ^5 (strict) | 类型安全，减少运行时错误 |
| **Tailwind CSS** | ^3.4.1 | Utility-first，快速迭代，与 shadcn/ui 深度集成 |
| **shadcn/ui** | new-york style | 基于 Radix UI 的无障碍组件，可定制不可修改 |
| **ECharts** | ^6.0.0 | 中文生态最好的图表库，支持丰富的数据可视化 |
| **Fabric.js** | ^7.1.0 | Canvas 编辑能力成熟，支持 JSON 序列化 |
| **date-fns** | ^4.1.0 | 轻量日期处理，Tree-shakable |
| **Supabase** | ^2.95.3 | 认证托管，免服务端用户管理 |

### 2.3 Backend Stack

| 技术 | 版本 | 选择理由 |
|------|------|---------|
| **FastAPI** | 0.109.2 | 异步原生，自动 OpenAPI 文档，Pydantic 集成 |
| **Python** | 3.11 | asyncio 成熟，DashScope SDK 原生支持 |
| **SQLAlchemy** | 2.0.25 (async) | 类型安全 ORM，异步查询 |
| **asyncpg** | 0.29.0 | 高性能 PostgreSQL 异步驱动 |
| **Alembic** | 1.13.1 | Schema 版本管理，自动迁移脚本 |
| **Pydantic** | 2.6.1 | 请求/响应验证，与 FastAPI 深度集成 |
| **DashScope** | 1.17.0 | 阿里通义千问官方 SDK，支持联网搜索 |
| **httpx** | 0.26.0 | 异步 HTTP 客户端 |

### 2.4 Infrastructure

| 技术 | 用途 |
|------|------|
| **PostgreSQL** | 主数据库（UUID 主键，JSONB 存储灵活数据） |
| **Docker** | python:3.11-slim 容器化部署 |
| **Railway** | 后端托管（自动部署 + 健康检查） |
| **Vercel** | 前端托管（Next.js 原生支持） |
| **Supabase** | 认证服务 + 未来 RLS 行级安全 |

---

## 3. Core Architectural Decisions

### 3.1 前后端分离 + API 代理层

```
浏览器
  ↓ HTTPS
Next.js (Vercel)
  ├── SSR/CSR 页面渲染
  └── /app/api/* API Routes（代理层）
        ↓ HTTP (内网)
FastAPI (Railway)
  ├── /api/v1/* 业务 API
  └── Services → DashScope / PostgreSQL
```

**决策理由：**
- 前端不直连 DashScope，API Key 安全隔离
- Next.js API Routes 作为 BFF（Backend for Frontend），处理认证头透传
- 允许前端 Demo 模式独立运行（文件存储替代后端）

**Demo 模式切换：**
```
NEXT_PUBLIC_DEMO_MODE=true
  → API Routes 使用文件存储（.data/*.json）
  → AI 调用直接从 Next.js → DashScope（通过 lib/dashscope.ts）
  → 跳过 Supabase 认证

NEXT_PUBLIC_DEMO_MODE=false（生产）
  → API Routes 代理到 FastAPI
  → FastAPI 负责认证 + 数据库 + AI 调用
```

### 3.2 数据架构

**PostgreSQL 数据模型（UUID 主键）：**

```
┌─────────────┐     ┌──────────────────┐
│ user_profile │     │    contents      │
├─────────────┤     ├──────────────────┤
│ id (UUID PK)│◄────│ user_id (FK)     │
│ email       │     │ id (UUID PK)     │
│ nickname    │     │ title            │
│ avatar_url  │     │ body             │
│ created_at  │     │ tags[]           │
│ updated_at  │     │ track            │
└─────────────┘     │ style            │
                    │ topic            │
                    │ ai_generated     │
                    │ ai_titles[]      │
                    │ ai_cover_suggest │
                    │ cover_canvas_json│
                    │ status           │
                    │ planned_pub_date │
                    │ published_at     │
                    │ created_at       │
                    │ updated_at       │
                    └──────────────────┘

┌──────────────────┐     ┌──────────────────┐
│ research_reports │     │ cover_templates  │
├──────────────────┤     ├──────────────────┤
│ id (UUID PK)     │     │ id (UUID PK)     │
│ user_id          │     │ name             │
│ report_type      │     │ category         │
│ query_input      │     │ canvas_json      │
│ track            │     │ thumbnail_url    │
│ result_data (J)  │     │ created_at       │
│ search_sources(J)│     └──────────────────┘
│ created_at       │
└──────────────────┘
```

**关键设计决策：**
- `result_data` 使用 JSONB — 不同调研类型返回不同结构，JSONB 提供灵活性
- `cover_canvas_json` 使用 JSONB — 存储 Fabric.js Canvas 序列化 JSON
- `tags` 使用 PostgreSQL ARRAY — 支持数组查询和 GIN 索引
- `ai_titles` 使用 ARRAY — 存储多个候选标题

### 3.3 认证架构

```
                    ┌──────────────────────┐
                    │   Supabase Auth      │
                    │   (JWT 签发)          │
                    └──────┬───────────────┘
                           │ JWT
                           ▼
┌─────────────┐     ┌──────────────────────┐
│ 浏览器       │────►│ Next.js Middleware    │
│ (Cookie)    │     │ (Supabase SSR)       │
└─────────────┘     └──────┬───────────────┘
                           │ Authorization: Bearer <jwt>
                           ▼
                    ┌──────────────────────┐
                    │ FastAPI              │
                    │ core/security.py     │
                    │ (JWT 验证)           │
                    └──────────────────────┘
```

- **注册/登录：** Supabase Auth 邮箱密码
- **JWT 传播：** Next.js middleware 注入 Cookie → API Route 读取 → 转发 Header 给 FastAPI
- **FastAPI 验证：** `python-jose` 验证 JWT，提取 `user_id`
- **Demo 模式：** 跳过认证，使用硬编码 demo 用户 ID

### 3.4 AI 调用架构

```
前端 UI (AIWriterPanel)
  ↓ POST { topic, track, style, extra_requirements?, reference? }
Next.js API Route (/app/api/ai/generate/route.ts)
  ↓ [Demo: 直调 DashScope] / [Prod: 代理到 FastAPI]
FastAPI /api/v1/ai/generate
  ↓ ai_service.py
  ↓ prompts/content_generation.py (构建 system + user prompt)
DashScope API
  ↓ qwen-max（内容生成）/ qwen-plus + enable_search（调研）
JSON Response
  ↓ 解析 AI 返回的 JSON
  ↓ { titles: string[], body: string, tags: string[], cover_suggestion: string, slides?: Slide[] }
前端渲染
```

**模型选择策略：**
| 场景 | 模型 | 原因 |
|------|------|------|
| 内容生成（标题+正文+标签） | `qwen-max` | 高质量创作，语言流畅 |
| 标题重新生成 | `qwen-max` | 同上 |
| 正文重新生成 | `qwen-max` | 同上 |
| 热词趋势分析 | `qwen-plus` + 联网搜索 | 需要实时数据，plus 性价比高 |
| 爆款笔记拆解 | `qwen-plus` + 联网搜索 | 同上 |
| 竞品账号分析 | `qwen-plus` + 联网搜索 | 同上 |

**Prompt 管理：** 集中在 `server/app/prompts/` 目录，不内联：
- `content_generation.py` — 内容生成 system/user prompt
- `research_trending.py` — 热词趋势 prompt
- `research_viral.py` — 爆款拆解 prompt
- `research_competitor.py` — 竞品分析 prompt

### 3.5 前端架构决策

**App Router 路由分组：**
```
app/
├── page.tsx                    # 落地页（公开）
├── (auth)/                     # 认证路由分组
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/                # 认证后路由分组
│   ├── layout.tsx              # Sidebar + Header 布局
│   ├── dashboard/page.tsx      # 工作台
│   ├── content/                # 内容管理
│   ├── research/               # 智能调研
│   └── cover/                  # 封面编辑
└── api/                        # BFF 代理层
```

**组件架构原则：**
- `components/ui/` — shadcn/ui 生成的基础组件，**不可修改**
- `components/{domain}/` — 按功能域组织业务组件（ai/, content/, research/, calendar/, cover/）
- `components/layout/` — 布局组件（sidebar, header）
- `hooks/` — 自定义 hooks（use-auth, use-toast）
- `lib/` — 工具库（api, types, constants, utils）

**状态管理：**
- 无全局状态管理库（不用 Redux/Zustand）
- 组件级 `useState` + `useEffect` 管理本地状态
- `sessionStorage` 传递调研→创作的 reference 上下文
- API 数据通过 fetch + 组件 state 管理（未来可升级为 SWR/React Query）

**动态导入策略（SSR 兼容）：**
```typescript
// ECharts — next/dynamic + ssr: false
const ReactECharts = dynamic(() => import('echarts-for-react'), { ssr: false })

// Fabric.js — 运行时 await import
const fabric = await import('fabric')

// Supabase Client — 动态导入
const { createClient } = await import('@/lib/supabase/client')
```

---

## 4. Implementation Patterns & Consistency Rules

### 4.1 命名模式

| 类别 | 模式 | 示例 |
|------|------|------|
| 前端组件文件 | kebab-case | `ai-writer-panel.tsx`, `content-card.tsx` |
| 前端 Hook 文件 | use- 前缀 kebab-case | `use-auth.ts`, `use-toast.ts` |
| 后端 Python 文件 | snake_case | `ai_service.py`, `content_service.py` |
| 数据库表名 | 复数 snake_case | `contents`, `research_reports`, `cover_templates` |
| 数据库列名 | snake_case | `user_id`, `created_at`, `ai_generated` |
| API 端点 | kebab-case | `/api/v1/ai/regenerate-titles` |
| TypeScript 类型 | PascalCase | `Content`, `AIGenerateRequest`, `Track` |
| TypeScript 变量 | camelCase | `contentApi`, `aiService` |
| CSS 变量 | kebab-case | `--primary`, `--chart-1` |
| 环境变量 | UPPER_SNAKE | `DASHSCOPE_API_KEY`, `DATABASE_URL` |

### 4.2 文件结构模式

**前端组件文件结构：**
```typescript
'use client'  // 有 hooks/事件的组件必须声明

import { ... } from '@/components/ui/button'  // @/ 路径别名
import { ... } from '@/lib/types'

interface ComponentProps { ... }

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // hooks
  // handlers
  // render
}
```

**后端服务层文件结构：**
```python
# services/ai_service.py
from app.config import settings
from app.prompts.content_generation import build_prompt

class AIService:
    async def generate_content(self, request: AIGenerateRequest) -> AIGenerateResponse:
        prompt = build_prompt(request)
        response = await call_dashscope(prompt)
        return parse_response(response)
```

**后端路由文件结构：**
```python
# api/v1/endpoints/ai.py
from fastapi import APIRouter, Depends
from app.api.deps import get_current_user, get_db
from app.services.ai_service import AIService

router = APIRouter()

@router.post("/generate")
async def generate(request: AIGenerateRequest, user=Depends(get_current_user)):
    service = AIService()
    return await service.generate_content(request)
```

### 4.3 API 格式模式

**请求/响应格式：**
- 所有 API 使用 JSON
- 后端 API 前缀统一 `/api/v1/`
- UUID 作为资源标识符
- 日期格式 ISO 8601（`2026-02-15T10:30:00Z`）
- 数组字段使用复数名（`tags`, `titles`, `sources`）

**错误响应格式：**
```json
{
  "detail": "内容不存在",
  "status_code": 404
}
```

**分页查询参数：**
```
GET /api/v1/contents?status=draft&track=beauty&search=护肤&page=1&size=20
```

### 4.4 状态管理模式

**内容状态机：**
```
draft ──► ready ──► published
  ▲                    │
  └────────────────────┘ (可回退)
```

- 状态变更通过独立端点 `PUT /contents/{id}/status`
- 前端 `StatusBadge` 组件根据状态显示不同颜色（gray/blue/green）

### 4.5 错误处理模式

**前端：**
```typescript
try {
  const data = await contentApi.create(payload)
  toast({ title: '创建成功' })
} catch (error) {
  toast({ title: '操作失败', description: '请稍后重试', variant: 'destructive' })
}
```

**后端：**
```python
from app.core.exceptions import NotFoundException

async def get_content(id: UUID, db: AsyncSession):
    content = await db.get(Content, id)
    if not content:
        raise NotFoundException("内容不存在")
    return content
```

### 4.6 品牌色系统模式

| 用途 | Tailwind 类 | 说明 |
|------|------------|------|
| 主渐变 CTA | `from-indigo-600 to-violet-600` | 主要行动按钮、Hero、Logo |
| 主实色按钮 | `bg-indigo-600 hover:bg-indigo-700` | 单色按钮 |
| 激活态 | `bg-indigo-50 text-indigo-700` | 侧边栏激活项 |
| 页面背景 | `from-indigo-50/50 via-white to-violet-50/50` | 渐变背景 |
| 阴影 | `shadow-indigo-500/20` | 品牌元素阴影 |
| 图表色 | `#6366f1` | ECharts 主色 |
| **语义红** | `text-red-600` / `bg-red-100` | **仅用于**删除/错误/弱点 |
| 状态绿 | `bg-green-100 text-green-700` | 已发布状态 |
| 状态蓝 | `bg-blue-100 text-blue-700` | 待发布状态 |
| 状态灰 | `bg-gray-100 text-gray-700` | 草稿状态 |

---

## 5. Project Structure & Boundaries

### 5.1 完整目录结构

```
薯量工坊-poc/
├── client/                          # ────── 前端（Next.js 14）──────
│   ├── src/
│   │   ├── app/                     # App Router 路由
│   │   │   ├── layout.tsx           #   根布局（字体、Toaster）
│   │   │   ├── page.tsx             #   落地页
│   │   │   ├── globals.css          #   全局样式 + CSS 变量主题
│   │   │   ├── (auth)/              #   认证路由分组
│   │   │   │   ├── login/page.tsx   #     登录页
│   │   │   │   └── register/page.tsx#     注册页
│   │   │   ├── (dashboard)/         #   Dashboard 路由分组
│   │   │   │   ├── layout.tsx       #     Sidebar + Header 布局
│   │   │   │   ├── dashboard/page.tsx#    工作台首页
│   │   │   │   ├── content/         #     内容管理
│   │   │   │   │   ├── page.tsx     #       内容列表
│   │   │   │   │   ├── new/page.tsx #       AI 创作（新建）
│   │   │   │   │   ├── calendar/page.tsx#   发布日历
│   │   │   │   │   └── [id]/page.tsx#       内容编辑
│   │   │   │   ├── research/        #     智能调研
│   │   │   │   │   ├── page.tsx     #       调研首页
│   │   │   │   │   ├── trending/page.tsx#   热词趋势
│   │   │   │   │   ├── viral/page.tsx#      爆款拆解
│   │   │   │   │   └── competitor/page.tsx# 竞品分析
│   │   │   │   └── cover/           #     封面编辑
│   │   │   │       └── [id]/page.tsx#       Canvas 编辑器
│   │   │   └── api/                 #   Next.js API Routes（BFF）
│   │   │       ├── ai/              #     AI 代理
│   │   │       │   ├── generate/route.ts
│   │   │       │   ├── regenerate-titles/route.ts
│   │   │       │   └── regenerate-body/route.ts
│   │   │       ├── content/         #     内容代理
│   │   │       │   ├── route.ts     #       列表/创建
│   │   │       │   └── [id]/
│   │   │       │       ├── route.ts #       CRUD
│   │   │       │       ├── status/route.ts
│   │   │       │       └── copy-data/route.ts
│   │   │       ├── calendar/route.ts
│   │   │       └── research/        #     调研代理
│   │   │           ├── trending/route.ts
│   │   │           ├── viral/route.ts
│   │   │           ├── competitor/route.ts
│   │   │           └── reports/route.ts
│   │   ├── components/              # React 组件
│   │   │   ├── ui/                  #   shadcn/ui（不可修改）
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── textarea.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── toast.tsx
│   │   │   │   ├── toaster.tsx
│   │   │   │   ├── dropdown-menu.tsx
│   │   │   │   ├── separator.tsx
│   │   │   │   ├── sheet.tsx
│   │   │   │   ├── table.tsx
│   │   │   │   ├── popover.tsx
│   │   │   │   ├── avatar.tsx
│   │   │   │   ├── tooltip.tsx
│   │   │   │   └── calendar.tsx
│   │   │   ├── layout/              #   布局组件
│   │   │   │   ├── sidebar.tsx      #     侧边栏导航
│   │   │   │   └── header.tsx       #     顶栏
│   │   │   ├── content/             #   内容域组件
│   │   │   │   ├── content-card.tsx
│   │   │   │   ├── content-list.tsx
│   │   │   │   ├── content-form.tsx
│   │   │   │   └── status-badge.tsx
│   │   │   ├── ai/                  #   AI 域组件
│   │   │   │   ├── ai-writer-panel.tsx
│   │   │   │   ├── ai-result-display.tsx
│   │   │   │   └── slide-preview.tsx
│   │   │   ├── research/            #   调研域组件
│   │   │   │   ├── trending-chart.tsx
│   │   │   │   ├── viral-note-card.tsx
│   │   │   │   ├── note-analysis-card.tsx
│   │   │   │   └── competitor-card.tsx
│   │   │   ├── calendar/            #   日历域组件
│   │   │   │   └── calendar-view.tsx
│   │   │   ├── cover/               #   封面域组件
│   │   │   │   └── cover-editor.tsx
│   │   │   └── publish/             #   发布域组件
│   │   │       ├── publish-status-toggle.tsx
│   │   │       └── copy-button.tsx
│   │   ├── hooks/                   # 自定义 Hooks
│   │   │   ├── use-auth.ts
│   │   │   └── use-toast.ts
│   │   ├── lib/                     # 工具库
│   │   │   ├── api.ts              #   模块化 API 客户端
│   │   │   ├── types.ts            #   共享类型定义
│   │   │   ├── constants.ts        #   枚举常量
│   │   │   ├── utils.ts            #   工具函数（cn()）
│   │   │   ├── dashscope.ts        #   DashScope 直调（Demo 模式）
│   │   │   ├── store.ts            #   文件存储（Demo 模式）
│   │   │   └── supabase/           #   Supabase 客户端
│   │   │       ├── client.ts
│   │   │       ├── server.ts
│   │   │       └── middleware.ts
│   │   └── middleware.ts            # Next.js 中间件（认证守卫）
│   ├── public/                      # 静态资源
│   ├── .data/                       # 文件存储（Demo 模式，gitignore）
│   │   ├── contents.json
│   │   └── reports.json
│   ├── next.config.mjs
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── server/                          # ────── 后端（FastAPI）──────
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  #   FastAPI 入口（CORS、路由挂载）
│   │   ├── config.py                #   Settings（Pydantic BaseSettings）
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── deps.py              #   依赖注入（认证、DB Session）
│   │   │   └── v1/
│   │   │       ├── __init__.py
│   │   │       ├── router.py        #   总路由（挂载所有端点）
│   │   │       └── endpoints/       #   路由端点
│   │   │           ├── auth.py      #     用户认证
│   │   │           ├── content.py   #     内容 CRUD
│   │   │           ├── ai.py        #     AI 生成
│   │   │           ├── research.py  #     智能调研
│   │   │           ├── calendar.py  #     发布日历
│   │   │           ├── cover.py     #     封面模板
│   │   │           └── publish.py   #     复制文案
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── database.py          #   AsyncSession 配置
│   │   │   ├── security.py          #   JWT 验证
│   │   │   └── exceptions.py        #   自定义异常
│   │   ├── models/                  #   SQLAlchemy ORM 模型
│   │   │   ├── __init__.py
│   │   │   ├── content.py           #     contents 表
│   │   │   ├── user_profile.py      #     user_profiles 表
│   │   │   ├── research_report.py   #     research_reports 表
│   │   │   └── cover_template.py    #     cover_templates 表
│   │   ├── schemas/                 #   Pydantic 请求/响应 Schema
│   │   │   ├── __init__.py
│   │   │   ├── content.py
│   │   │   ├── ai.py
│   │   │   ├── research.py
│   │   │   ├── user.py
│   │   │   └── cover.py
│   │   ├── services/                #   业务逻辑层
│   │   │   ├── __init__.py
│   │   │   ├── ai_service.py        #     DashScope 集成
│   │   │   ├── content_service.py   #     内容 CRUD 逻辑
│   │   │   ├── research_service.py  #     调研业务逻辑
│   │   │   └── calendar_service.py  #     日历查询逻辑
│   │   └── prompts/                 #   AI Prompt 模板
│   │       ├── __init__.py
│   │       ├── content_generation.py#     内容生成 Prompt
│   │       ├── research_trending.py #     热词趋势 Prompt
│   │       ├── research_viral.py    #     爆款拆解 Prompt
│   │       └── research_competitor.py#    竞品分析 Prompt
│   ├── alembic/                     #   数据库迁移
│   │   ├── env.py
│   │   └── versions/
│   ├── alembic.ini
│   ├── Dockerfile
│   ├── railway.toml
│   ├── requirements.txt
│   └── .env.example
│
├── docs/                            # 项目文档
│   └── project-context.md           #   AI Agent 上下文
├── _bmad-output/                    # BMAD 输出
│   └── planning-artifacts/
│       ├── prd.md                   #   产品需求文档
│       └── architecture.md          #   本文件
└── .env.example                     # 环境变量模板
```

### 5.2 架构边界

```
┌─────────────────────────────────────────────────┐
│                  前端边界 (Next.js)               │
│  ┌───────────┐  ┌──────────┐  ┌──────────────┐  │
│  │  Pages    │  │Components│  │ API Routes   │  │
│  │  (路由)   │──│ (UI 渲染) │  │ (BFF 代理)   │  │
│  └───────────┘  └──────────┘  └──────┬───────┘  │
│                                      │ HTTP     │
└──────────────────────────────────────┼──────────┘
                                       │
┌──────────────────────────────────────┼──────────┐
│                  后端边界 (FastAPI)    │          │
│  ┌──────────┐  ┌──────────┐  ┌──────┴───────┐  │
│  │Endpoints │──│ Services │──│  External    │  │
│  │ (路由)   │  │ (业务)   │  │  DashScope   │  │
│  └──────────┘  └────┬─────┘  │  Supabase    │  │
│                     │        └──────────────┘  │
│               ┌─────┴─────┐                     │
│               │  Models   │                     │
│               │(ORM/Schema)│                    │
│               └─────┬─────┘                     │
│                     │ asyncpg                   │
└─────────────────────┼───────────────────────────┘
                      │
              ┌───────┴────────┐
              │  PostgreSQL    │
              │  (数据持久层)   │
              └────────────────┘
```

**边界规则：**
1. **前端 ↔ 后端：** 只通过 HTTP JSON API 通信，前端不直连数据库
2. **路由 ↔ 服务：** 路由只做参数验证和响应格式化，业务逻辑在服务层
3. **服务 ↔ AI：** AI 调用封装在 `ai_service.py`，Prompt 模板在 `prompts/`
4. **服务 ↔ 数据库：** 所有 DB 操作通过 SQLAlchemy AsyncSession
5. **组件 ↔ UI：** shadcn/ui 组件不可修改，业务组件只组合使用

### 5.3 需求到结构的映射

| PRD 功能 | 前端路由 | 前端组件 | API Route | 后端端点 | 后端服务 |
|----------|---------|---------|-----------|---------|---------|
| FR-1 AI 生成 | `/content/new` | `ai-writer-panel`, `ai-result-display` | `/api/ai/*` | `/api/v1/ai/*` | `ai_service` |
| FR-2 内容管理 | `/content`, `/content/[id]` | `content-list`, `content-form`, `content-card` | `/api/content/*` | `/api/v1/contents/*` | `content_service` |
| FR-3 智能调研 | `/research/*` | `trending-chart`, `viral-note-card`, `competitor-card`, `note-analysis-card` | `/api/research/*` | `/api/v1/research/*` | `research_service` |
| FR-4 发布日历 | `/content/calendar` | `calendar-view` | `/api/calendar` | `/api/v1/calendar` | `calendar_service` |
| FR-5 封面编辑 | `/cover/[id]` | `cover-editor` | — | `/api/v1/covers/*` | — |
| FR-6 认证 | `/login`, `/register` | — | — | `/api/v1/auth/*` | Supabase Auth |

---

## 6. Architecture Validation Results

### 6.1 Coherence Validation

| 检查项 | 状态 | 说明 |
|--------|------|------|
| 技术决策互相兼容 | ✅ 通过 | Next.js 14 + FastAPI + PostgreSQL + DashScope 组合已验证 |
| 命名模式一致 | ✅ 通过 | 前端 kebab-case、后端 snake_case、API kebab-case 清晰分离 |
| 目录结构与架构匹配 | ✅ 通过 | 路由→服务→模型层次清晰 |
| Demo/Prod 模式切换 | ✅ 通过 | 通过环境变量切换，代码路径清晰 |
| 品牌色系统一致 | ✅ 通过 | CSS 变量 + Tailwind 类统一为 indigo/violet |

### 6.2 Requirements Coverage

| 需求 | 架构覆盖 | 说明 |
|------|---------|------|
| FR-1 AI 生成 | ✅ 完整 | DashScope 集成 + Prompt 管理 + 多模型策略 |
| FR-2 内容管理 | ✅ 完整 | PostgreSQL CRUD + 状态机 + 搜索 |
| FR-3 智能调研 | ✅ 完整 | 联网搜索 + JSONB 存储 + 可视化 |
| FR-4 发布日历 | ✅ 完整 | 日期查询 + 月历 UI |
| FR-5 封面编辑 | ✅ 完整 | Fabric.js + JSON 序列化 + PNG 导出 |
| FR-6 认证 | ✅ 完整 | Supabase Auth + JWT + Demo 旁路 |
| NFR-1 性能 | ✅ 覆盖 | async 全栈 + SSR + 动态导入 |
| NFR-2 可用性 | ✅ 覆盖 | Railway 健康检查 + 重启策略 |
| NFR-3 安全 | ✅ 覆盖 | JWT + RLS + CORS + 服务端 Key |
| NFR-4 可维护性 | ✅ 覆盖 | TypeScript strict + 服务层分离 + Alembic |
| NFR-5 部署 | ✅ 覆盖 | Docker + Railway + Vercel |

### 6.3 Gap Analysis

| 缺口 | 级别 | 建议 |
|------|------|------|
| 缺少缓存层 | 重要 | 未来可加入 Redis 缓存热门调研结果，降低 DashScope 调用成本 |
| 缺少日志收集 | 重要 | 建议接入结构化日志（structlog）+ 日志服务（Railway 内置） |
| 缺少速率限制 | 重要 | 需在 FastAPI 加入 AI 调用频率限制（防滥用 + 成本控制） |
| 缺少 E2E 测试 | 一般 | 当前无测试框架，建议前端 Vitest、后端 pytest |
| 缺少监控告警 | 一般 | 建议接入 Sentry 或 Railway 内置监控 |
| 缺少 CDN | 锦上添花 | Vercel 自带前端 CDN，后端静态资源未来可加 |

### 6.4 Architecture Readiness Assessment

**总体评估：✅ 实施就绪**

本架构文档覆盖了 PRD 中所有 P0 功能的技术决策和实现模式。现有代码已基本实现架构设计，处于 POC 验证阶段。

**实施建议优先级：**
1. 🔴 **立即** — 补充速率限制（防止 AI API 滥用）
2. 🟡 **近期** — 添加结构化日志和基础监控
3. 🟢 **中期** — 引入测试框架（Vitest + pytest）
4. 🔵 **远期** — Redis 缓存层、多模型切换（降低 DashScope 依赖）

---

## 7. Implementation Handoff

### AI Agent 实施指南

在实现任何功能前，必须遵循以下规则：

1. **阅读 `docs/project-context.md`** — 包含 42 条关键规则
2. **不要修改 `components/ui/`** — shadcn/ui 生成文件
3. **不要在 Server Component 中使用 hooks** — 必须标记 `'use client'`
4. **不要在前端直连 DashScope** — 走 API Route 代理
5. **不要硬编码 AI 模型名称** — 使用 `config.py` 配置
6. **UUID 主键** — 所有数据库新表使用 UUID
7. **中文 UI** — 全部界面文案使用简体中文
8. **紫蓝品牌色** — 红色仅用于语义色（删除/错误）

---

**Architecture Status: Complete**
**Next Steps:** `/bmad-bmm-create-epics-and-stories` → `/bmad-bmm-dev-story`
