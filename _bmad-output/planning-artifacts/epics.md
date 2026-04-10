---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/architecture.md'
  - 'docs/project-context.md'
workflowType: 'epics-and-stories'
project_name: '薯量工坊-poc'
user_name: 'caiyiwen'
date: '2026-02-15'
status: 'complete'
---

# 薯量工坊（Wootile Redbook）— Epic Breakdown

## Overview

薯量工坊是一个 AI 驱动的小红书内容创作 SaaS 工作台。本文档将 PRD 中的功能需求和架构决策拆解为可实施的 Epic 和 Story，每个 Story 可由单个开发 Agent 独立完成。

**技术栈：** Next.js 14 (App Router) + FastAPI + PostgreSQL + DashScope AI
**当前阶段：** POC / Beta（Demo 模式 + 生产模式双轨）

---

## Requirements Inventory

### Functional Requirements

| ID | 需求 | 优先级 |
|----|------|--------|
| FR-1.1 | 用户输入主题+赛道+风格，点击生成 | P0 |
| FR-1.2 | AI 返回 3 个候选标题，用户可选择 | P0 |
| FR-1.3 | AI 生成完整正文（含 emoji、段落、互动引导） | P0 |
| FR-1.4 | AI 推荐 5-8 个相关标签 | P0 |
| FR-1.5 | AI 给出封面建议文字描述 | P0 |
| FR-1.6 | 支持「换一批」重新生成标题 | P0 |
| FR-1.7 | 支持「重新生成」重新生成正文 | P0 |
| FR-1.8 | 支持额外要求输入（可选） | P0 |
| FR-1.9 | 支持 reference 参考上下文（调研同款） | P0 |
| FR-1.10 | AI 图文 Slides 生成 | P1 |
| FR-2.1 | 内容列表（分页、搜索、按状态/赛道筛选） | P0 |
| FR-2.2 | 内容详情编辑（标题、正文、标签等） | P0 |
| FR-2.3 | 内容状态管理（draft → ready → published） | P0 |
| FR-2.4 | 一键复制格式化文案 | P0 |
| FR-2.5 | 删除内容（确认弹窗） | P0 |
| FR-2.6 | 内容卡片展示 | P0 |
| FR-3.1 | 热词趋势分析 | P0 |
| FR-3.2 | 爆款笔记拆解 | P0 |
| FR-3.3 | 竞品账号分析 | P0 |
| FR-3.4 | 笔记诊断（四维评分） | P0 |
| FR-3.5 | 「生成同款」调研→创作闭环 | P0 |
| FR-4.1 | 月历视图显示计划发布和已发布内容 | P0 |
| FR-4.2 | 日期格子内显示内容标题和状态 | P0 |
| FR-4.3 | 今日高亮 | P0 |
| FR-4.4 | 待发布排期面板 | P0 |
| FR-4.5 | 已发布记录面板 | P0 |
| FR-5.1 | Canvas 画布编辑（3:4 比例） | P0 |
| FR-5.2 | 添加/编辑文字 | P0 |
| FR-5.3 | 背景颜色设置 | P0 |
| FR-5.4 | 导出 PNG（2x 分辨率） | P0 |
| FR-5.5 | Canvas JSON 保存/恢复 | P0 |
| FR-6.1 | 邮箱密码注册 | P0 |
| FR-6.2 | 邮箱密码登录 | P0 |
| FR-6.3 | Demo 模式 | P0 |
| FR-6.4 | 退出登录 | P0 |

### Non-Functional Requirements

| ID | 需求 | 目标值 |
|----|------|--------|
| NFR-1.1 | 页面 LCP | < 2s |
| NFR-1.2 | AI 生成响应 P95 | < 15s |
| NFR-1.3 | 内容列表加载 | < 500ms |
| NFR-1.4 | Canvas 初始化 | < 1s |
| NFR-2.1 | 系统可用性 | ≥ 99.5% |
| NFR-2.2 | AI API 降级 | 超时重试+提示 |
| NFR-3.1 | API Key 保护 | 服务端隔离 |
| NFR-3.2 | 认证令牌 | Supabase JWT |
| NFR-3.3 | 数据隔离 | RLS 行级安全 |
| NFR-3.4 | XSS 防护 | React 转义 + CSP |
| NFR-3.5 | CORS | 白名单限制 |
| NFR-4.1 | TypeScript strict | 全项目开启 |
| NFR-5.1 | 容器化 | Docker |
| NFR-5.2 | CI/CD | Railway 自动部署 |

### Additional Requirements (from Architecture)

- AR-1: 前后端分离 + Next.js API Route 代理层架构
- AR-2: Demo 模式文件存储 ↔ 生产模式 FastAPI + PostgreSQL 双轨切换
- AR-3: DashScope AI 调用封装（qwen-max 生成、qwen-plus 调研）
- AR-4: Prompt 模板集中管理（`server/app/prompts/`）
- AR-5: 品牌色系统（紫蓝渐变 indigo/violet）
- AR-6: shadcn/ui 组件系统（不可修改）
- AR-7: ECharts / Fabric.js 动态导入（SSR 兼容）
- AR-8: Supabase Auth + JWT 认证链路
- AR-9: UUID 主键 + Alembic 迁移

---

### FR Coverage Map

| FR | Epic | Stories |
|----|------|---------|
| FR-6.1, FR-6.2, FR-6.3, FR-6.4 | Epic 1 | 1.1, 1.2, 1.3 |
| FR-2.1, FR-2.2, FR-2.3, FR-2.5, FR-2.6 | Epic 2 | 2.1, 2.2, 2.3, 2.4 |
| FR-1.1, FR-1.2, FR-1.3, FR-1.4, FR-1.5, FR-1.8 | Epic 3 | 3.1, 3.2, 3.3 |
| FR-1.6, FR-1.7, FR-1.9, FR-2.4 | Epic 4 | 4.1, 4.2, 4.3 |
| FR-3.1, FR-3.2, FR-3.3, FR-3.4, FR-3.5 | Epic 5 | 5.1, 5.2, 5.3, 5.4 |
| FR-4.1, FR-4.2, FR-4.3, FR-4.4, FR-4.5 | Epic 6 | 6.1, 6.2 |
| FR-5.1, FR-5.2, FR-5.3, FR-5.4, FR-5.5 | Epic 7 | 7.1, 7.2 |
| FR-1.10 | Epic 8 | 8.1 |
| NFR-1~5, AR-1~9 | Epic 1 (基础) | 1.1 |

---

## Epic List

| Epic | 标题 | 用户价值 | Stories |
|------|------|---------|---------|
| **Epic 1** | 项目基础 & 认证系统 | 用户可以注册/登录并进入工作台，或以 Demo 模式体验 | 3 |
| **Epic 2** | 内容管理 CRUD | 用户可以创建、浏览、编辑、删除和管理笔记内容 | 4 |
| **Epic 3** | AI 内容生成（核心） | 用户输入主题，AI 分钟级产出标题、正文、标签和封面建议 | 3 |
| **Epic 4** | AI 增强 & 一键复制 | 用户可以重新生成标题/正文、使用调研参考、一键复制文案 | 3 |
| **Epic 5** | 智能调研 | 用户可以分析热词趋势、拆解爆款笔记、分析竞品、诊断笔记 | 4 |
| **Epic 6** | 发布日历 | 用户可以在月历视图中查看和管理发布排期 | 2 |
| **Epic 7** | 封面编辑器 | 用户可以在 Canvas 编辑器中设计和导出笔记封面 | 2 |
| **Epic 8** | AI 图文 Slides（P1） | 用户可以生成和预览图文卡片 Slides | 1 |

---

## Epic 1: 项目基础 & 认证系统

**目标：** 搭建项目骨架，实现认证系统和 Dashboard 布局，让用户可以注册/登录/Demo 体验，进入工作台主页。

**覆盖需求：** FR-6.1, FR-6.2, FR-6.3, FR-6.4, AR-1, AR-2, AR-5, AR-6, AR-8, AR-9, NFR-3.1~3.5, NFR-4.1, NFR-5.1~5.2

---

### Story 1.1: 项目初始化 & 布局框架

As a 开发者,
I want 完成项目初始化和 Dashboard 布局框架,
So that 后续所有功能有统一的基础架构和视觉基础。

**Acceptance Criteria:**

**Given** 项目已从 Next.js 14 (App Router) 模板创建
**When** 开发者完成初始化配置
**Then** 以下基础设施就位：
- Next.js 14 App Router + TypeScript strict 模式配置完成
- Tailwind CSS + shadcn/ui (new-york style) 安装配置
- `globals.css` 中 HSL CSS 变量主题（紫蓝 indigo/violet 品牌色）
- `app/layout.tsx` 根布局（字体、Toaster 提供者）
- `app/(dashboard)/layout.tsx` Dashboard 布局（Sidebar + Header）
- `components/layout/sidebar.tsx` 侧边栏导航（Logo、导航项、用户区域）
- `components/layout/header.tsx` 顶栏
- `app/page.tsx` 落地页（紫蓝渐变背景、CTA 按钮）
- `lib/utils.ts` 工具函数（`cn()` 类名合并）
- `lib/types.ts` 类型定义文件（Track, Style, ContentStatus 等）
- `lib/constants.ts` 常量定义（赛道、风格、状态配置）
- `@/` 路径别名配置
- ESLint 配置（next/core-web-vitals + next/typescript）

**And** FastAPI 后端基础就位：
- `server/app/main.py` FastAPI 入口 + CORS 中间件
- `server/app/config.py` Pydantic Settings 配置
- `server/app/core/database.py` AsyncSession 配置
- `server/app/core/exceptions.py` 自定义异常
- `server/app/api/v1/router.py` 总路由
- `Dockerfile` (python:3.11-slim) + `railway.toml`
- `requirements.txt` 完整依赖
- `/health` 健康检查端点

**And** 数据库基础就位：
- PostgreSQL + Alembic 迁移配置
- `user_profiles` 表（UUID PK, email, nickname, avatar_url, timestamps）

---

### Story 1.2: Supabase 认证（注册/登录/退出）

As a 内容创作者,
I want 用邮箱密码注册和登录薯量工坊,
So that 我的内容数据安全保存在我的私人账户中。

**Acceptance Criteria:**

**Given** 用户访问薯量工坊
**When** 用户点击「注册」
**Then** 显示注册页面 `app/(auth)/register/page.tsx`：
- 邮箱、密码输入框
- 注册按钮（indigo-600）
- 调用 Supabase Auth `signUp`
- 注册成功后跳转到 Dashboard
- 已有账号链接跳转到登录页

**Given** 用户已注册
**When** 用户在登录页输入邮箱密码
**Then** 通过 `app/(auth)/login/page.tsx`：
- 调用 Supabase Auth `signInWithPassword`
- 登录成功后跳转到 Dashboard
- 登录失败显示错误 toast

**Given** 用户已登录
**When** 用户点击侧边栏「退出登录」
**Then** 调用 Supabase Auth `signOut`，跳转到登录页

**And** 认证中间件 `middleware.ts`：
- 未登录用户访问 `(dashboard)` 路由重定向到 `/login`
- 已登录用户访问 `(auth)` 路由重定向到 `/dashboard`
- Supabase SSR cookie 处理
- JWT 自动刷新

**And** 后端 JWT 验证：
- `server/app/core/security.py` 验证 Supabase JWT
- `server/app/api/deps.py` 提供 `get_current_user` 依赖

---

### Story 1.3: Demo 模式

As a 潜在用户,
I want 无需注册就能体验薯量工坊的所有功能,
So that 我可以在决定注册前了解产品价值。

**Acceptance Criteria:**

**Given** 环境变量 `NEXT_PUBLIC_DEMO_MODE=true`
**When** 用户访问登录页
**Then** 显示「体验 Demo」按钮（indigo/violet 渐变）

**Given** 用户点击「体验 Demo」
**When** 系统处理 Demo 登录
**Then**:
- 跳过 Supabase 认证
- 使用硬编码 Demo 用户信息
- 进入 Dashboard，所有功能可用

**And** Demo 模式下 API 路由行为：
- `lib/store.ts` 文件存储（`.data/contents.json`, `.data/reports.json`）
- API Routes 直接调用 DashScope（通过 `lib/dashscope.ts`），不经过 FastAPI
- 预置种子数据供体验

**And** Supabase 客户端动态导入：
- `const { createClient } = await import('@/lib/supabase/client')` — 不在顶层导入

---

## Epic 2: 内容管理 CRUD

**目标：** 用户可以创建、浏览、搜索、编辑、管理和删除笔记内容，支持状态流转。

**覆盖需求：** FR-2.1, FR-2.2, FR-2.3, FR-2.5, FR-2.6

---

### Story 2.1: 内容数据模型 & API

As a 开发者,
I want 完成内容数据模型和 CRUD API,
So that 前端可以对内容进行增删改查操作。

**Acceptance Criteria:**

**Given** 数据库已配置
**When** 运行 Alembic 迁移
**Then** `contents` 表创建成功：
- `id` UUID PK
- `user_id` UUID FK (index)
- `title` VARCHAR(100) NOT NULL
- `body` TEXT
- `tags` TEXT[]
- `track` VARCHAR(50) NOT NULL
- `style` VARCHAR(50)
- `topic` VARCHAR(200)
- `ai_generated` BOOLEAN DEFAULT false
- `ai_titles` TEXT[]
- `ai_cover_suggestion` TEXT
- `cover_image_url` TEXT
- `cover_template_id` VARCHAR(50)
- `cover_canvas_json` JSONB
- `status` VARCHAR(20) DEFAULT 'draft'
- `planned_publish_date` DATE
- `published_at` TIMESTAMPTZ
- `created_at` / `updated_at` TIMESTAMPTZ

**And** FastAPI 端点：
- `GET /api/v1/contents` — 列表（分页 page/size、搜索 search、筛选 status/track）
- `POST /api/v1/contents` — 创建
- `GET /api/v1/contents/{id}` — 获取详情
- `PUT /api/v1/contents/{id}` — 更新
- `DELETE /api/v1/contents/{id}` — 删除
- `PUT /api/v1/contents/{id}/status` — 状态变更

**And** 服务层 `content_service.py` 封装业务逻辑
**And** Pydantic Schema 请求/响应验证

**And** Next.js API Routes 代理层：
- `/api/content/route.ts` — GET (列表) / POST (创建)
- `/api/content/[id]/route.ts` — GET / PUT / DELETE
- `/api/content/[id]/status/route.ts` — PUT

---

### Story 2.2: 内容列表页面

As a 内容创作者,
I want 在列表页浏览所有笔记并快速搜索筛选,
So that 我能高效管理大量内容。

**Acceptance Criteria:**

**Given** 用户进入「内容管理」页面 `/content`
**When** 页面加载
**Then** 显示内容列表：
- `components/content/content-list.tsx` 列表容器
- `components/content/content-card.tsx` 内容卡片（标题、正文预览、标签 Badge、状态 Badge、AI 标记、更新时间）
- `components/content/status-badge.tsx` 状态指示器（draft=灰、ready=蓝、published=绿）
- 「新建内容」按钮（indigo-600）跳转到 `/content/new`

**Given** 列表已加载
**When** 用户使用搜索和筛选
**Then**:
- 搜索框按标题关键词搜索
- 状态下拉筛选（全部/草稿/待发布/已发布）
- 赛道下拉筛选（全部/5 个赛道）
- 筛选结果实时更新

**Given** 列表中有内容卡片
**When** 用户点击卡片标题
**Then** 跳转到内容编辑页 `/content/[id]`

**And** 标题悬停色 `hover:text-indigo-600`
**And** 空状态显示友好提示和新建按钮

---

### Story 2.3: 内容编辑页面

As a 内容创作者,
I want 编辑笔记的所有字段并管理状态,
So that 我能精细打磨每篇内容。

**Acceptance Criteria:**

**Given** 用户进入内容编辑页 `/content/[id]`
**When** 页面加载
**Then** `components/content/content-form.tsx` 表单显示：
- 标题输入框（当前值）
- 正文 Textarea（当前值）
- 标签编辑（当前标签列表）
- 赛道选择器（Select 组件）
- 风格选择器（Select 组件）
- 发布日期选择器（日历 Popover）
- 保存按钮（indigo-600）

**Given** 用户修改字段并点击保存
**When** API 调用成功
**Then** 显示成功 toast，数据更新

**Given** 用户点击删除按钮
**When** 确认弹窗（Dialog）中点击确认
**Then** 内容删除，跳转回列表页
**And** 删除按钮为红色（语义色，非品牌色）

---

### Story 2.4: 内容状态管理

As a 内容创作者,
I want 通过状态标记管理内容的发布流程,
So that 我能区分草稿、待发布和已发布内容。

**Acceptance Criteria:**

**Given** 内容当前状态为 `draft`
**When** 用户在编辑页或列表中更改状态
**Then** 可切换到 `ready`（待发布）

**Given** 内容状态为 `ready`
**When** 用户切换状态
**Then** 可切换到 `published`（已发布），自动记录 `published_at`

**Given** 内容状态为 `published`
**When** 用户切换状态
**Then** 可回退到 `draft`

**And** 状态颜色系统：
- draft → `bg-gray-100 text-gray-700` 标签显示「草稿」
- ready → `bg-blue-100 text-blue-700` 标签显示「待发布」
- published → `bg-green-100 text-green-700` 标签显示「已发布」

---

## Epic 3: AI 内容生成（核心）

**目标：** 用户输入主题、赛道、风格，AI 分钟级产出 3 个候选标题、完整正文、标签和封面建议。

**覆盖需求：** FR-1.1, FR-1.2, FR-1.3, FR-1.4, FR-1.5, FR-1.8, AR-3, AR-4

---

### Story 3.1: AI 生成后端（DashScope 集成）

As a 开发者,
I want 完成 DashScope AI 内容生成的后端集成,
So that 前端可以调用 API 获得 AI 生成的内容。

**Acceptance Criteria:**

**Given** DashScope API Key 已配置
**When** 后端收到生成请求
**Then** `services/ai_service.py` 处理流程：
- 从 `config.py` 读取模型名称（`DASHSCOPE_GENERATION_MODEL = qwen-max`）
- 调用 `prompts/content_generation.py` 构建 system prompt 和 user prompt
- Prompt 包含赛道描述、风格描述、topic、extra_requirements（可选）
- 调用 DashScope API
- 解析 AI 返回的 JSON，提取 titles(3个)、body、tags(5-8个)、cover_suggestion

**And** FastAPI 端点 `POST /api/v1/ai/generate`：
- 请求体：`{ topic, track, style, extra_requirements?, reference? }`
- 响应体：`{ titles: string[], body: string, tags: string[], cover_suggestion: string }`
- 认证保护（`Depends(get_current_user)`）

**And** Prompt 模板 `prompts/content_generation.py`：
- System prompt 定义 AI 角色（小红书内容创作专家）
- 包含各赛道/风格的文案指导
- 要求输出 JSON 格式
- 不硬编码模型名

**And** Pydantic Schema `schemas/ai.py`：
- `AIGenerateRequest` / `AIGenerateResponse`

---

### Story 3.2: AI 创作页面 UI

As a 内容创作者,
I want 在创作页面输入主题和偏好，一键生成内容,
So that 我能快速获得高质量的笔记初稿。

**Acceptance Criteria:**

**Given** 用户进入 AI 创作页面 `/content/new`
**When** 页面加载
**Then** 显示 `components/ai/ai-writer-panel.tsx`：
- 主题输入框（必填，≤200 字）
- 赛道选择器（5 个选项 + emoji）
- 风格选择器（4 个选项 + 描述）
- 额外要求输入框（可选 Textarea）
- 「AI 生成」按钮（indigo-to-violet 渐变）

**Given** 用户填写主题+赛道+风格并点击生成
**When** AI 正在处理
**Then**:
- 按钮显示加载状态（Spinner）
- 禁用重复点击
- 超时（>15s）提示用户"AI 正在努力思考中"

**Given** AI 返回结果
**When** 数据解析成功
**Then** 显示 `components/ai/ai-result-display.tsx`（见 Story 3.3）

**And** Next.js API Route `/api/ai/generate/route.ts` 代理到 FastAPI

---

### Story 3.3: AI 结果展示 & 内容保存

As a 内容创作者,
I want 查看 AI 生成的标题、正文、标签，选择后保存为笔记,
So that 我能快速确认并开始编辑。

**Acceptance Criteria:**

**Given** AI 返回了生成结果
**When** 结果展示
**Then** `components/ai/ai-result-display.tsx` 显示：
- 3 个候选标题卡片，可点击选择
- 选中标题高亮（`border-indigo-500 bg-indigo-50 text-indigo-700` + 勾选图标 `text-indigo-500`）
- 正文预览区域
- 标签列表（Badge 展示）
- 封面建议文字
- 「确认使用」按钮（`bg-indigo-600 hover:bg-indigo-700`）

**Given** 用户选择一个标题并点击确认
**When** 保存操作执行
**Then**:
- 创建新 Content 记录（`ai_generated: true`）
- 保存选中标题为 `title`，所有候选存入 `ai_titles`
- 保存 body、tags、cover_suggestion
- 状态设为 `draft`
- 跳转到内容编辑页 `/content/[id]`
- 成功 toast 提示

---

## Epic 4: AI 增强 & 一键复制

**目标：** 用户可以重新生成标题/正文、使用调研参考上下文，以及一键复制格式化文案到剪贴板。

**覆盖需求：** FR-1.6, FR-1.7, FR-1.9, FR-2.4

---

### Story 4.1: 标题重新生成

As a 内容创作者,
I want 对不满意的标题点击「换一批」获得新标题,
So that 我有更多选择直到找到满意的标题。

**Acceptance Criteria:**

**Given** AI 已生成初始标题
**When** 用户点击「换一批」按钮
**Then**:
- 调用 `POST /api/ai/regenerate-titles`
- 请求体包含原始 topic、track、style
- AI 返回 3 个新标题
- UI 刷新标题卡片

**And** 后端 `POST /api/v1/ai/regenerate-titles`：
- Prompt 指示生成与上次不同的标题风格
- 服务层复用 `ai_service.py`

**And** Next.js API Route `/api/ai/regenerate-titles/route.ts` 代理

---

### Story 4.2: 正文重新生成 & 调研参考上下文

As a 内容创作者,
I want 重新生成正文，并能将调研结果作为参考上下文注入生成,
So that AI 能基于数据洞察产出更有针对性的内容。

**Acceptance Criteria:**

**Given** AI 已生成初始正文
**When** 用户点击「重新生成正文」
**Then**:
- 调用 `POST /api/ai/regenerate-body`
- 传入当前选中 title、track、style
- AI 返回新正文

**Given** 用户从调研页面点击「生成同款」
**When** 跳转到 AI 创作页面
**Then**:
- 调研洞察通过 `sessionStorage` 传递为 `reference` 参数
- AI 创作面板显示"参考上下文"指示
- `reference` 作为 prompt 上下文注入 AI 生成

**And** 后端 `POST /api/v1/ai/regenerate-body`：
- Prompt 使用 `prompts/content_generation.py` 的 body-only 模式
- 可选 `reference` 参数丰富上下文

---

### Story 4.3: 一键复制格式化文案

As a 内容创作者,
I want 一键复制格式化好的文案（标题+正文+标签）到剪贴板,
So that 我能直接粘贴到小红书 APP 发布。

**Acceptance Criteria:**

**Given** 内容已保存（有标题、正文、标签）
**When** 用户点击「复制文案」按钮
**Then**:
- `components/publish/copy-button.tsx` 触发
- 调用 `GET /api/content/[id]/copy-data` 获取格式化文案
- 格式：`标题\n\n正文\n\n#标签1 #标签2 #标签3`
- 使用 Clipboard API 复制到剪贴板
- 成功 toast 提示"已复制到剪贴板"

**And** 后端 `GET /api/v1/contents/{id}/copy-data`：
- 返回格式化文案字符串
- 标签格式为 `#标签名`，空格分隔

---

## Epic 5: 智能调研

**目标：** 用户可以通过 AI 联网搜索分析热词趋势、拆解爆款笔记、分析竞品账号、诊断笔记质量，并将洞察注入创作。

**覆盖需求：** FR-3.1, FR-3.2, FR-3.3, FR-3.4, FR-3.5

---

### Story 5.1: 调研后端（DashScope 联网搜索）

As a 开发者,
I want 完成调研模块的后端 AI 集成,
So that 前端可以获取实时的市场调研数据。

**Acceptance Criteria:**

**Given** DashScope API Key 已配置
**When** 调研 API 被调用
**Then** `services/research_service.py` 处理流程：
- 使用 `DASHSCOPE_RESEARCH_MODEL = qwen-plus` + `enable_search=True`（联网搜索）
- 热词趋势：`prompts/research_trending.py` → 返回热度评分、趋势方向、关联话题、内容建议
- 爆款拆解：`prompts/research_viral.py` → 返回标题套路、内容结构、封面特征、复制建议
- 竞品分析：`prompts/research_competitor.py` → 返回定位、风格、优势、发布规律、标题技巧

**And** FastAPI 端点：
- `POST /api/v1/research/trending` — 热词趋势
- `POST /api/v1/research/viral` — 爆款拆解
- `POST /api/v1/research/competitor` — 竞品分析
- `GET /api/v1/research/reports` — 调研报告列表

**And** 数据模型 `research_reports` 表：
- `id` UUID PK, `user_id`, `report_type` (trending/competitor/viral), `query_input`, `track`, `result_data` JSONB, `search_sources` JSONB, `created_at`

**And** Pydantic Schema `schemas/research.py`

---

### Story 5.2: 热词趋势分析页面

As a 内容创作者,
I want 搜索关键词查看小红书热度趋势和内容建议,
So that 我能找到热门话题来创作。

**Acceptance Criteria:**

**Given** 用户进入热词趋势页面 `/research/trending`
**When** 用户输入关键词并搜索
**Then**:
- 调用 `POST /api/research/trending`
- Loading 状态展示

**Given** 调研结果返回
**When** 数据渲染
**Then** `components/research/trending-chart.tsx` 显示：
- ECharts 图表（动态导入 `next/dynamic` + `ssr: false`）
- 图表主色 `#6366f1`（indigo-500）
- 热度评分列表
- 趋势方向指示（上升/下降/稳定）
- 关联话题标签
- 编号圆圈 `bg-indigo-100 text-indigo-600`
- 「生成同款」按钮（indigo-to-violet 渐变）→ 跳转 AI 创作 + sessionStorage 传参

---

### Story 5.3: 爆款笔记拆解 & 笔记诊断

As a 内容创作者,
I want 分析爆款笔记的成功要素和诊断自己笔记的质量,
So that 我能学习方法论并改进内容。

**Acceptance Criteria:**

**Given** 用户进入爆款拆解页面 `/research/viral`
**When** 用户输入笔记关键词/链接并搜索
**Then** `components/research/viral-note-card.tsx` 显示：
- 爆款笔记分析结果
- 标题套路拆解
- 内容结构分析
- 封面特征
- 「生成同款」按钮（indigo-to-violet 渐变）

**And** 笔记诊断 `components/research/note-analysis-card.tsx`：
- 四维评分（标题/内容/标签/结构）
- 分数显示 `text-indigo-600`
- 改进建议列表
- 编号圆圈 `bg-indigo-100 text-indigo-600`
- 「生成同款」按钮

---

### Story 5.4: 竞品账号分析

As a 内容创作者,
I want 分析竞品账号的运营策略,
So that 我能借鉴成功经验优化自己的内容方向。

**Acceptance Criteria:**

**Given** 用户进入竞品分析页面 `/research/competitor`
**When** 用户输入竞品账号名称并搜索
**Then** `components/research/competitor-card.tsx` 显示：
- 账号定位分析
- 内容风格特征
- 优势领域
- 发布规律（频次、时间分布）
- 标题技巧总结
- 数据高亮 `text-indigo-600`
- 编号圆圈 `bg-indigo-100 text-indigo-600`
- 「生成同款」按钮

**And** 调研首页 `/research` 作为入口，展示三种调研类型的卡片导航

---

## Epic 6: 发布日历

**目标：** 用户可以在月历视图中查看所有计划发布和已发布的内容，管理发布排期。

**覆盖需求：** FR-4.1, FR-4.2, FR-4.3, FR-4.4, FR-4.5

---

### Story 6.1: 日历后端 & API

As a 开发者,
I want 完成日历查询 API,
So that 前端日历可以按月获取内容排期数据。

**Acceptance Criteria:**

**Given** 用户请求某月日历数据
**When** 调用 `GET /api/v1/calendar?year=2026&month=2`
**Then** `services/calendar_service.py` 返回：
- 该月所有 `planned_publish_date` 或 `published_at` 在该月范围内的内容
- 每条记录包含 id、title、status、planned_publish_date、published_at

**And** Next.js API Route `/api/calendar/route.ts` 代理

---

### Story 6.2: 日历视图页面

As a 内容创作者,
I want 在月历中直观查看每日的内容排期和发布状态,
So that 我能合理安排发布节奏。

**Acceptance Criteria:**

**Given** 用户进入发布日历页面 `/content/calendar`
**When** 页面加载
**Then** `components/calendar/calendar-view.tsx` 显示：
- 月历网格（7 列 x 5-6 行）
- 月份切换（上一月/下一月）
- 日期格子内显示内容标题和状态 Badge
- 今日高亮：`ring-indigo-500 bg-indigo-50/30`
- 今日圆点：`bg-indigo-600`

**And** 侧面板显示：
- 待发布排期列表（status = ready，按日期排序）
- 已发布记录列表（status = published，按日期排序）

**And** 点击日期格子中的内容标题可跳转到编辑页

---

## Epic 7: 封面编辑器

**目标：** 用户可以使用 Canvas 编辑器设计笔记封面，支持文字编辑、背景色设置和 PNG 导出。

**覆盖需求：** FR-5.1, FR-5.2, FR-5.3, FR-5.4, FR-5.5

---

### Story 7.1: Canvas 编辑器核心

As a 内容创作者,
I want 在 Canvas 编辑器中添加文字和设置背景色来设计封面,
So that 我能快速制作简洁有效的笔记封面。

**Acceptance Criteria:**

**Given** 用户进入封面编辑页 `/cover/[id]`
**When** 页面加载
**Then** `components/cover/cover-editor.tsx` 初始化：
- Fabric.js **动态导入**：`const fabric = await import('fabric')`（不顶层导入）
- Canvas 画布 3:4 比例（375x500px）
- 默认背景色 `#6366f1`（indigo-500）
- 工具栏：添加文字、字号调整、颜色选择、背景色选择

**Given** 用户添加文字
**When** 在 Canvas 上编辑
**Then**:
- 文字对象可拖拽、缩放、旋转
- 支持修改字号和颜色
- 实时预览

**Given** 内容已关联 cover_canvas_json
**When** 打开编辑器
**Then** 从 JSONB 恢复 Canvas 状态

---

### Story 7.2: 封面导出 & 保存

As a 内容创作者,
I want 将设计好的封面导出为 PNG 并保存编辑状态,
So that 我能下载封面图片并随时继续编辑。

**Acceptance Criteria:**

**Given** 用户完成封面设计
**When** 点击「导出 PNG」按钮（`bg-indigo-600 hover:bg-indigo-700`）
**Then**:
- Canvas 导出为 2x 分辨率 PNG（750x1000px）
- 触发浏览器下载

**Given** 用户编辑了 Canvas
**When** 点击保存或自动保存
**Then**:
- `canvas.toJSON()` 序列化为 JSON
- 保存到 Content 记录的 `cover_canvas_json` 字段
- 成功 toast

---

## Epic 8: AI 图文 Slides（P1）

**目标：** 用户可以在 AI 生成内容时同时获得图文卡片 Slides，并预览效果。

**覆盖需求：** FR-1.10

---

### Story 8.1: Slides 生成 & 预览

As a 内容创作者,
I want AI 在生成正文时同时产出图文卡片 Slides,
So that 我能快速制作小红书图文笔记。

**Acceptance Criteria:**

**Given** AI 内容生成请求
**When** AI 返回结果
**Then** 响应中包含 `slides` 字段：
- Slide 类型：`cover`（封面）、`content`（内容页）、`ending`（结尾页）
- 每个 Slide 包含 `heading`、`subheading?`、`bullets?`

**Given** Slides 数据存在
**When** AI 结果展示
**Then** `components/ai/slide-preview.tsx` 显示：
- Slides 轮播预览
- 每页展示 heading + subheading + bullets
- 卡片式布局（3:4 比例预览）

**And** Prompt 更新：`content_generation.py` 增加 slides 输出要求
**And** TypeScript 类型已定义：`Slide { type, heading, subheading?, bullets? }`

---

## Validation Summary

### FR Coverage Validation

| FR | 覆盖 Story | 状态 |
|----|-----------|------|
| FR-1.1 | 3.2 | ✅ |
| FR-1.2 | 3.3 | ✅ |
| FR-1.3 | 3.1, 3.3 | ✅ |
| FR-1.4 | 3.1, 3.3 | ✅ |
| FR-1.5 | 3.1, 3.3 | ✅ |
| FR-1.6 | 4.1 | ✅ |
| FR-1.7 | 4.2 | ✅ |
| FR-1.8 | 3.2 | ✅ |
| FR-1.9 | 4.2 | ✅ |
| FR-1.10 | 8.1 | ✅ |
| FR-2.1 | 2.2 | ✅ |
| FR-2.2 | 2.3 | ✅ |
| FR-2.3 | 2.4 | ✅ |
| FR-2.4 | 4.3 | ✅ |
| FR-2.5 | 2.3 | ✅ |
| FR-2.6 | 2.2 | ✅ |
| FR-3.1 | 5.2 | ✅ |
| FR-3.2 | 5.3 | ✅ |
| FR-3.3 | 5.4 | ✅ |
| FR-3.4 | 5.3 | ✅ |
| FR-3.5 | 5.2, 5.3, 5.4 | ✅ |
| FR-4.1 | 6.2 | ✅ |
| FR-4.2 | 6.2 | ✅ |
| FR-4.3 | 6.2 | ✅ |
| FR-4.4 | 6.2 | ✅ |
| FR-4.5 | 6.2 | ✅ |
| FR-5.1 | 7.1 | ✅ |
| FR-5.2 | 7.1 | ✅ |
| FR-5.3 | 7.1 | ✅ |
| FR-5.4 | 7.2 | ✅ |
| FR-5.5 | 7.2 | ✅ |
| FR-6.1 | 1.2 | ✅ |
| FR-6.2 | 1.2 | ✅ |
| FR-6.3 | 1.3 | ✅ |
| FR-6.4 | 1.2 | ✅ |

**覆盖率：34/34 = 100%**

### Story Quality Validation

- ✅ 每个 Story 可由单个开发 Agent 独立完成
- ✅ 所有 Story 有明确的 Acceptance Criteria（Given/When/Then）
- ✅ Story 内无前向依赖（不依赖尚未实现的 Story）
- ✅ 数据库表在需要时创建（Story 2.1 创建 contents 表，Story 5.1 创建 research_reports 表）
- ✅ Epic 按用户价值组织，非技术里程碑

### Dependency Validation

```
Epic 1 (基础) ──► Epic 2 (内容管理) ──► Epic 3 (AI 生成) ──► Epic 4 (AI 增强)
                                                                    ▲
Epic 1 ──► Epic 5 (调研) ──────────────────────────────────────────┘
Epic 1 ──► Epic 6 (日历)   [依赖 Epic 2 的 Content 模型]
Epic 1 ──► Epic 7 (封面)   [依赖 Epic 2 的 Content 模型]
Epic 3 ──► Epic 8 (Slides) [依赖 AI 生成基础]
```

- Epic 1 是所有后续 Epic 的前置
- Epic 2~7 在 Epic 1 完成后可并行开发（除 Epic 4 依赖 Epic 3）
- Epic 8 依赖 Epic 3

---

**Epics & Stories Status: Complete**
**总计：8 Epics, 22 Stories**
**FR 覆盖率：100% (34/34)**
**Next Steps:** `/bmad-bmm-dev-story` 开始逐 Story 实现
