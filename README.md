# 薯量工坊

AI 驱动的小红书内容创作 SaaS 平台

## 技术栈

- **前端**：Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **后端**：FastAPI + SQLAlchemy 2.0 (async) + PostgreSQL
- **认证**：Supabase Auth (JWT)
- **AI**：阿里云 DashScope（通义千问）
- **部署**：Vercel + Railway + Supabase

## 项目结构

```
薯量工坊/
├── client/           # Next.js 前端
├── server/           # FastAPI 后端
├── docker-compose.yml
├── .env.example
└── .github/workflows/ci.yml
```

## 快速开始

### 1. 配置环境变量

```bash
cp .env.example .env
# 填入 Supabase 和 DashScope 的密钥
```

### 2. 用 Docker 启动（推荐）

```bash
docker compose up
```

访问 http://localhost:3000

### 3. 本地开发

**后端**：
```bash
cd server
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
PYTHONPATH=. alembic upgrade head
uvicorn app.main:app --reload
```

**前端**：
```bash
cd client
npm install
npm run dev
```

## 开发命令

### 前端
```bash
npm run dev      # 开发服务器
npm run build    # 生产构建
npm run lint     # ESLint
npm test         # Vitest
```

### 后端
```bash
uvicorn app.main:app --reload
pytest tests/                              # 运行测试
ruff check app/                            # Lint
alembic revision --autogenerate -m "..."   # 创建迁移
alembic upgrade head                       # 应用迁移
```

## 功能

- AI 内容生成（标题、正文、标签、封面建议、图文卡片）
- 内容管理（CRUD、状态流转：草稿 → 就绪 → 已发布）
- 智能研究（热门趋势、爆款拆解、竞品分析）
- 发布日历（月度视图）
- 封面编辑器（Fabric.js）
- 暗色模式
- Cmd+K 命令面板
- 键盘快捷键（G D, G C, G N 等）

## 键盘快捷键

| 快捷键 | 操作 |
|--------|------|
| `Cmd+K` | 打开命令面板 |
| `G D`   | 工作台 |
| `G N`   | AI 创作 |
| `G C`   | 内容管理 |
| `G K`   | 发布日历 |
| `G R`   | 智能研究 |
