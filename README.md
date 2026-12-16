<h1 align="center">
  <a style="display: inline-block;" href="https://enterwell.net" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="http://dev.enterwell.space/EW_logo_white.svg">
      <img width="128" height="128" alt="logo" src="http://dev.enterwell.space/EW_logo_black.svg">
    </picture>
  </a>
  <p>Enterwell React starter</p>
</h1>

<div align="center">
  <p>Enterwell’s starter for React and Next.js applications.</p>
  <div>

  [![CI](https://github.com/Enterwell/react-starter/actions/workflows/CI.yml/badge.svg?branch=main)](https://github.com/Enterwell/react-starter/actions/workflows/CI.yml)
  [![CodeQL](https://github.com/Enterwell/react-starter/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/Enterwell/react-starter/actions/workflows/codeql-analysis.yml)
  ![GitHub last commit](https://img.shields.io/github/last-commit/Enterwell/react-starter?label=Last%20commit)
  [![GitHub issues](https://img.shields.io/github/issues/Enterwell/react-starter?color=0088ff)](https://github.com/Enterwell/react-starter/issues)
  [![GitHub contributors](https://img.shields.io/github/contributors/Enterwell/react-starter)](https://github.com/Enterwell/react-starter/graphs/contributors)
  [![GitHub pull requests](https://img.shields.io/github/issues-pr/Enterwell/react-starter?color=0088ff)](https://github.com/Enterwell/react-starter/pulls)

  </div>
  <div>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="typescript" width="30" />
    </a>
    <a href="https://react.dev/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg" alt="react" width="30" />
    </a>
    <a href="https://nextjs.org/" target="_blank">
      <img src="https://user-images.githubusercontent.com/643171/203530354-f898ddfc-864f-460e-9780-4f3717256130.png" alt="nextjs" width="30" />
    </a>
    <a href="https://mui.com/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" alt="mui" width="30" />
    </a>
    <a href="https://sass-lang.com/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" alt="sass" width="30" />
    </a>
    <a href="https://storybook.js.org/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg" alt="storybook" width="30" />
    </a>
    <a href="https://jestjs.io/" target="_blank">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" alt="jest" width="30" />
    </a>
    <a href="https://playwright.dev/" target="_blank">
      <img src="https://playwright.dev/img/playwright-logo.svg" alt="playwright" width="30" />
    </a>
  </div>
</div>

## Introduction

This starter demonstrates a Next.js App Router application with strict TypeScript, Material UI, API queries, URL-based pagination and saved preferences. Use the Pokémon demo to explore those conventions before replacing it with your own routes.

Report problems or suggest changes in [GitHub Issues](https://github.com/Enterwell/react-starter/issues).

## Table of contents

* [Quick start](#quick-start)
  * [Mocking the API locally](#mocking-the-api-locally)
  * [Logging with Sentry](#logging-with-sentry)
  * [Customizing features](#customizing-features)
* [Why React and why Next.js?](#why-react-and-why-nextjs)
* [Project structure](#project-structure)
  * [Project root files](#project-root-files)
  * [Project root folders](#project-root-folders)
* [Architecture](#architecture)
  * [Components](#components)
  * [Data](#data)
  * [Logic](#logic)
  * [Architecture example](#architecture-example)
* [Styles](#styles)
* [Naming](#naming)
  * [Naming folders](#naming-folders)
  * [Naming files](#naming-files)
* [Testing](#testing)
  * [Unit testing](#unit-testing)
  * [Component testing](#component-testing)
  * [End-to-end testing](#e2e-end-to-end-testing)
* [Packages](#packages)
  * [Default packages](#default-packages)
  * [Additional packages](#additional-packages)
* [Dependency updates with Renovate](#dependency-updates-with-renovate)
  * [Configure Renovate using GitHub Actions](#configure-renovate-using-github-actions)
  * [Configure Renovate using Azure DevOps Pipelines](#configure-renovate-using-azure-devops-pipelines)
* [Storybook screenshots](#storybook-screenshots)
* [Launching the application](#launching-the-application)
* [Predeployment TODOs](#predeployment-todos)

## Quick start

Use [Node.js](https://nodejs.org/) 24.9 or newer. CI uses Node.js 26. Install the [pnpm](https://pnpm.io/) version pinned in `package.json`.

```bash
npm install --global pnpm@12.29.0
```

Create a project from this template.

```bash
pnpm create next-app -e https://github.com/Enterwell/react-starter
```

If you cloned the repository directly, run `pnpm install --frozen-lockfile` first. From the project directory, copy the example configuration, install the Playwright browsers and start the development server.

```bash
cp .env.local.example .env.local
pnpm exec playwright install --with-deps
pnpm dev
```

Open [localhost:3000](http://localhost:3000). See [Launching the application](#launching-the-application) for production builds and static exports.

### Mocking the API locally

The starter uses the real API by default. To try the Pokémon pages with [Mock Service Worker (MSW)](https://mswjs.io/), set these values in `.env.development.local`. The local path keeps the example writes on your development server even if the worker is disabled.

```dotenv
NEXT_PUBLIC_API_MOCKING=true
NEXT_PUBLIC_API_URL=/mock-api/
```

Start or restart `pnpm dev`, open [the Pokémon list](http://localhost:3000/pokemons) and select a Pokémon to see its details. The first browser request through `HttpService` waits for MSW to start. Look for `[MSW] Mocking enabled` in the browser console. No separate server or worker installation is needed.

Try the full CRUD flow in that tab's console after the list loads.

```js
const url = '/mock-api/pokemon';
const write = (target, method, name) => fetch(target, {
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name })
});

const created = await (await write(url, 'POST', 'charmander')).json();
const item = `${url}/${created.id}`;
await write(item, 'PUT', 'charmeleon');
console.log(await (await fetch(item)).json()); // Updated record
console.log(await (await fetch(url)).json()); // Includes the new record
await fetch(item, { method: 'DELETE' });
console.log((await fetch(item)).status); // 404
```

* Edit [the initial records](mocks/pokemons.ts) to change the responses. Each tab keeps its own data in memory until a full reload. The list supports `offset` and `limit`. POST and PUT require a non-empty `name`. PUT replaces the record and keeps its ID.
* In [the worker setup](mocks/browser.ts), change `delayMs` (default 300, use 0 for no delay) or set `errorStatus` to e.g. `503` to fail requests without applying writes. Restore `undefined` for normal responses. Reload after editing.
* To mock another endpoint, follow [the Pokémon handlers](mocks/PokemonHandlers.ts) and register the handlers in `setupWorker`. Use the same API base URL as `HttpService`, including the trailing slash. Unmatched requests, including images, go to the network. Server-side requests and commands such as `curl` bypass the browser worker.

Remove the two overrides and restart `pnpm dev` to return to the real API. Production builds omit the worker and handlers even when the flag is set.

### Logging with Sentry

We usually choose [Sentry](https://docs.sentry.io/platforms/javascript/guides/nextjs/) for smaller projects and [Azure Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/app/javascript-sdk) for larger ones. The starter includes Sentry. Leave `NEXT_PUBLIC_SENTRY_DSN` empty to keep reporting off.

To try it locally, copy the public DSN from your Sentry project's **Settings → Client Keys (DSN)**. Put it in `.env.development.local` with the [local API mock](#mocking-the-api-locally) settings and restart `pnpm dev`. This value is visible in the browser. Never put an auth token here.

```dotenv
NEXT_PUBLIC_SENTRY_DSN=<your public DSN>
NEXT_PUBLIC_API_MOCKING=true
NEXT_PUBLIC_API_URL=/mock-api/
```

1. Open [a Pokémon missing from the mock data](http://localhost:3000/pokemons/99999). The page offers **Retry**. In Sentry's **Logs**, look for the warning `API request failed` with `status` set to `404`.
2. Set `errorStatus` to `503` in [mocks/browser.ts](mocks/browser.ts) and reload. Look for `API request failed with status 503` in **Issues**. Restore `errorStatus` to `undefined` when done.

[LoggingService](services/LoggingService.ts) logs 4xx responses as warnings and reports other query failures as exceptions. It also reports client render errors caught by the route and root error boundaries. Next.js reports server errors through [`onRequestError`](instrumentation.ts).

For deployment, set `NEXT_PUBLIC_SENTRY_DSN` before `pnpm build` or `pnpm export`. Static exports only report browser events. The demo skips release creation and source map uploads. Review the [data collection settings](services/LoggingService.ts) before enabling reporting for real users.

### Customizing features

You can remove features you don't plan to use by calling `pnpm feature:remove <FEATURE>`. The available features are listed below. Run `pnpm install` afterward to update the lockfile.

* `storycap` (removes only the Storybook screenshot checks)
* `storybook` (also removes story screenshots)
* `playwright` (also removes story screenshots)
* `jest`

## Why React and why Next.js?

[React](https://react.dev/) provides the component model and hooks. The [Next.js App Router](https://nextjs.org/docs/app) adds file-based routing, layouts, server rendering and static export. The demo keeps metadata and static route generation on the server and uses client components for interactive pages.

## Project structure

The React starter's root contains all the configuration files of the tools used during the development and build of the application, as well as folders with different aspects of the application.

### Project root files

* `.editorconfig` - sets two-space indentation, LF line endings and a final newline
* `eslint.config.mjs` - defines [ESLint](https://eslint.org/) rules, including formatting with `@stylistic` and type-only imports
* `tsconfig.json` - enables strict TypeScript checks and maps `@/` to the project root
* `pnpm-workspace.yaml` - configures dependency resolution and allowed install scripts
* `.gitignore` - used for defining files which changes [Git](https://git-scm.com/) will not track
* `package.json` - used for defining packages used in the application (so-called `dependencies` and `devDependencies`)
* `playwright.config.ts` - used for configuring [Playwright](https://playwright.dev/)
* `playwright-ct.config.ts` - used for configuring [Playwright's](https://playwright.dev/) component tests
* `playwright-stories.config.ts` - runs the Storybook screenshot checks
* `vite.config.mts` - configures import aliases and SVG components for Storybook and component tests
* `jest.config.js` - used for configuring [Jest](https://jestjs.io/)
* `pnpm-lock.yaml` - used by [pnpm](https://pnpm.io/) to know exactly which versions of the packages need to be installed
* [`renovate.json`](renovate.json) - configures [dependency updates with Renovate](#dependency-updates-with-renovate)
* `next.config.js` - used for defining non-default [Next.js](https://nextjs.org/) configuration
* [`instrumentation-client.ts`](instrumentation-client.ts) and [`instrumentation.ts`](instrumentation.ts) - initialize Sentry in the browser and on the server when a DSN is configured
* `README.md` - used for project description - how to get it started, some basic things about the packages used or some other tips for people who will work on the project in the future
* `CHANGELOG.md` - used for keeping [application change logs](https://keepachangelog.com/en/1.0.0/) (adding new features, fixing bugs, etc.)

### Project root folders

* `.storybook` - a folder used for [Storybook](https://storybook.js.org/) configuration which contains various configuration files
* `.stories-approved` - approved Chromium screenshots for Storybook stories
* `.playwright-approved` - approved end-to-end screenshots for each browser
* `app` - a folder which Next.js uses for its [file-system based app router](https://nextjs.org/docs/app/building-your-application/routing#roles-of-folders-and-files)
* `components` - shared UI components used across pages
* `config` - a place where the various configuration files, used by the application itself, are stored (e.g. internationalization configuration, MUI themes, Next.js fonts or something else)
* `playwright` - a place where Playwright related files are stored
* `helpers` - scripts for removing optional starter features
* `hooks` - a place where all custom hooks that exist within the application are stored
* `mocks` - development API handlers, sample data and browser worker setup
* `public` - a place where all the static resources of the application are stored (e.g. images, SVGs and files that can be downloaded through the application)
* `services` - a place where all the services that exist within the application are stored
* `styles` - a place where all the global styles that exist within the application are stored
* `tests` - a place where all of the tests that exist within the application are stored

## Architecture

### Components

The [Next.js App Router](https://nextjs.org/docs/app/building-your-application/routing) maps folders under `app` to routes. Each `page.tsx` contains the UI for its route. For example, `app/(routes)/page.tsx` renders the home page and `app/(routes)/pokemons/(routes)/page.tsx` renders the Pokémon list. Route groups such as `(routes)` do not appear in the URL.

Keep styles and components used by a single page in its route folder. Put reusable components such as `Pagination` in `components`. Use `layout.tsx` for UI shared by a group of routes, such as the user information form above both Pokémon pages.

The Pokémon pages use React hooks on the client. Their layouts provide metadata on the server. The `[pokemonId]` layout also calls `getPokemons` during static export to generate a file for each Pokémon ID.

### Data

[QueryProvider](components/providers/QueryProvider.tsx) wraps the app in a TanStack Query client and the nuqs adapter for the Next.js App Router. Choose where to store a value based on how users interact with it.

| State | Where it lives | Example |
| --- | --- | --- |
| API responses | TanStack Query cache | Pokémon list by page and details by ID |
| Shareable navigation state | URL search parameters via nuqs | `/pokemons?page=2` |
| Saved preferences | Local storage via React's `useSyncExternalStore` | User name and theme |
| Temporary input | React's `useState` | Name being edited before pressing Enter |

### Logic

[PokemonService](services/PokemonService.ts) uses [fetchApi](services/HttpService.ts) to request data from PokéAPI. This helper calls the built-in `fetch` with the configured API base URL and throws on non-2xx responses. Include each input that changes the response in the query key, and pass the query's `signal` to the HTTP request so TanStack Query can cancel unused requests.

The query client treats data as fresh for one minute. Failed requests trigger a notification through the query cache. When a page has no data to show, it offers a Retry button.

The root layout mounts one Sonner `Toaster`. Use [NotificationsService](./services/NotificationsService.ts) to show messages in the bottom-right corner. Success messages disappear after three seconds. Errors, warnings and info messages stay open until the user clicks them or you call `.close()` on the returned notification. To set a custom timeout, pass milliseconds to `showNotification(message, type, timeout)`. Omitting the timeout or passing `0` keeps the message open.

### Architecture example

The home page links to `/pokemons`. The list reads `page` from the URL with `useQueryState` and uses `['pokemons', page]` as its query key. The first page uses the plain URL. Each pagination click adds a history entry, so Back and Forward restore earlier selections.

Selecting a Pokémon on page two opens a URL such as `/pokemons/11?page=2`. The details query uses `['pokemon', pokemonId]` because the response depends only on the ID. The Go back link uses the [same page parser and serializer](app/%28routes%29/pokemons/%28routes%29/pagination.ts) to return to the selected list page.

The shared layout renders the name field above both pages. [useUserName](hooks/useUserName.ts) keeps the greeting and the details page in sync and reads the saved name after a reload.

The App Router renders `app/not-found.tsx` for unknown routes and `app/error.tsx` for errors caught by the route's error boundary.

Run `pnpm storybook` to preview components in isolation. Put each [story](https://storybook.js.org/docs/writing-stories) in a `.stories.tsx` file next to the component. For example, [the error page story](app/error.stories.tsx) renders the fallback without triggering an application error.

## Styles

Keep each `.module.scss` file next to its page or component. Put global rules in [styles/global.scss](styles/global.scss). Define colors in [config/colors.ts](config/colors.ts) and map them to the MUI palette in [config/theme.ts](config/theme.ts). Use the generated CSS variables such as `var(--mui-palette-primary-main)` in SCSS.

[ThemeRegistry](components/providers/ThemeRegistry/ThemeRegistry.tsx) uses MUI’s [AppRouterCacheProvider](https://mui.com/material-ui/integrations/nextjs/) to collect server-rendered styles. The `mui` CSS layer lets unlayered module styles override component defaults.

## Naming

### Naming folders

Use lowercase names for top-level folders and route segments. Separate words with hyphens. Keep Next.js conventions for route groups such as `(routes)` and dynamic segments such as `[pokemonId]`. Name a component's folder after the component, for example `components/UserInformation`.

### Naming files

* Use the filenames expected by Next.js and other tools, such as `page.tsx`, `layout.tsx` and `eslint.config.mjs`.
* Use PascalCase for components and services, such as `UserInformation.tsx` and `PokemonService.ts`.
* Use camelCase for hooks and utility modules, such as `useDarkMode.ts` and `pagination.ts`.
* Match the file being styled, documented or tested with a suffix such as `page.module.scss`, `Pagination.stories.tsx` or `PokemonService.spec.js`.

## Testing

Run `pnpm test` for unit, component and end-to-end tests. The visual comparisons have separate commands so you can run functional tests on any supported platform. To remove both test frameworks, use `pnpm feature:remove playwright jest`.

### Unit testing

Run `pnpm test:unit` for the Jest suites in [tests/unit](tests/unit). For example, [LocalStorageService.spec.js](tests/unit/LocalStorageService.spec.js) checks how [LocalStorageService.ts](services/LocalStorageService.ts) handles missing, invalid and inaccessible values.

### Component testing

Run `pnpm test:component` or `pnpm test:component-open` for the Playwright UI. Register components in [playwright/index.tsx](playwright/index.tsx) and use the `mount` fixture in [tests/component](tests/component). Playwright starts the component gallery with Vite. Prefer locators based on accessible roles and names, as in the [pagination tests](tests/component/Pagination.spec.tsx).

### E2E (end-to-end) testing

Run `pnpm test:e2e` or `pnpm test:e2e-open` to exercise the App Router pages in Chromium, Firefox and WebKit. [Playwright](playwright.config.ts) starts Next.js and disables development API mocking and Sentry. [The test routes](playwright/helpers/PlaywrightHelpers.ts) serve local API responses and a fixed image so the tests can run independently of the Pokémon CDN.

| Command | Behavior |
| --- | --- |
| `pnpm e2e-check` | Run the end-to-end tests with screenshot comparisons enabled. |
| `pnpm e2e-update` | Write new or changed baselines for the selected tests in `.playwright-approved`. |
| `pnpm stories-check` | Build Storybook and compare all story screenshots in Chromium. |
| `pnpm stories-update` | Build Storybook and update the selected baselines in `.stories-approved`. |

Use [Playwright screenshot assertions](https://playwright.dev/docs/test-snapshots) in the test itself. The project name goes into the file name automatically for end-to-end tests.

```ts
await expect(page).toHaveScreenshot(['PokemonsPage', 'pokemonList.png']);
```

Both check commands fail on missing or changed baselines and leave approved files untouched. Inspect the results in `test-results/` or the `playwright-results` artifact on failed CI runs. CI uses Linux and never commits screenshots to the PR.

For an intentional change, run the matching update command in the same environment as CI and review the PNG diff before committing it. You can limit an update to a single test file and browser with `pnpm e2e-update PokemonsPage --project=chromium`. Other baselines stay untouched. When removing a test or story, delete its obsolete baseline files in the same change.

## Packages

[package.json](package.json) lists runtime dependencies under `dependencies` and development, build and test tools under `devDependencies`.

### Default packages

* [`react`](https://react.dev/) and [`react-dom`](https://react.dev/reference/react-dom) - UI components and DOM rendering
* [`next`](https://nextjs.org/) - routing, server rendering and static export
* [`@mui/material-nextjs`](https://mui.com/material-ui/integrations/nextjs/) - integrates MUI with the App Router
* [`@tanstack/react-query`](https://tanstack.com/query/latest/docs/framework/react/overview) - fetches and caches API data
* [`nuqs`](https://nuqs.dev/) - manages typed URL search parameters
* [`@playwright/test`](https://playwright.dev/) - component, end-to-end and visual tests
* [`@mui/material`](https://mui.com/) / [`@mui/icons-material`](https://mui.com/components/material-icons/) - a collection of React components and icons that allows us not to reinvent the wheel by writing our own buttons, inputs and other components
* [`sonner`](https://sonner.emilkowal.ski/) - displays notifications through [NotificationsService](./services/NotificationsService.ts)
* [`@sentry/nextjs`](https://docs.sentry.io/platforms/javascript/guides/nextjs/) - [logging and error reporting](#logging-with-sentry)
* [`clsx`](https://github.com/lukeed/clsx) - package that simplifies conditional class assignment to HTML elements / React components

### Additional packages

Add these only when the application needs them.

* [`@enterwell/react-form-validation`](https://github.com/Enterwell/react-form-validation) - form validation
* [`@enterwell/enum-helper`](https://github.com/Enterwell/js-enum-helper) - enum utilities
* [`@mui/lab`](https://mui.com/material-ui/about-the-lab/) - experimental MUI components
* [`@mui/x-date-pickers`](https://mui.com/x/react-date-pickers/) - date and time inputs
* [`i18next`](https://www.i18next.com/) and [`react-i18next`](https://react.i18next.com/) - internationalization

Use `Intl.DateTimeFormat` for localized date and time formatting. For date arithmetic, consider [`date-fns`](https://date-fns.org/).

## Dependency updates with Renovate

We use [Renovate](https://docs.renovatebot.com/) to keep npm packages and GitHub Actions up to date. Renovate opens pull requests against `main` and updates `pnpm-lock.yaml` when package versions change. [`renovate.json`](renovate.json) limits routine updates to six new pull requests per hour and enables the Dependency Dashboard, where you can review pending updates.

If a Renovate app or service already manages your repository, skip both examples. Otherwise, choose one setup below. Both examples schedule a daily check at 03:15 UTC. If you use a different default branch, replace `main` in the `baseBranchPatterns` array in `renovate.json` and in the Azure schedule if applicable.

### Configure Renovate using GitHub Actions

Create a fine-grained personal access token for a bot account. Limit it to your repository and grant [Renovate's required permissions](https://docs.renovatebot.com/modules/platform/github/#running-using-a-fine-grained-token), including write access to workflows so Renovate can update GitHub Actions. Save the token as a repository secret named `RENOVATE_TOKEN` under **Settings → Secrets and variables → Actions**.

Add `.github/workflows/renovate.yml` to the default branch.

```yaml
name: Renovate
on:
  workflow_dispatch:
  schedule:
    - cron: '15 3 * * *'

permissions: {}
jobs:
  renovate:
    runs-on: ubuntu-latest
    steps:
      - uses: renovatebot/github-action@v48.0.2
        with:
          token: ${{ secrets.RENOVATE_TOKEN }}
          renovate-version: '45.39.0'
        env:
          RENOVATE_REPOSITORIES: ${{ github.repository }}
```

Select **Actions → Renovate → Run workflow** to test the setup. Look for the **Dependency Dashboard** in the repository's issues.

### Configure Renovate using Azure DevOps Pipelines

In Azure Repos, grant the pipeline's Build Service identity the [repository permissions Renovate needs](https://docs.renovatebot.com/modules/platform/azure/#using-a-single-pipeline-to-update-multiple-repositories) (`Read`, `Create branch`, `Contribute` and `Contribute to pull requests`). Give it `View project-level information` in the project and permission to view and edit work items in the project's area path for the Dependency Dashboard.

Save the following as `azure-pipelines-renovate.yml` in the repository root. The pipeline uses the job's access token and checks for updates even when there have been no commits.

```yaml
trigger: none
schedules:
  - cron: '15 3 * * *'
    branches:
      include: [main]
    always: true

pool:
  vmImage: ubuntu-latest

steps:
  - bash: |
      docker run --rm -e RENOVATE_TOKEN -e RENOVATE_PLATFORM \
        -e RENOVATE_ENDPOINT -e RENOVATE_REPOSITORIES \
        ghcr.io/renovatebot/renovate:45.39.0
    env:
      RENOVATE_TOKEN: $(System.AccessToken)
      RENOVATE_PLATFORM: azure
      RENOVATE_ENDPOINT: $(System.CollectionUri)
      RENOVATE_REPOSITORIES: $(System.TeamProject)/$(Build.Repository.Name)
```

In **Pipelines → New pipeline**, select **Azure Repos Git**, choose your repository and select **Existing Azure Pipelines YAML file**. Choose `azure-pipelines-renovate.yml`, run the pipeline and check **Boards → Work Items** for the **Dependency Dashboard**.

## Storybook screenshots

With Chromium installed, run `pnpm stories-check`. The [test](tests/stories/screenshots.spec.ts) reads the built Storybook index and compares each story with its approved PNG. For an intentional change, use `pnpm stories-update` and review the changes as described in [Testing](#testing). Use `pnpm feature:remove storycap` to remove only Storybook screenshot testing.

## Launching the application

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server at [localhost:3000](http://localhost:3000). |
| `pnpm lint` | Check code style, imports and accessibility rules. |
| `pnpm typecheck` | Generate Next.js route types and run strict TypeScript checks. |
| `pnpm build` | Create the production build. |
| `pnpm start` | Serve the production build at [localhost:3000](http://localhost:3000). |

The `tsc` executable comes from TypeScript 7, installed as `typescript7`. The `typescript` alias provides the TypeScript 6 compiler API for Storybook and ESLint.

For static hosting, run the export command.

```bash
pnpm export
```

This command generates an `out` directory in the project root. The static export fetches the Pokémon list from `NEXT_PUBLIC_API_URL` to generate detail pages for all available IDs. Use the example API configuration above or provide your own compatible endpoint. Only use this command if you don't need any of the [features](https://nextjs.org/docs/advanced-features/static-html-export#unsupported-features) requiring a `Node.js` server.

## Predeployment TODOs

Before deploying the application, make sure that all the tasks from the list below have been completed.

* Check image optimization in `next.config.js`
* Change application's name in the `package.json`
* Change application's metadata in the `app/layout.tsx` and several pages where the specific page titles are given
* Remove the example Pokémon routes, service and mocks when replacing the demo with your application
* Customize error pages
* Make sure that the correct API URL is available to the application through the `NEXT_PUBLIC_API_URL` environment variable (`https://localhost:5001/v1/` is the default)
