# Studyroom

Studyroom is a static web/PWA quiz library for desktop, phones, and Android TV. It uses plain JavaScript and CSS; no build step is required.

## Run locally

From this directory:

```powershell
py -m http.server 4173
```

Then open <http://localhost:4173>.

## Handover and architecture

See [TECHNICAL_HANDOVER.md](TECHNICAL_HANDOVER.md) for the app structure, data flow, local storage, cloud integrations, import format, deployment, and known limitations.

Production site: <https://studyroom-offline.vercel.app>

The app shell is deployed to Vercel. Public exam catalog JSON/images are served separately from Cloudflare Pages, configured in `catalog-source.json`.
