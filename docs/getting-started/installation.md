# Installation

## Requirements

- Node.js >= 18.0.0
- npm >= 10.5.0 or Yarn
- (Optional) Tizen SDK (Windows tizen CLI) if you plan to build for Tizen
- (Optional) webOS ares-cli if you plan to package for webOS

> The repo's `package.json` defines compatibility in the `engines` field.

## Install dependencies

Using npm:

```bash
npm install
```

Using Yarn:

```bash
yarn install
```

## Project specific notes

- This project uses Vite + TypeScript. The `build` step runs `tsc && vite build`.
- Environment variables are Vite-style (prefixed with `VITE_`). See `.env.example` in the repo and copy it to `.env`.
- Common env vars used by the app:
  - `VITE_API_BASE_URL` (API base)
  - `VITE_APPINSIGHTS_KEY` (Application Insights key)
  - `VITE_SIGNUP_HOST`, `VITE_VERIFY_URL`

## Optional platform tooling

- Tizen: install the Tizen SDK and add the CLI to PATH to use `tizen.bat` packaging scripts (Windows) present in `package.json`.
- webOS: install `ares-cli` to run the webOS packaging scripts (`npm run webOS`, `npm run webOSDebug`).

---

If you want, I can add a short script checklist for installing Tizen/webOS tooling on Windows.