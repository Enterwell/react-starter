import { create } from 'axios';

import { API_ENDPOINT } from '@/config/constants';

export const http = create({ baseURL: API_ENDPOINT });

if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_API_MOCKING === 'true' && typeof window !== 'undefined') {
  http.interceptors.request.use(async (config) => {
    const { workerReady } = await import('@/mocks/browser');
    await workerReady;
    return config;
  });
}
