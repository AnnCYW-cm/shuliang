import type {
  AIGenerateRequest,
  AIGenerateResponse,
  Content,
  ContentListResponse,
  CopyData,
  CoverTemplate,
  ResearchReport,
  UserProfile,
} from './types';

const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// ---------- Demo mode: local Next.js API routes ----------

async function localRequest<T>(
  path: string,
  options: RequestInit & { timeout?: number } = {},
): Promise<T> {
  const { timeout = 60000, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  if (fetchOptions.signal) {
    fetchOptions.signal.addEventListener('abort', () => controller.abort());
  }

  try {
    const res = await fetch(path, {
      ...fetchOptions,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...fetchOptions.headers },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(err.error || err.detail || err.message || `HTTP ${res.status}`);
    }
    if (res.status === 204) return undefined as T;
    return res.json();
  } catch (e: any) {
    if (e.name === 'AbortError') {
      throw new Error('请求超时，请检查网络后重试');
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Production mode: direct FastAPI backend ----------

async function getAccessToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  const { createClient } = await import('@/lib/supabase/client');
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

async function backendRequest<T>(
  path: string,
  options: RequestInit & { timeout?: number } = {},
): Promise<T> {
  const { timeout = 60000, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  if (fetchOptions.signal) {
    fetchOptions.signal.addEventListener('abort', () => controller.abort());
  }

  const token = await getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((fetchOptions.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...fetchOptions,
      signal: controller.signal,
      headers,
    });

    if (res.status === 401) {
      window.location.href = '/login';
      throw new Error('登录已过期，请重新登录');
    }

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Request failed' }));
      throw new Error(err.detail || err.error || err.message || `HTTP ${res.status}`);
    }
    if (res.status === 204) return undefined as T;
    return res.json();
  } catch (e: any) {
    if (e.name === 'AbortError') {
      throw new Error('请求超时，请检查网络后重试');
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Auth API ----------

export const authApi = IS_DEMO
  ? {
      getMe: async (): Promise<UserProfile> => ({
        id: 'demo-user-001',
        email: 'demo@shulianggongfang.com',
        display_name: 'Demo 用户',
        avatar_url: null,
        default_track: 'lifestyle',
        default_style: 'educational',
      }),
      updateProfile: async (data: Partial<UserProfile>): Promise<UserProfile> => ({
        id: 'demo-user-001',
        email: 'demo@shulianggongfang.com',
        display_name: 'Demo 用户',
        avatar_url: null,
        default_track: 'lifestyle',
        default_style: 'educational',
        ...data,
      }),
    }
  : {
      getMe: () => backendRequest<UserProfile>('/api/v1/auth/me'),
      updateProfile: (data: Partial<UserProfile>) =>
        backendRequest<UserProfile>('/api/v1/auth/profile', {
          method: 'PUT',
          body: JSON.stringify(data),
        }),
    };

// ---------- Content API ----------

export const contentApi = IS_DEMO
  ? {
      list: (params?: { page?: number; status?: string; track?: string; search?: string }) => {
        const qs = new URLSearchParams();
        if (params?.page) qs.set('page', String(params.page));
        if (params?.status && params.status !== 'all') qs.set('status', params.status);
        if (params?.track && params.track !== 'all') qs.set('track', params.track);
        if (params?.search) qs.set('search', params.search);
        return localRequest<ContentListResponse>(`/api/content?${qs.toString()}`);
      },
      get: (id: string) => localRequest<Content>(`/api/content/${id}`),
      create: (data: Partial<Content>) =>
        localRequest<Content>('/api/content', { method: 'POST', body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Content>) =>
        localRequest<Content>(`/api/content/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id: string) => localRequest<void>(`/api/content/${id}`, { method: 'DELETE' }),
      updateStatus: (id: string, status: string) =>
        localRequest<Content>(`/api/content/${id}/status`, {
          method: 'PUT',
          body: JSON.stringify({ status }),
        }),
      getCopyData: (id: string) => localRequest<CopyData>(`/api/content/${id}/copy-data`),
    }
  : {
      list: (params?: { page?: number; status?: string; track?: string; search?: string }) => {
        const qs = new URLSearchParams();
        if (params?.page) qs.set('page', String(params.page));
        if (params?.status && params.status !== 'all') qs.set('status', params.status);
        if (params?.track && params.track !== 'all') qs.set('track', params.track);
        if (params?.search) qs.set('search', params.search);
        return backendRequest<ContentListResponse>(`/api/v1/contents?${qs.toString()}`);
      },
      get: (id: string) => backendRequest<Content>(`/api/v1/contents/${id}`),
      create: (data: Partial<Content>) =>
        backendRequest<Content>('/api/v1/contents', { method: 'POST', body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Content>) =>
        backendRequest<Content>(`/api/v1/contents/${id}`, {
          method: 'PUT',
          body: JSON.stringify(data),
        }),
      delete: (id: string) =>
        backendRequest<void>(`/api/v1/contents/${id}`, { method: 'DELETE' }),
      updateStatus: (id: string, status: string) =>
        backendRequest<Content>(`/api/v1/contents/${id}/status`, {
          method: 'PUT',
          body: JSON.stringify({ status }),
        }),
      getCopyData: (id: string) => backendRequest<CopyData>(`/api/v1/contents/${id}/copy-data`),
    };

// ---------- AI API ----------

export const aiApi = IS_DEMO
  ? {
      generate: (data: AIGenerateRequest, signal?: AbortSignal) =>
        localRequest<AIGenerateResponse>('/api/ai/generate', {
          method: 'POST',
          body: JSON.stringify(data),
          signal,
          timeout: 120000,
        }),
      regenerateTitles: (data: { topic: string; track: string; style: string }) =>
        localRequest<{ titles: string[] }>('/api/ai/regenerate-titles', {
          method: 'POST',
          body: JSON.stringify(data),
        }),
      regenerateBody: (data: { title: string; topic: string; track: string; style: string }) =>
        localRequest<{ body: string; tags: string[] }>('/api/ai/regenerate-body', {
          method: 'POST',
          body: JSON.stringify(data),
        }),
    }
  : {
      generate: (data: AIGenerateRequest, signal?: AbortSignal) =>
        backendRequest<AIGenerateResponse>('/api/v1/ai/generate', {
          method: 'POST',
          body: JSON.stringify(data),
          signal,
          timeout: 120000,
        }),
      regenerateTitles: (data: { topic: string; track: string; style: string }) =>
        backendRequest<{ titles: string[] }>('/api/v1/ai/regenerate-titles', {
          method: 'POST',
          body: JSON.stringify(data),
        }),
      regenerateBody: (data: { title: string; topic: string; track: string; style: string }) =>
        backendRequest<{ body: string; tags: string[] }>('/api/v1/ai/regenerate-body', {
          method: 'POST',
          body: JSON.stringify(data),
        }),
    };

// ---------- Cover API ----------

export const coverApi = {
  listTemplates: async (): Promise<{ items: CoverTemplate[] }> => ({ items: [] }),
  getTemplate: async (_id: string): Promise<CoverTemplate> => {
    throw new Error('封面模板功能开发中');
  },
};

// ---------- Calendar API ----------

export const calendarApi = IS_DEMO
  ? {
      getMonth: (year: number, month: number) =>
        localRequest<Content[]>(`/api/calendar?year=${year}&month=${month}`),
    }
  : {
      getMonth: (year: number, month: number) =>
        backendRequest<Content[]>(`/api/v1/calendar?year=${year}&month=${month}`),
    };

// ---------- Research API ----------

export const researchApi = IS_DEMO
  ? {
      trending: (data: { query: string; track?: string }) =>
        localRequest<ResearchReport>('/api/research/trending', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      competitor: (data: { account_name: string; track?: string }) =>
        localRequest<ResearchReport>('/api/research/competitor', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      viral: (data: { query: string; track?: string }) =>
        localRequest<ResearchReport>('/api/research/viral', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      listReports: (reportType?: string) => {
        const qs = reportType ? `?report_type=${reportType}` : '';
        return localRequest<{ items: ResearchReport[]; total: number }>(
          `/api/research/reports${qs}`,
        );
      },
    }
  : {
      trending: (data: { query: string; track?: string }) =>
        backendRequest<ResearchReport>('/api/v1/research/trending', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      competitor: (data: { account_name: string; track?: string }) =>
        backendRequest<ResearchReport>('/api/v1/research/competitor', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      viral: (data: { query: string; track?: string }) =>
        backendRequest<ResearchReport>('/api/v1/research/viral', {
          method: 'POST',
          body: JSON.stringify(data),
          timeout: 180000,
        }),
      listReports: (reportType?: string) => {
        const qs = reportType ? `?report_type=${reportType}` : '';
        return backendRequest<{ items: ResearchReport[]; total: number }>(
          `/api/v1/research/reports${qs}`,
        );
      },
    };
