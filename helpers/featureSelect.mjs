import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const features = new Set(process.argv.slice(2));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const { scripts, devDependencies } = pkg;

function removeFiles(...paths) {
  for (const path of paths) {
    rmSync(path, { recursive: true, force: true });
  }
}

if (features.has('storycap') || features.has('storybook') || features.has('playwright')) {
  removeFiles('.stories-approved', 'playwright-stories.config.ts', 'tests/stories');
  delete scripts['stories-check'];
  delete scripts['stories-update'];
}

if (features.has('storybook')) {
  removeFiles('.storybook', ...globSync(['components/**/*.stories.*', 'app/**/*.stories.*']));
  for (const name of ['@storybook/addon-docs', '@storybook/addon-links', '@storybook/nextjs-vite', 'eslint-plugin-storybook', 'storybook']) {
    delete devDependencies[name];
  }
  delete scripts.storybook;
  delete scripts['build-storybook'];

  const config = readFileSync('eslint.config.mjs', 'utf8');
  writeFileSync('eslint.config.mjs', config.split('\n').filter(line => !line.includes('storybookConfigs')).join('\n'));
}

if (features.has('playwright')) {
  removeFiles('.playwright-approved', 'playwright', 'tests/component', 'tests/integration', 'playwright.config.ts', 'playwright-ct.config.ts');
  delete devDependencies['@playwright/test'];
  for (const name of ['test:e2e', 'test:e2e-open', 'e2e-check', 'e2e-update', 'test:component', 'test:component-open']) {
    delete scripts[name];
  }
}

if (features.has('jest')) {
  removeFiles('tests/unit', 'jest.config.js');
  delete devDependencies.jest;
  delete devDependencies['jest-environment-jsdom'];
  delete scripts['test:unit'];
}

if (features.has('jest') || features.has('playwright')) {
  const tests = ['test:unit', 'test:component', 'test:e2e'].filter(name => scripts[name]);
  if (tests.length) {
    scripts.test = tests.map(name => `pnpm ${name}`).join(' && ');
  } else {
    delete scripts.test;
  }
}

if (!scripts.storybook && !scripts['test:component']) {
  removeFiles('vite.config.mts');
  delete devDependencies.vite;
  delete devDependencies['vite-plugin-svgr'];
}

writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
