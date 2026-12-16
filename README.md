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
  <p>Enterwell's template for web apps based on the React and Next.js.</p>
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
    <a href="https://reactjs.org/" target="_blank">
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

This document represents the official React starter documentation. React starter was created due to the desire to unify all React projects that we will develop in the future. This document will therefore explain and list out the following conclusions that the Enterwell elders agreed on after several multi-hour meetings:

* application architecture
* organization of the project files and folders
* recommendation of npm packages that have proven useful in the past

If any doubts remain after reading this document, feel free to contact us via [GH Issues](https://github.com/Enterwell/react-starter/issues).

## Table of contents

* [Quick start](#quick-start)
  * [Mocking the API locally](#mocking-the-api-locally)
  * [Logging with Sentry](#logging-with-sentry)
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

Now you can setup the application without any hassle using the following command

```bash
pnpm create next-app -e https://github.com/Enterwell/react-starter
```

From the project directory, create a local configuration and install the browsers used by Playwright.

```bash
cp .env.local.example .env.local
pnpm exec playwright install --with-deps
```

And success, you are ready to rumble!

Once in the project directory, you can start the `development` version of the application using the command

```bash
pnpm dev
```

For documentation on running the application in other modes, see ['Launching the application' section](#launching-the-application).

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

[React](https://reactjs.org/) is one of many JavaScript libraries and frameworks that aim to make building user interfaces easier. React is Facebook's project, which ensures a certain certainty that this is not just another buzzword technology that will be forgotten in a month. Why was React chosen for application development, and not, say, Vue or Angular, I do not know, but since it turned out to be quite easy and fast to develop applications with it, there was no need to change.

[Next.js](https://nextjs.org/) is one of React frameworks that we relatively recently decided to use together with React. Its use makes it easier to configure projects (without having to mess around with [webpack](https://webpack.js.org/)), provides support for pre-rendering pages, and more.

## Project structure

The React starter's root contains all the configuration files of the tools used during the development and build of the application, as well as folders with different aspects of the application.

### Project root files

* `eslint.config.mjs` - defines [ESLint](https://eslint.org/) rules and ignored files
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
* `.stories-approved` - a place where images of all of the defined `Storybook` stories are stored
* `.playwright-approved` - a place where all Playwright screenshots are stored
* `app` - a folder which Next.js uses for its [file-system based app router](https://nextjs.org/docs/app/building-your-application/routing#roles-of-folders-and-files)
* `components` - shared UI components used across pages
* `config` - a place where the various configuration files, used by the application itself, are stored (e.g. internationalization configuration, MUI themes, Next.js fonts or something else)
* `playwright` - a place where Playwright related files are stored
* `helpers` - a place where all the helpers that exist within the application are stored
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

We use [Storybook](https://storybook.js.org/docs/react/get-started/introduction) to develop shared components and pages in isolation. For example, the stories in `app/error.stories.tsx` and `app/not-found.stories.tsx` let us preview the error pages without triggering an error in the application.

In order to add new component to `Storybook` it is necessary to define a [story](https://storybook.js.org/docs/react/get-started/whats-a-story) file within the same folder as the component file, which can be identified by the `.stories.tsx` extension. You can read up on how to write a story [here](https://storybook.js.org/docs/react/writing-stories/introduction#how-to-write-stories).

Starting the `Storybook` UI interface is done with the command

```bash
pnpm storybook
```

This command will start `Storybook` locally and output the address at which the process is running. Depending on your system configuration, the address will automatically be opened in a new browser tab.

If you don't plan to use Storybook you can remove it using `pnpm feature:remove storybook`. This also removes the Storybook screenshot checks.

## Styles

Keep `.module.scss` files next to their page or component. For example, a page imports its styles from `./page.module.scss`. Put global styles and shared colors in `styles`.

## Naming

Naming is something that always provokes controversy because most of us have some style of our own that we prefer. Even while negotiating this React starter there were such problems, and everyone was wanting to have it their own way. It was difficult and the creators of React were not very helpful as there is no official convention. Observing other React projects, we came to the decisions described below.

### Naming folders

* When naming folders in the root folder, `kebab-case` is used (all words are written in lower case and are separated by a hyphen)
* When naming folders in subfolders, `PascalCase` is used (all words are capitalized and are not separated from each other)
* Exceptions to the previous rules are subfolders of `app` and `public` folders which are also written with `kebab-case`

### Naming files

* Configuration files in the root folder are not subject to any rules but are written in the form required by the tools that use them
* All files in `app` and `styles` folders are written with `kebab-case`
* All files that represent React components and files from which a class or more functions are `exported` are written with `PascalCase`
* Files from which a class instance or an object is `exported` are written in `camelCase` (the first word is written in lower case, the rest in uppercase and they are not separated from each other)
* Files of "local" styles are written with `PascalCase` with extension `.module.scss`
* Files from the `public` folder are not subject to any rules

## Testing

By writing tests we achieve automated checks that everything in the application is working properly. Automated tests are useful because you don't have to manually test all the functionalities every time something changes in the application. All of our tests are written inside the `tests` folder in the project root.

We have selected both [Jest](https://jestjs.io/) and [Playwright](https://playwright.dev/) as the most suitable libraries for testing the application. When we talk about application testing, we can divide all tests into three different logical levels.

If you don't plan to use testing that is configured as a part of this starter - use `pnpm feature:remove playwright jest` to remove everything related to these tests.

### Unit testing

Unit testing is different from other testing methods because it consists of testing isolated parts of the source code, testing the code and logic. We use them in the application to test `services` and `helpers` or any other JavaScript code when there is some advanced logic. We will never use unit tests, or any other testing method, for testing third-party code directly, because if we depend on a certain package, we must be able to assume that it will work properly.

Unit tests are written inside the `tests/unit` folder. There is only 1 unit test currently written in the application. It can be recognized by the `spec.js` extension. `LocalStorageService.spec.js` is testing the corresponding `LocalStorageService.js` service.

Unit tests can be run directly from the command line using the command

```bash
pnpm test:unit
```

### Component testing

Component testing is conceptually the same as unit testing, except that instead of functions, we test components. We want to write these tests because the number of components can very easily reach a large number. Now, after each change in the source code, it becomes almost impossible to check all of their states to see if they still behave as expected.

Component tests live in `tests/component`. Register components in `playwright/index.tsx` and use Playwright’s `mount` fixture with the component name and props. Playwright starts the test gallery with Vite.

Component tests can be run directly from the command line using the command

```bash
pnpm test:component
```

or a UI can be opened through which they can be manually run. The UI is opened by using the command

```bash
pnpm test:component-open
```

### E2E (end-to-end) testing

E2E or end-to-end tests are used to verify that the application is working as a whole. They confirm big features and even entire pages. Most often, they "survive" refactoring because, despite refactoring, application still needs to work as expected. They represent how users use the application and give us the most confidence that the application is working properly.

End-to-end tests for the App Router pages live in `tests/integration` and use the `.spec.ts` extension.

End-to-end tests can be run directly from the command line using the command

```bash
pnpm test:e2e
```

or a UI can be opened through which they can be manually run. The UI is opened by using the command

```bash
pnpm test:e2e-open
```

Various different commands were shown that can run each testing method separately from each other. This can be useful if we want to focus on one type of tests without running others. But we can also run all of the tests at once by using the command

```bash
pnpm test
```

In end-to-end tests, we can use `Playwright`'s handy [screenshot](https://playwright.dev/docs/screenshots) command. Using this command we can generate a screenshot of the application under test at any desired moment. This can make it easier for us to review PRs and all future changes.

The command accepts many parameters for image format, clip area, quality, etc.

We have defined our own `screenshot` function that wrapps the `Playwright's` in the `playwright/helpers/PlaywrightHelpers.ts` module. The reasoning behind the wrapper was to normalize the directory that will contain the screenshots so we can use it later in our CI (*continuous integration*) pipeline. Our wrapper stores the screenshots in the root `.playwright-pending` directory following the hierarchy:

```
.playwright-pending
├── <test_file_name>
│   ├── <screenshot_name>-<browser_name>.png
│   └── ...
...
```

An example of calling the screenshot command:

```bash
...
test('shows the Pokemons data', async ({ page, browserName }) => {
    await screenshot(page, browserName, __filename, 'pokemonList');
});
...
```

We have also defined the following script within `project.json`

```bash
pnpm e2e-check
```

which runs our custom logic contained in the `ScreenshotsCompare` helper.

The `.github/workflows/CI.yml` workflow runs this script on PRs targeting `main` and `feature/**`. For branches in the same repository it commits screenshot changes to the PR branch.

This gives us an easy way to get a visual comparison of the tests that have changed when reviewing the PRs.

#### Interactive testing using the Playwright's test generator

By using `Playwright` as our end-to-end testing tool we have been given an option to extend existing or create new tests entirely by [clicking and recording interactions against the running application](https://playwright.dev/docs/codegen).

## Packages

By looking at `package.json` you can get an idea of some of the packages used. The React starter includes only the basic packages that we think will always be used in the application, but there is also a whole set of other packages that are used as needed.

One of the questions that come up when adding packages is whether they should be added as `dependencies` or as `devDependencies`. The limit is blurry, but let's say that only the packages without which the application can not work on production should be added as `dependencies`, while `devDependencies` should only include packages used during development. You don't need to worry so much about it, because the applications we develop will work properly regardless of that.

### Default packages

The following are packages that have been added to the project by default and will most likely be used in the application. If it turns out that there is no need for some of them, they can be removed freely. Note: packages that are tools to help the development and the build of the application (`babel`, `eslint`, `next`, etc.) are not described.

* [`react`](https://reactjs.org/) / [`react-dom`](https://reactjs.org/docs/react-dom.html) - library which role has already been described and which name is in the name of the starter, which implies that it is impossible not to use
* [`@tanstack/react-query`](https://tanstack.com/query/latest/docs/framework/react/overview) - fetches and caches API data
* [`nuqs`](https://nuqs.dev/) - manages typed URL search parameters
* [`playwright`](https://playwright.dev/) - library that allows you to write tests for the application
* [`@mui/material`](https://mui.com/) / [`@mui/icons-material`](https://mui.com/components/material-icons/) - a collection of React components and icons that allows us not to reinvent the wheel by writing our own buttons, inputs and other components
* [`sonner`](https://sonner.emilkowal.ski/) - displays notifications through [NotificationsService](./services/NotificationsService.ts)
* [`@sentry/nextjs`](https://docs.sentry.io/platforms/javascript/guides/nextjs/) - [logging and error reporting](#logging-with-sentry)
* [`clsx`](https://github.com/lukeed/clsx) - package that simplifies conditional class assignment to HTML elements / React components

### Additional packages

Since the goal of this starter is not to bloat or overload it with all the possible packages that could be used, many of them will need to be added as needed. The following is a list of packages that are recommended for use if the described functionality of the application provided by that package is needed.

If none of the following packages meet your wishes and demands, you need to add a new one of your choice. [npm](https://www.npmjs.com/) is a place where you can find packages for everything.

* [`@enterwell/react-form-validation`](https://github.com/Enterwell/react-form-validation) - our own, "homemade" package for working with React forms that primarily allows for their easy validation
* [`@enterwell/enum-helper`](https://github.com/Enterwell/js-enum-helper) - another "homemade" package that makes it easier to work with enums
* [`@mui/lab`](https://mui.com/components/about-the-lab/) - an additional collection of MUI components that have not yet become an integral part of the core collection
* [`@material-ui/pickers`](https://material-ui-pickers.dev/) - a collection of time and date picker components also developed by the MUI (formerly known as Material-UI) team
* [`i18next`](https://www.i18next.com/) / [`react-i18next`](https://react.i18next.com/) - framework for internalization of applications with minimal overhead
* [`moment`](https://momentjs.com/) - library that makes it easier to work with dates and times

## Dependency updates with Renovate

We use [Renovate](https://docs.renovatebot.com/) to keep npm packages and GitHub Actions up to date. Renovate opens pull requests against `main` and updates `pnpm-lock.yaml` when package versions change. [`renovate.json`](renovate.json) limits routine updates to six new pull requests per hour and enables the Dependency Dashboard, where you can review pending updates.

If a Renovate app or service already manages your repository, skip both examples. Otherwise, choose one setup below. Both examples schedule a daily check at 03:15 UTC. If you use a different default branch, replace `main` in `renovate.json` and in the Azure schedule if applicable.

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

Run the screenshot check with Chromium installed.

```bash
pnpm stories-check
```

The check builds Storybook, reads its story index and captures each story with Playwright. It compares the PNGs in `.stories-pending` with `.stories-approved` and updates the approved files. Review those changes in the PR. To remove just this check, use `pnpm feature:remove storycap`.

## Launching the application

There are several commands with which you can launch the application and it all depends on whether you want it to run in `development` or `production` mode.

Starting the application in `development` mode is done with the command

```bash
pnpm dev
```

Run `pnpm lint` and `pnpm typecheck` to check the source. The `tsc` executable comes from TypeScript 7, installed as `typescript7`. The `typescript` alias provides the TypeScript 6 compiler API for Storybook and ESLint.

When application development is complete, the application needs to be `built`. `Building` the application is done using the command

```bash
pnpm build
```

When you have successfully `built` your application, you can start the `production` version using the command

```bash
pnpm start
```

Whether running in `development` or `production` mode, application is available at [http://localhost:3000](http://localhost:3000).

</br>

Exporting your application to static HTML, which can then be run standalone without the need of a `Node.js` server is done using the command

```bash
pnpm export
```

This command generates an `out` directory in the project root. The static export fetches the Pokémon list from `NEXT_PUBLIC_API_URL` to generate detail pages for all available IDs. Use the example API configuration above or provide your own compatible endpoint. Only use this command if you don't need any of the [features](https://nextjs.org/docs/advanced-features/static-html-export#unsupported-features) requiring a `Node.js` server.

## Predeployment TODOs

Before deploying the application, make sure that all the tasks from the list below have been completed.

* Check image optimization in `next.config.js`
* Change application's name in the `package.json`
* Change application's metadata in the `app/layout.jsx` and several pages where the specific page titles are given
* Remove the example Pokémon routes, service and mocks when replacing the demo with your application
* Remove all `TODO_delete_this_later` files and empty folders
* Customize error pages
* Make sure that the correct API URL is available to the application through the `NEXT_PUBLIC_API_URL` environmental variable (`https://localhost:5001/v1/` is the default)
