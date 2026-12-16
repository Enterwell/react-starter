import { API_ENDPOINT } from '@/config/constants';

const baseUrl = API_ENDPOINT.endsWith('/') ? API_ENDPOINT : `${API_ENDPOINT}/`;

export async function fetchApi(path: string, init?: RequestInit) {
  if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_API_MOCKING === 'true' && typeof window !== 'undefined') {
    const { workerReady } = await import('@/mocks/browser');
    await workerReady;
  }

  const response = await fetch(`${baseUrl}${path}`, init);
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`, { cause: response });
  }
  return response;
}
