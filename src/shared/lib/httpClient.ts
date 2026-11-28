import { env } from '@/shared/config';
import { DEFAULT_HEADERS, HTTP_STATUS } from '@/shared/constants';

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown; timeoutMs?: number };

export const buildUrl = (path: string, baseUrl = env.apiBaseUrl) =>
  `${baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;

const request = async <T>(
  path: string,
  { body, headers, timeoutMs = env.apiTimeoutMs, signal, ...init }: RequestOptions = {},
) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  signal?.addEventListener('abort', () => controller.abort());

  try {
    const response = await fetch(buildUrl(path), {
      ...init,
      signal: controller.signal,
      headers: { ...DEFAULT_HEADERS, ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!response.ok) {
      throw new HttpError(response.status, response.statusText || 'Request failed');
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    if (controller.signal.aborted) throw new HttpError(HTTP_STATUS.timeout, 'Request timed out');
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

export const httpClient = {
  get: <T>(path: string, init?: RequestOptions) => request<T>(path, { ...init, method: 'GET' }),
  post: <T>(path: string, body?: unknown, init?: RequestOptions) =>
    request<T>(path, { ...init, method: 'POST', body }),
};

export const mockResponse = <T>(data: T, delay = env.mockDelayMs) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(data), delay));
