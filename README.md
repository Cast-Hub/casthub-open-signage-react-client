## CastHub Player (Client)

Lightweight web player for digital signage. Runs in a modern browser and can be packaged for LG webOS and Samsung Tizen TVs.

### Features
- Device authorization via code + QR flow
- Pulls current presentation from an API and auto-refreshes
- Supports images, web iframes, and videos (YouTube config included)
- Network status indicator and simple loading UI

### Requirements
- Node.js >= 18, npm >= 10.5
- For packaging: LG webOS CLI (ares) and/or Samsung Tizen Studio CLI (optional)

### Setup
```
npm ci
```

Start dev server:
```
npm run dev
```

Production build:
```
npm run build
```

### Configuration
This app uses Vite env variables (exposed to the client). Create a `.env` based on `.env.example`:
- `VITE_API_BASE_URL` — API gateway base URL (e.g. https://api.cast-hub.com/api/v1)
- `VITE_SIGNUP_HOST` — Signup host for QR/links (e.g. https://signup.cast-hub.com)
- `VITE_VERIFY_URL` — Verification URL shown in UI
- `VITE_APPINSIGHTS_KEY` — Application Insights key (optional). If empty, telemetry is disabled

### Telemetry
Application Insights initializes only when `VITE_APPINSIGHTS_KEY` is set.

### Packaging: LG webOS
- Install LG webOS CLI (ares). Docs:
  - https://webostv.developer.lge.com/develop/tools/cli-installation
  - https://webostv.developer.lge.com/develop/tools/cli-dev-guide
- Package app:
```
npm run webOS
```
- Install to a device (example):
```
ares-setup-device --list
ares-install --device tv ./webOS/build/com.casthub.casthub_1.0.0_all.ipk
```

### Packaging: Samsung Tizen
- Install Tizen Studio CLI. Docs:
  - https://developer.samsung.com/smarttv/develop/specifications/web-engine-specifications.html
- Build + package (Windows, requires `tizen.bat` on PATH):
```
npm run tbuild
```
- Re-package from built `dist` (if needed):
```
npm run tsbuild
```
- Install to a device (example):
```
npm run tdeploy
```

### Notes
- Power BI embedded reports require Chromium 87+ (webOS 22+)
- All secrets must remain on the server. Client uses only public endpoints

### Contributing & Security
- See `CONTRIBUTING.md` for development guidelines
- See `SECURITY.md` for reporting vulnerabilities

### License
MIT — see `LICENSE`.

