# Story 1.2: Supabase 认证（注册/登录/退出）

Status: review

## Story

As a 内容创作者,
I want 用邮箱密码注册和登录薯量工坊,
so that 我的内容数据安全保存在我的私人账户中。

## Acceptance Criteria

1. 注册页面（邮箱/密码/注册按钮 indigo-600）
2. 登录页面（邮箱/密码/登录按钮 indigo-600）
3. Supabase Auth signUp / signInWithPassword 集成
4. 退出登录功能
5. Next.js middleware 认证守卫（未登录→/login，已登录→/dashboard）
6. Supabase SSR cookie 处理 + JWT 自动刷新
7. 后端 JWT 验证（security.py + deps.py get_current_user）
8. Supabase 客户端动态导入

## Tasks / Subtasks

- [x] Task 1: 验证认证页面 (AC: #1, #2)
  - [x] 1.1 确认 login/page.tsx 登录表单 + indigo 品牌色
  - [x] 1.2 确认 register/page.tsx 注册表单 + indigo 品牌色
- [x] Task 2: 验证 Supabase 集成 (AC: #3, #6, #8)
  - [x] 2.1 确认 lib/supabase/client.ts 客户端创建
  - [x] 2.2 确认 lib/supabase/server.ts 服务端客户端
  - [x] 2.3 确认 lib/supabase/middleware.ts 中间件辅助
  - [x] 2.4 确认 hooks/use-auth.ts 认证 hook
- [x] Task 3: 验证认证中间件 (AC: #5)
  - [x] 3.1 确认 middleware.ts 路由保护逻辑
- [x] Task 4: 验证后端认证 (AC: #7)
  - [x] 4.1 确认 server/app/core/security.py JWT 验证
  - [x] 4.2 确认 server/app/api/deps.py get_current_user

## Dev Notes

- Supabase 客户端必须动态导入：`const { createClient } = await import('@/lib/supabase/client')`
- 品牌色已升级为 indigo/violet（非红色）

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.2]
- [Source: docs/project-context.md#Supabase 动态导入]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- All 8 ACs verified against existing source code
- login/page.tsx, register/page.tsx: indigo brand color confirmed
- lib/supabase/client.ts, server.ts, middleware.ts: Supabase SSR integration confirmed
- hooks/use-auth.ts: auth hook with signUp/signIn/signOut confirmed
- middleware.ts: route protection logic confirmed
- server/app/core/security.py, api/deps.py: JWT verification confirmed
- Build & lint: PASS

### File List
- No modifications needed — existing code satisfies all ACs
