import { setupWorker } from 'msw/browser';

import { API_ENDPOINT } from '@/config/constants';

import { createPokemonHandlers } from './PokemonHandlers';

const worker = setupWorker(...createPokemonHandlers(API_ENDPOINT, {
  delayMs: 300,
  errorStatus: undefined
}));

// The module is loaded once, so concurrent requests await the same worker registration.
export const workerReady = worker.start({
  serviceWorker: {
    url: new URL('msw/mockServiceWorker.js', import.meta.url).href,
    options: { scope: '/' }
  },
  onUnhandledRequest: 'bypass'
});
