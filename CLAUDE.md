# CLAUDE.md

Template repository for an npm package: TypeScript, tsup, Jest, ESLint, Changesets, GitHub Actions.
The package itself is a placeholder (`@your-scope/your-package`, version 0.0.0) and is never published
from here; users create a repo from the template and rename it (see README "Customize").

## Stack

- Node 26 for development (CI tests Node 24 and 26; `engines.node` is `>=24`). ESM package (`"type": "module"`).
- tsup builds ESM + CJS + `.d.ts` into `dist/`. Jest 30 with ts-jest and jsdom. ESLint 10 flat config
  (`eslint.config.ts`), Prettier (`.prettierrc.json`). TypeScript is aliased to `@typescript/typescript6`.

## Layout

- `src/index.ts`: main entrypoint (placeholder constant `TEMPLATE_PACKAGE_NAME`).
- `src/server.ts`: optional second entrypoint, published as `<pkg>/server`.
- `tests/`: `index.test.ts` plus `setupTests.ts` (jest-dom setup).
- `scripts/clean.ts`: removes build output (`npm run clean`).
- `.changeset/`: Changesets config. `.github/workflows/`: `ci.yml`, `release.yml`.

## Commands

```bash
npm ci
npm run lint        # eslint, --max-warnings=0
npm run typecheck   # tsc --noEmit
npm test            # jest (test:ci in CI, test:watch locally)
npm run build       # tsup
npm run changeset   # add a changeset for user-facing changes
```

CI order: lint, typecheck, test:ci, build.

## Conventions

- English only. Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`). Squash merge PRs.
- User-facing changes need a changeset.
- Releases: Release workflow opens a "version packages" PR on `main`; merging publishes to npm via
  trusted publishing (OIDC, provenance). No npm token is stored. Release is skipped while the package
  name is still the placeholder.
- Contributors using AI tools must understand and stand behind every line (see CONTRIBUTING.md).

## Gotchas

- Removing `src/server.ts` also requires dropping the `./server` export in `package.json` and the
  second config object in `tsup.config.ts`, otherwise the build fails.
- `tests/index.test.ts` asserts on the placeholder constant; replace it together with `src/index.ts`.
- The first npm publish must be manual (`npm publish --access public`) before a trusted publisher can be added.
- Placeholders to replace: `your-org`, `your-scope`, `YEAR`, `TODO` (package.json, `.changeset/config.json`, LICENSE, issue template).
