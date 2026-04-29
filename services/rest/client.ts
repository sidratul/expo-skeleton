import { getAccessToken, refreshSession } from '@/services/session';
import { handleUnauthorized } from '@/services/runtime/handlers';

type RestRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  retryOnUnauthorized?: boolean;
};

export class RestApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'RestApiError';
    this.status = status;
  }
}

export async function restRequest<TResponse>(
  baseUrl: string,
  path: string,
  options: RestRequestOptions = {},
): Promise<TResponse> {
  const accessToken = await getAccessToken();

  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(options.headers ?? {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    if (response.status === 401) {
      if (options.retryOnUnauthorized !== false) {
        const tokens = await refreshSession();

        if (tokens?.accessToken) {
          return restRequest<TResponse>(baseUrl, path, {
            ...options,
            retryOnUnauthorized: false,
          });
        }
      }

      handleUnauthorized();
    }

    throw new RestApiError(`REST request failed: ${response.status}`, response.status);
  }

  return (await response.json()) as TResponse;
}
