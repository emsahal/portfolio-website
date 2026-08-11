const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

type Token = { token: string; user: { id: string; email: string; role: string } };

export function getStoredAuth(): Token | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("admin-auth");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Token;
  } catch {
    return null;
  }
}

export function storeAuth(auth: Token): void {
  window.localStorage.setItem("admin-auth", JSON.stringify(auth));
}

export function clearAuth(): void {
  window.localStorage.removeItem("admin-auth");
}

export class ApiClientError extends Error {
  status: number;
  details: unknown;
  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.details = details;
  }
}

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown; auth?: boolean } = {}
): Promise<T> {
  const { method = "GET", body, auth = true } = options;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const stored = getStoredAuth();
    if (stored) headers.Authorization = `Bearer ${stored.token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const json = (await res.json().catch(() => ({}))) as Record<string, unknown> & {
    error?: { message?: string; details?: unknown };
  };

  if (!res.ok) {
    if (res.status === 401) clearAuth();
    throw new ApiClientError(
      res.status,
      json.error?.message ?? `Request failed (${res.status})`,
      json.error?.details
    );
  }
  return json as T;
}

export const adminApi = {
  async login(email: string, password: string): Promise<Token> {
    const json = (await request("/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    })) as Token;
    return json;
  },

  me(): Promise<{ user: Token["user"] }> {
    return request("/auth/me");
  },

  overview(): Promise<{
    counts: Record<string, number>;
    lastSync: null;
  }> {
    return request("/overview");
  },

  async upload(file: File, field = "file"): Promise<{ url: string; filename: string }> {
    const stored = getStoredAuth();
    const form = new FormData();
    form.append(field, file);
    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: stored ? { Authorization: `Bearer ${stored.token}` } : {},
      body: form,
    });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown> & {
      error?: { message?: string };
    };
    if (!res.ok) {
      if (res.status === 401) clearAuth();
      throw new ApiClientError(res.status, json.error?.message ?? `Upload failed (${res.status})`);
    }
    return json as unknown as { url: string; filename: string };
  },

  projects(params: { status?: string; q?: string } = {}): Promise<{
    projects: Record<string, unknown>[];
  }> {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.q) query.set("q", params.q);
    const qs = query.toString();
    return request(`/projects${qs ? `?${qs}` : ""}`);
  },

  project(id: string): Promise<{ project: Record<string, unknown> }> {
    return request(`/projects/${encodeURIComponent(id)}`);
  },

  createProject(body: Record<string, unknown>) {
    return request<Record<string, unknown>>("/projects", {
      method: "POST",
      body,
    });
  },

  updateProject(id: string, body: Record<string, unknown>) {
    return request<Record<string, unknown>>(`/projects/${encodeURIComponent(id)}`, {
      method: "PUT",
      body,
    });
  },

  setProjectStatus(id: string, status: string) {
    return request(`/projects/${id}/status`, {
      method: "PATCH",
      body: { status },
    });
  },

  setProjectFeatured(id: string, featured: boolean) {
    return request(`/projects/${id}/feature`, {
      method: "PATCH",
      body: { featured },
    });
  },

  deleteProject(id: string) {
    return request(`/projects/${id}`, { method: "DELETE" });
  },

  blogs(params: { status?: string; q?: string } = {}): Promise<{
    blogs: Record<string, unknown>[];
  }> {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.q) query.set("q", params.q);
    const qs = query.toString();
    return request(`/blogs${qs ? `?${qs}` : ""}`);
  },

  blog(id: string): Promise<{ blog: Record<string, unknown> }> {
    return request(`/blogs/${encodeURIComponent(id)}`);
  },

  createBlog(body: Record<string, unknown>) {
    return request<Record<string, unknown>>("/blogs", { method: "POST", body });
  },

  updateBlog(id: string, body: Record<string, unknown>) {
    return request<Record<string, unknown>>(`/blogs/${encodeURIComponent(id)}`, {
      method: "PUT",
      body,
    });
  },

  setBlogStatus(id: string, status: string) {
    return request(`/blogs/${id}/status`, {
      method: "PATCH",
      body: { status },
    });
  },

  deleteBlog(id: string) {
    return request(`/blogs/${id}`, { method: "DELETE" });
  },

  profile(): Promise<{ profile: Record<string, unknown> }> {
    return request("/profile");
  },

  updateProfile(body: Record<string, unknown>) {
    return request<{ profile: Record<string, unknown> }>("/profile", {
      method: "PUT",
      body,
    });
  },
};