import type {
  AIGenerateRequest,
  AIGenerateResponse,
  Content,
  ContentListResponse,
  CopyData,
  ResearchReport,
  UserProfile,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function getAccessToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const { createClient } = await import("@/lib/supabase/client");
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

async function request<T>(
  path: string,
  options: RequestInit & { timeout?: number } = {}
): Promise<T> {
  const { timeout = 60000, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  if (fetchOptions.signal) {
    fetchOptions.signal.addEventListener("abort", () => controller.abort());
  }

  const token = await getAccessToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((fetchOptions.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...fetchOptions,
      signal: controller.signal,
      headers,
    });

    if (res.status === 401 && typeof window !== "undefined") {
      window.location.href = "/login";
      throw new Error("登录已过期，请重新登录");
    }

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "请求失败" }));
      throw new Error(err.detail || `HTTP ${res.status}`);
    }

    if (res.status === 204) return undefined as T;
    return res.json();
  } catch (e: unknown) {
    if (e instanceof DOMException && e.name === "AbortError") {
      throw new Error("请求超时，请检查网络后重试");
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

export const authApi = {
  getMe: () => request<UserProfile>("/api/v1/auth/me"),
  updateProfile: (data: Partial<UserProfile>) =>
    request<UserProfile>("/api/v1/auth/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

export const contentApi = {
  list: (params?: {
    page?: number;
    status?: string;
    track?: string;
    search?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.page) qs.set("page", String(params.page));
    if (params?.status && params.status !== "all") qs.set("status", params.status);
    if (params?.track && params.track !== "all") qs.set("track", params.track);
    if (params?.search) qs.set("search", params.search);
    return request<ContentListResponse>(`/api/v1/contents?${qs.toString()}`);
  },
  get: (id: string) => request<Content>(`/api/v1/contents/${id}`),
  create: (data: Partial<Content>) =>
    request<Content>("/api/v1/contents", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<Content>) =>
    request<Content>(`/api/v1/contents/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<void>(`/api/v1/contents/${id}`, { method: "DELETE" }),
  updateStatus: (id: string, status: string) =>
    request<Content>(`/api/v1/contents/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  getCopyData: (id: string) =>
    request<CopyData>(`/api/v1/contents/${id}/copy-data`),
};

export const aiApi = {
  generate: (data: AIGenerateRequest, signal?: AbortSignal) =>
    request<AIGenerateResponse>("/api/v1/ai/generate", {
      method: "POST",
      body: JSON.stringify(data),
      signal,
      timeout: 120000,
    }),
  regenerateTitles: (data: {
    topic: string;
    track: string;
    style: string;
  }) =>
    request<{ titles: string[] }>("/api/v1/ai/regenerate-titles", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  regenerateBody: (data: {
    title: string;
    topic: string;
    track: string;
    style: string;
  }) =>
    request<{ body: string; tags: string[] }>("/api/v1/ai/regenerate-body", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export const calendarApi = {
  getMonth: (year: number, month: number) =>
    request<Content[]>(`/api/v1/calendar?year=${year}&month=${month}`),
};

export const researchApi = {
  trending: (data: { query: string; track?: string }) =>
    request<ResearchReport>("/api/v1/research/trending", {
      method: "POST",
      body: JSON.stringify(data),
      timeout: 180000,
    }),
  competitor: (data: { account_name: string; track?: string }) =>
    request<ResearchReport>("/api/v1/research/competitor", {
      method: "POST",
      body: JSON.stringify(data),
      timeout: 180000,
    }),
  viral: (data: { query: string; track?: string }) =>
    request<ResearchReport>("/api/v1/research/viral", {
      method: "POST",
      body: JSON.stringify(data),
      timeout: 180000,
    }),
  listReports: (reportType?: string) => {
    const qs = reportType ? `?report_type=${reportType}` : "";
    return request<{ items: ResearchReport[]; total: number }>(
      `/api/v1/research/reports${qs}`
    );
  },
};
