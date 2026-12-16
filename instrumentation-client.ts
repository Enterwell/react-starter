import { captureRouterTransitionStart } from '@sentry/nextjs';

import { initSentry } from '@/services/LoggingService';

initSentry();

export const onRouterTransitionStart = process.env.NEXT_PUBLIC_SENTRY_DSN ? captureRouterTransitionStart : undefined;
