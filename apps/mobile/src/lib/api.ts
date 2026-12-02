import * as Linking from "expo-linking";

import { API_BASE_URL } from "./api-url";
import { authClient } from "./auth";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
};

function parseJson(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * The Expo client keeps better-auth cookies in SecureStore instead of the
 * native cookie jar, so every request has to carry them by hand. `expo-origin`
 * is what the `expo()` server plugin turns into the request origin.
 */
async function buildHeaders(): Promise<Record<string, string>> {
  const cookie = await authClient.getCookie();

  return {
    accept: "application/json",
    "content-type": "application/json",
    "expo-origin": Linking.createURL("", { scheme: "myapp" }),
    ...(cookie ? { cookie } : {}),
  };
}

export async function apiRequest<T>(
  path: string,
  { method = "GET", body, signal }: RequestOptions = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: await buildHeaders(),
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "omit",
    signal,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  const payload = text ? parseJson(text) : null;

  if (!response.ok) {
    const message =
      (typeof payload?.message === "string" && payload.message) ||
      (typeof payload?.error === "string" && payload.error) ||
      `Request failed with status ${response.status}`;

    throw new ApiError(
      response.status,
      message,
      typeof payload?.code === "string" ? payload.code : undefined,
    );
  }

  return payload as T;
}

export function toErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401) return "Your session expired. Sign in again.";
    return error.message;
  }

  if (error instanceof Error) return error.message;

  return "Something went wrong";
}
