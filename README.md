# PM0 Monorepo

Monorepo using pnpm + Turborepo with two apps:
- `apps/mobile`: Expo (TypeScript)
- `apps/web`: Next.js (TypeScript, App Router)

This repo uses pnpm + Turborepo. PR #1 bootstrapped the workspace and added the Expo app. PR #2 adds the Next.js web app and CI.

## Phase 1 — Styling & DX baseline
Completed with tokens + shared UI + theming:
- `packages/tokens`: design tokens (colors, radii, space, fontSizes) with light/dark and `css/variables.css` for web.
- `packages/ui`: cross-platform primitives (`Screen`, `Text`, `Button`) consuming tokens, working on web (react-native-web) and mobile (Expo/NativeWind).
- Web imports `@pm0/tokens/css/variables.css` and demonstrates theme toggle via `data-theme`.
- Mobile uses the same primitives; NativeWind remains configured.

## Requirements
- Node.js 18+ (recommended 20 LTS)
- pnpm 8+

## Scripts (root)
- `pnpm dev` — run all apps in parallel via Turborepo
- `pnpm dev:mobile` — run the Expo app
- `pnpm dev:web` — run the Next.js app (added in PR #2)
- `pnpm build` — build all apps
- `pnpm lint` — lint all packages
- `pnpm typecheck` — TypeScript check all packages

## Expo Tunnel Note
If you need the device to connect over the internet, use the tunnel:
- Start: `pnpm dev:mobile`
- In the Expo CLI UI, switch connection to “tunnel”, or run `pnpm -C apps/mobile dev -- --tunnel`.

## Development
1. Install deps: `pnpm install`
2. Mobile: `pnpm dev:mobile`
3. Web: `pnpm dev:web`

## Web (Next.js)
- Typecheck: `pnpm -C apps/web typecheck`
- Lint: `pnpm -C apps/web lint`
- Build: `pnpm -C apps/web build`
If ports are busy, specify another port: `pnpm -C apps/web dev -- -p 3001`.

## TypeScript
Strict mode is enforced via `tsconfig.base.json`. Apps extend from it.

## Linting & Formatting
ESLint + Prettier configured at the repo root. Apps rely on the shared config.

## Environment Variables
Use `.env` files locally. See `.env.example` for placeholders. Do not commit secrets.
Per app examples:
- Mobile: `apps/mobile/.env.example`
- Web: `apps/web/.env.example`

## CI
GitHub Actions runs lint + typecheck and builds the web app on pull requests with pnpm and Turbo caching.
