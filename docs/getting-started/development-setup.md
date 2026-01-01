# Development Setup

## Local development

1. Install deps: `npm install`
2. Copy `.env.example` to `.env` and set values (e.g., `VITE_API_BASE_URL`).
3. Run dev server:

```bash
npm run dev
```

4. Lint, test and type-check while developing:

```bash
npm run lint
npm run ttest
# Type check is part of `npm run build`, but you can run `npx tsc --noEmit` for a quick check
```

## Debugging tips

- The app exposes Vite env vars via `import.meta.env` (e.g. `import.meta.env.VITE_API_BASE_URL`).
- Service worker registration logic lives in `src/serviceWorker.js` — it only registers in production builds.
- Application Insights key is read from `VITE_APPINSIGHTS_KEY` in `src/insights/appInsights.ts`.

## Device platform packaging (optional)

- Tizen:
  - Build production bundle: `npm run build`
  - Prepare Tizen package (Windows): `npm run tbuild` or `npm run tsbuild`
  - Deploy: `npm run tdeploy` (requires Tizen CLI installed and configured)

- webOS:
  - Package: `npm run webOS` or `npm run webOSDebug` (requires `ares-cli`)

## Recommended editor setup

- Enable TypeScript and ESLint support in the editor (VS Code: install `ESLint` extension, TypeScript is built-in).
- Optional: enable format-on-save and Prettier if you use it in the project.

---

If you'd like, I can add a troubleshooting section for common errors (env, TypeScript issues, tizen packaging failures).