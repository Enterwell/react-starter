import { captureException, init, logger } from '@sentry/nextjs';

export function initSentry() {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return;

  init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      stackFrameVariables: false
    }
  });
}

export function logQueryError(error: Error) {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return;

  const response = error.cause;
  if (response instanceof Response && response.status >= 400 && response.status < 500) {
    logger.warn('API request failed', { status: response.status });
    return;
  }

  captureException(error);
}

export function logRenderError(error: unknown) {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return;

  // Next.js already reported server errors through onRequestError.
  if (error instanceof Error && 'digest' in error) return;

  captureException(error);
}
