import { captureRequestError } from '@sentry/nextjs';

export { initSentry as register } from '@/services/LoggingService';

export const onRequestError = process.env.NEXT_PUBLIC_SENTRY_DSN ? captureRequestError : undefined;
