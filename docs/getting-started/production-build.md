# Production Build & Deployment

## Build for production

```bash
npm run build
```

This runs `tsc` (TypeScript compile) and `vite build`.

## Preview the build locally

```bash
npm run preview
```

## Optimizations & notes

- `vite build` produces an optimized bundle (JS minification, CSS code-splitting, hash filenames).
- Legacy browser support is enabled via `@vitejs/plugin-legacy` if included in `vite.config.ts`.
- Check `browserslist` in `package.json` to control target browsers.

## Service worker & PWA

- Service worker registration is implemented in `src/serviceWorker.js` and only registers in production mode.
- Ensure PWA-related files (manifest in `public/manifest.json`) are present if you rely on offline behavior.

## Deployment

- Static host: upload the `dist/` folder to your static hosting provider (Azure Static Web Apps, Netlify, Vercel, AWS S3 + CloudFront, etc.).
- This repo includes `staticwebapp.config.json` that helps configure Azure Static Web Apps if you deploy there.

Example (Azure Static Web Apps CLI / GitHub Actions):

- CI should run:
  - `npm ci`
  - `npm run build`
  - deploy `dist/` contents to the site

## Platform packaging

- Tizen: after `npm run build` run `npm run tbuild` (Windows `tizen.bat`) to create `.wgt` artifacts; use `npm run tdeploy` to install the package to a device.
- webOS: run `npm run webOS` or `npm run webOSDebug` to create a webOS package (requires `ares-cli`).

---

If you want, I can add a short CI example (GitHub Actions) that builds and deploys `dist/` to Azure Static Web Apps or Netlify.