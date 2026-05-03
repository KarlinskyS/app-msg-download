# fe-fsd-starter

Fast, opinionated frontend starter for MVPs: React 19 + Vite + TS, FSD architecture, strong DX, and strict quality rules. Built to scale from prototype to production without rewriting the foundations.

## Why this starter

- Ship fast, keep control: strict boundaries (FSD + public API) avoid spaghetti.
- Predictable quality: enforced i18n, testing pyramid, and CI-ready scripts.
- MVP-friendly: UI first, business logic stays on backend (REST-first).

## Tech stack

- React 19, TypeScript, Vite
- TanStack Query + Router
- React Hook Form
- Zustand (local state stores)
- MUI (theme via design tokens)
- MSW for API mocks in dev
- Vitest + React Testing Library + Playwright

## Quick start

```bash
npm install
npm run dev
```

App runs on Vite dev server. Use `npm run preview` for production build preview.

## Environment

Create `.env.development`:

```env
VITE_API_URL=/
VITE_APP_TITLE=FE_STARTER
```

This ensures requests match MSW handlers on the same origin.

## Scripts (DX)

- `npm run dev` — dev server
- `npm run build` — typecheck + production build
- `npm run lint` — eslint
- `npm run preview` — production preview
- `npm run test:unit` — unit tests (Vitest)
- `npm run test:unit:watch` — unit tests in watch mode
- `npm run test:i18n` — i18n keys check
- `npm run test:e2e` — Playwright e2e
- `npm run test:e2e:ui` — Playwright UI mode
- `npm run test:bundle` — bundle budget check
- `npm run test:all` — unit + e2e

## Architecture (FSD)

Layers (only top-down dependencies):

- app → pages → widgets → features → entities → shared

Rules:

- Only public API imports between layers/slices (`index.ts` only).
- No deep imports into other slices.
- DTO -> VM mapping lives in `model`/`lib`, never in UI.
- Business logic stays on backend; FE does only safe UI transforms.

## Data and API

- All endpoints and DTO contracts live in `@shared/api`.
- Requests use `useHttpClientContext` and are defined in `useX` hooks.
- Query/mutation keys come from `shared/config/api`.
- Queries define `staleTime` + `gcTime` and explicit invalidation rules.

## i18n

- No plain strings in UI. Always `t('key')`.
- Add keys to all locales under `src/shared/config/i18n/locales/*`.
- Run `npm run test:i18n` to detect missing/unused keys.

## MSW (dev)

- All API requests must be mocked in dev.
- Handlers live in `shared/config/msw`, helpers in `shared/lib/msw`.
- Unhandled requests are errors (onUnhandledRequest = 'error').

## QA and testing

- Unit tests for mappers/utils and model/lib changes.
- Integration tests for complex UI composition.
- E2E for critical user flows (minimal but essential).
- Prefer role/label selectors; use `data-testid` only when needed.

## Performance Budget

- Route-level splitting is enabled via TanStack Router + Vite.
- Vendor manual chunks are configured in `vite.config.ts`.
- Bundle budget is enforced with `npm run test:bundle` (largest JS chunk + total JS size).

## Contributing

See `CONTRIBUTING.md` for architecture rules, quality gates, and review checklist.

## Roadmap (fill as MVP grows)

- Features overview
- Domain entities and contracts
- Key user flows and navigation map
- DX/QA checklist and release process

## License

MIT (update if needed)
