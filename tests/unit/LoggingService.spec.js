/** @jest-environment node */

import { captureException, init, logger } from '@sentry/nextjs';

import { initSentry, logQueryError, logRenderError } from '@/services/LoggingService';

jest.mock('@sentry/nextjs', () => ({
  init: jest.fn(),
  logger: { warn: jest.fn() },
  captureException: jest.fn()
}));

describe('Sentry logging', () => {
  const dsn = 'https://demo@example.invalid/1';

  beforeEach(() => {
    jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SENTRY_DSN: dsn });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('does nothing without a DSN', () => {
    process.env.NEXT_PUBLIC_SENTRY_DSN = '';
    initSentry();
    logQueryError(new Error('Missing', { cause: new Response(null, { status: 404 }) }));
    logRenderError(new Error('Render failed'));

    expect(init).not.toHaveBeenCalled();
    expect(logger.warn).not.toHaveBeenCalled();
    expect(captureException).not.toHaveBeenCalled();
  });

  it('initializes the SDK with the configured project DSN', () => {
    initSentry();
    expect(init).toHaveBeenCalledWith(expect.objectContaining({ dsn }));
  });

  it('logs only the status for a client error without opening an issue', () => {
    logQueryError(new Error('Missing', { cause: new Response('private', { status: 404 }) }));

    expect(logger.warn).toHaveBeenCalledWith('API request failed', { status: 404 });
    expect(captureException).not.toHaveBeenCalled();
  });

  it('reports server and network failures with their original stack traces', () => {
    const unavailable = new Error('Unavailable', { cause: new Response(null, { status: 503 }) });
    const offline = new TypeError('Failed to fetch');
    logQueryError(unavailable);
    logQueryError(offline);

    expect(captureException.mock.calls).toEqual([[unavailable], [offline]]);
    expect(logger.warn).not.toHaveBeenCalled();
  });

  it('reports render errors once, skipping errors already reported by the server', () => {
    const clientError = new Error('Render failed');
    logRenderError(clientError);
    logRenderError(Object.assign(new Error('Server error'), { digest: '123' }));

    expect(captureException.mock.calls).toEqual([[clientError]]);
  });
});
