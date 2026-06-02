import { getStudentId, getAdminKey } from "@/lib/community/client";

export interface ApiEnvelope {
  ok: boolean;
  error?: { code: string; message: string };
  [key: string]: unknown;
}

export interface ApiError extends Error {
  code?: string;
  status?: number;
}

const isBrowser = typeof window !== "undefined";

export function getAuthHeaders(admin = false): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (isBrowser) {
    const studentId = getStudentId();
    if (studentId) headers["x-student-id"] = studentId;
    if (admin) {
      const adminKey = getAdminKey();
      if (adminKey) headers["x-admin-key"] = adminKey;
    }
  }

  return headers;
}

export async function apiClient<T extends ApiEnvelope = ApiEnvelope>(
  path: string,
  init: RequestInit = {},
  admin = false
): Promise<T> {
  const headers = new Headers(init.headers ?? {});
  const authHeaders = getAuthHeaders(admin);
  for (const [key, value] of Object.entries(authHeaders)) {
    if (value) headers.set(key, value as string);
  }

  const response = await fetch(path, { ...init, headers });

  let payload: T | null = null;
  try {
    payload = (await response.json()) as T;
  } catch {
    throw createApiError(
      `Unable to parse JSON response from ${path}`,
      response.status
    );
  }

  if (!response.ok || !payload.ok) {
    throw createApiError(
      payload?.error?.message ?? `Request failed: ${response.statusText}`,
      response.status,
      payload?.error?.code
    );
  }

  return payload;
}

function createApiError(message: string, status?: number, code?: string): ApiError {
  const error = new Error(message) as ApiError;
  error.status = status;
  error.code = code;
  return error;
}
