import path from 'path';

import { Page, PageScreenshotOptions } from '@playwright/test';

import secondPage from '@/playwright/mockedData/pokemonsOffset10Limit10.json';
import firstPage from '@/playwright/mockedData/pokemonsOffset0Limit10.json';
import details from '@/playwright/mockedData/pokemonId1.json';

// Install routes for both sides of navigation before the first page loads.
export async function mockPokemonApi(page: Page) {
  await page.route('**/pokemon?offset=0&limit=10', route => route.fulfill({ json: firstPage }));
  await page.route('**/pokemon?offset=10&limit=10', route => route.fulfill({ json: secondPage }));
  await page.route('**/pokemon/1', route => route.fulfill({ json: details }));
}

// Directory where the pending screenshots are stored
const PLAYWRIGHT_PENDING_DIR = '.playwright-pending';

/**
 * Screenshot function that takes additional arguments and outputs the result in a
 * '.playwright-pending' directory.
 *
 * @param page Playwright's page instance
 * @param browserName Name of the browser that runs the test
 * @param executingFilePath '__filename' of the caller
 * @param screenshotName Desired name of the screenshot
 * that will be appended the browser's name
 * @param additionalOptions Additional options to pass to the screenshot function
 */
export async function screenshot(
  page: Page,
  browserName: string,
  executingFilePath: string,
  screenshotName: string,
  additionalOptions: PageScreenshotOptions = {}
) {
  const directoryName = path.basename(executingFilePath).replace(/\..+$/, '');

  // React can render the list before the browser finishes loading its images.
  await page.waitForFunction(() => Array.from(document.images).every(image => image.complete));
  await page.screenshot({
    animations: 'disabled',
    path: `${PLAYWRIGHT_PENDING_DIR}/${directoryName}/${screenshotName}-${browserName}.png`,
    ...additionalOptions
  });
}
