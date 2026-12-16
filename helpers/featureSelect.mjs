import { fileURLToPath } from 'url';
import path from 'path';

import fs from 'fs-extra';

import { getFilesRecursively } from './ci/NodeHelpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);

async function setScript(scriptName, value = undefined) {
  const pkgJson = fs.readJsonSync('package.json');
  const newScripts = { ...pkgJson.scripts };
  if (!value) {
    delete newScripts[scriptName];
  } else {
    newScripts[scriptName] = value;
  }
  pkgJson.scripts = newScripts;
  fs.writeJsonSync('package.json', pkgJson, { spaces: 2 });
}

async function removePackages(packageNames) {
  const pkgJson = fs.readJsonSync('package.json');
  const newDependencies = { ...pkgJson.dependencies };
  const newDevDependencies = { ...pkgJson.devDependencies };
  packageNames.forEach((packageName) => {
    delete newDependencies[packageName];
    delete newDevDependencies[packageName];
  });
  pkgJson.dependencies = newDependencies;
  pkgJson.devDependencies = newDevDependencies;
  fs.writeJsonSync('package.json', pkgJson, { spaces: 2 });
}

function deleteFiles(directoryPath, regex) {
  const pathName = path.join(__dirname, directoryPath);
  getFilesRecursively(pathName)
    .filter((f) => regex.test(f))
    .map((f) => fs.removeSync(f));
}

async function removeStoryScreenshots() {
  fs.removeSync('.stories-approved');
  fs.removeSync('.stories-pending');
  fs.removeSync('playwright-stories.config.ts');
  fs.removeSync('tests/stories');
  await setScript('stories-check');
}

async function removeStorybook() {
  fs.removeSync('.storybook');
  deleteFiles('../components', /\.stories\..*$/);
  deleteFiles('../views', /\.stories\..*$/);
  await removePackages([
    '@storybook/addon-docs',
    '@storybook/addon-links',
    '@storybook/nextjs-vite',
    'eslint-plugin-storybook',
    'storybook'
  ]);
  await setScript('storybook');
  await setScript('build-storybook');

  const config = fs.readFileSync('eslint.config.mjs', 'utf8');
  fs.writeFileSync('eslint.config.mjs', config.split('\n').filter(line => !line.includes('storybookConfigs')).join('\n'));
}

async function removePlaywright() {
  fs.removeSync('.playwright-approved');
  fs.removeSync('.playwright-pending');
  fs.removeSync('playwright');
  fs.removeSync('tests/component');
  fs.removeSync('tests/integration');
  fs.removeSync('./playwright.config.ts');
  fs.removeSync('./playwright-ct.config.ts');
  await removePackages(['@playwright/test']);
  await setScript('test:e2e');
  await setScript('test:e2e-open');
  await setScript('e2e-check');
  await setScript('test:component');
  await setScript('test:component-open');
}

async function removeJest() {
  fs.removeSync('tests/unit');
  fs.removeSync('./jest.config.js');
  await removePackages(['jest', 'jest-environment-jsdom']);
  await setScript('test:unit');
}

if (args.some(arg => ['storycap', 'storybook', 'playwright'].includes(arg))) {
  await removeStoryScreenshots();
}
if (args.includes('storybook')) {
  await removeStorybook();
}
if (args.includes('playwright')) {
  await removePlaywright();
}
if (args.includes('jest')) {
  await removeJest();
}

const { scripts } = fs.readJsonSync('package.json');
if (args.includes('jest') || args.includes('playwright')) {
  const tests = ['test:unit', 'test:component', 'test:e2e'].filter(name => scripts[name]);
  await setScript('test', tests.map(name => `pnpm ${name}`).join(' && '));
}

if (!scripts.storybook && !scripts['test:component']) {
  fs.removeSync('vite.config.mts');
  await removePackages(['vite', 'vite-plugin-svgr']);
}
