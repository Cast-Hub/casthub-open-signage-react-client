# Quick Start

## 1) Clone the repo

```bash
git clone <repo-url>
cd casthub-open-signage-react-client
```

## 2) Install dependencies

```bash
npm install
# or
# yarn install
```

## 3) Copy env file

```bash
cp .env.example .env
# Edit `.env` to set `VITE_API_BASE_URL`, etc.
```

## 4) Start the dev server

```bash
npm run dev
```

Open `http://localhost:5173` (default Vite port) and you should see the app.

## Useful commands

- `npm run dev` — start Vite dev server
- `npm run build` — run TypeScript compile and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run ttest` — run tests (vite test)

## Project layout (short)

- `src/` — source code (React + TypeScript)
- `public/` — static assets
- `tizen/` — Tizen packaging config
- `webOS/` — webOS packaging config

---

Let me know if you want an example `.env` filled with placeholder values for getting started quickly.