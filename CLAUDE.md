# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

pnpm workspace (`apps/*`) with two independent apps. There is no shared package, and neither app imports from the other. `api` still contains mostly starter template code; `web` has the login page.

- `apps/web`: the **frontend**. Client-side SPA, Vite 8 + React 19, Tailwind CSS 4.
- `apps/api`: the **backend**, serving a REST API through Route Handlers. Next.js 16 App Router (Turbopack) + React 19, Tailwind CSS 4.

## Commands

Run from the repo root, with pnpm only (the app READMEs mention npm/yarn/bun; ignore that).

| Task | Both apps | Web only | API only |
| --- | --- | --- | --- |
| Dev server | `pnpm dev` | `pnpm dev:web` | `pnpm dev:api` |
| Build (includes type-check) | `pnpm build` | `pnpm build:web` | `pnpm build:api` |
| Lint | `pnpm lint` | `pnpm lint:web` | `pnpm lint:api` |
| Test | `pnpm test` | `pnpm test:web` | n/a |
| Serve the build | n/a | `pnpm preview:web` | `pnpm start:api` |

`pnpm web <args>` and `pnpm api <args>` are shortcuts for `pnpm --filter <app>`, e.g. `pnpm web add <pkg>` or `pnpm api exec eslint app/page.tsx`. Add app dependencies this way, not to the root `package.json`.

`web` tests run on Vitest with jsdom and Testing Library; `api` has no test runner.

- Single file: `pnpm web test src/pages/LoginPage.test.tsx`
- Single test by name: `pnpm web test -t "envia os dados preenchidos"`
- Watch mode: `pnpm web test:watch`

Vitest globals are off, so import `test`, `expect` etc. from `vitest`. `src/test/setup.ts` registers the jest-dom matchers and the cleanup after each test.

## Differences between the apps

The toolchains differ, so don't carry configuration or conventions from one app to the other:

- **Linting**: `web` uses Oxlint (`.oxlintrc.json`); `api` uses ESLint flat config (`eslint.config.mjs`).
- **TypeScript**: each app pins its own major version (7 in `web`, 5 in `api`). `web` also sets `verbatimModuleSyntax` (use `import type`), `erasableSyntaxOnly` (no enums or parameter properties) and `noUnusedLocals`/`noUnusedParameters`, so violations fail its build.
- **Imports**: `@/*` maps to the app root in `api` only.
- **Styling**: both apps use Tailwind 4 with no `tailwind.config`; theme tokens live in an `@theme inline` block, in `src/index.css` (`web`) and `app/globals.css` (`api`). Tailwind runs through the Vite plugin in `web` and a Turbopack loader rule in `next.config.ts` in `api`, not PostCSS.

## Frontend rules (`web`)

- **Atomic Design**: organize components under `src/components/` as `atoms/`, `molecules/`, `organisms/` and `templates/`, with `pages/` in `src/pages/`. A component may only import from levels below its own. Keep data fetching and business state in pages, and pass data down through props.
- **Tailwind**: style with Tailwind utilities; don't add new per-component CSS files. Define design tokens (colors, fonts, spacing) in the Tailwind theme instead of repeating arbitrary values.
- **Tests**: every component, at every level, needs a test covering its essential use: what it renders from its main props and how it responds to its main interaction. Keep it next to the component (`Button.tsx`, `Button.test.tsx`). Test behavior visible to the user, not implementation details. A component without a test is not done.

## Backend rules (`api`)

Endpoints live in `app/api/**/route.ts` and must follow REST principles:

- **Resources**: URIs name resources with plural nouns, never verbs (`/api/posts/{id}/comments`, not `/api/getComments`). Nest only to express ownership.
- **Methods**: `GET` reads and has no side effects; `POST` creates; `PUT` replaces; `PATCH` updates partially; `DELETE` removes. `GET`, `PUT` and `DELETE` must be idempotent.
- **Status codes**: `200` success, `201` with a `Location` header on creation, `204` with no body, `400` malformed request, `401` unauthenticated, `403` forbidden, `404` not found, `405` method not supported, `409` conflict, `422` failed validation, `500` unexpected error. Never return `200` with an error in the body.
- **Stateless**: each request carries everything needed to process it, including credentials. Keep no client session state in server memory.
- **Representations**: use JSON with the correct `Content-Type`, and one consistent error format across all endpoints. Don't expose internal or database structures directly.
- **Collections**: filter, sort and paginate through query parameters.
- **Caching**: responses state whether they are cacheable (`Cache-Control`, plus `ETag` where useful).
- **Uniform interface**: include links to related resources and available actions (HATEOAS) in representations.

## Git

Use [Conventional Commits](https://www.conventionalcommits.org) for both apps: `<type>(<scope>): <description>`.

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Scope: `web` or `api`; omit it for changes to the workspace as a whole.
- Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer.
- Write descriptions in Portuguese, matching the existing history (`chore: cria workspace pnpm com apps React (Vite) e Next.js`).

## Next.js app

Read `apps/api/AGENTS.md` before changing this app. Its key rule: this Next.js version has breaking changes, so consult the relevant guide in `apps/api/node_modules/next/dist/docs/` before writing code. `next dev` regenerates the marked blocks in that file, so don't remove them.

`next.config.ts` enables two flags that affect how routes are written:

- `cacheComponents`: data fetching is dynamic by default and caching is opt-in through `use cache` (with `cacheLife`/`cacheTag`). The `runtime` route segment config is not supported. Component state is preserved across client-side navigation (via React `<Activity>`) instead of being unmounted.
- `partialPrefetching`: links prefetch only a per-route App Shell; use `<Link prefetch={true}>` to fetch more. It requires `cacheComponents`.
