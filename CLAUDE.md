# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project purpose

A personal learning repository for browser test automation with Playwright (TypeScript), with Cypress mentioned as a future/parallel target. Code includes exercises, challenges, and small demos, not a production test suite — expect some tests to hardcode credentials for training sites and to be intentionally simple or in-progress. Some comments in the code are in Czech.

## Commands

There are no `npm run` scripts defined in `package.json`; use the Playwright and ESLint CLIs directly.

```bash
# Run all tests (all three browser projects: chromium, firefox, webkit)
npx playwright test

# Run a single test file
npx playwright test tests/learning/faker/random_data_generation.spec.ts

# Run a single test by name
npx playwright test -g "Test Page Objects"

# Run only against one browser project
npx playwright test --project=chromium

# Run in headed / debug mode
npx playwright test --headed
npx playwright test --debug

# View the last HTML report
npx playwright show-report

# Lint
npx eslint .

# Type-check (no emit)
npx tsc --noEmit
```

Playwright browsers must be installed once via `npx playwright install`.

## Architecture

- `tests/` — all Playwright specs, organized by purpose rather than by feature:
  - `tests/learning/` — guided exercises following along with tutorials (`first-scripts`, `faker`, `pmtool`).
  - `tests/exercises/` — self-authored practice exercises.
  - `tests/challenges/` — harder, less-scaffolded tasks against external practice sites (e.g. automationteststore.com).
  - `tests/example.spec.ts` — the default Playwright starter test.
- `src/page-objects/` — Page Object Model classes, one subfolder per target site/app (e.g. `pmtool/`). Tests import these directly via relative paths (`.ts` extensions included in imports, matching `allowImportingTsExtensions` in `tsconfig.json`).
- `playwright.config.ts` — `testDir: './tests'`, runs against chromium/firefox/webkit projects, HTML reporter, trace on first retry. No `baseURL` or `webServer` configured — tests navigate to full URLs directly (mostly `https://tredgate.com/pmtool/`, a training PM tool app).

### Page Object conventions (see `src/page-objects/pmtool/login_page.ts`)

- Locators are declared as `private readonly Locator` fields, initialized in the constructor.
- Methods are layered: atomic single-step methods (e.g. `typeUsername`, `clickLogin`) plus composed convenience methods (e.g. `login`) that chain them.
- Test data (usernames, passwords, etc.) is always passed as method parameters — never hardcoded inside page object methods.
- Use atomic methods when the test is specifically exercising that step; use composed methods for setup/preconditions in tests that aren't testing that flow.

## TypeScript/ESLint notes

- `tsconfig.json` targets ES2020, `strict: true`, module resolution `bundler`, and includes only `src` and `tests`.
- ESLint config (`eslint.config.mjs`) extends `@eslint/js` recommended, `typescript-eslint` **strict** rules, and disables rules that conflict with Prettier. Ignores `node_modules`, `playwright-report`, `test-results`, `dist`, `build`.

## CI

`.github/workflows/playwright.yml` runs on push/PR to `main`/`master`: installs deps via `npm ci`, installs browsers with `npx playwright install --with-deps`, runs `npx playwright test`, and uploads the `playwright-report/` artifact.
