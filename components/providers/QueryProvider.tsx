'use client';

import { useState } from 'react';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { showDefaultErrorNotification } from '@/services/NotificationsService';
import { logQueryError } from '@/services/LoggingService';

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient({
    queryCache: new QueryCache({
      onError(error) {
        showDefaultErrorNotification();
        logQueryError(error);
      }
    }),
    defaultOptions: {
      queries: { staleTime: 60_000, retry: false }
    }
  }));

  return (
    <QueryClientProvider client={client}>
      <NuqsAdapter>{children}</NuqsAdapter>
    </QueryClientProvider>
  );
}
