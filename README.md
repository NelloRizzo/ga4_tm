# GA4 + GTM React Demo

This is a small React + TypeScript demo that lets you:
- Configure GA4 Measurement ID and GTM Container ID in the app (saved to localStorage)
- Inject GTM and gtag.js dynamically
- Fire *open* and *closed* funnels (events)
- Build and push custom tags/events to `dataLayer` (GTM) and to `gtag` (GA4)

## Install

```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages

This project uses `vite`. To publish to GitHub Pages:

1. Set the `homepage` or update the `package.json` to include your URL, for example:
   {
     "homepage": "https://<your-github-username>.github.io/<your-repo-name>"
   }
2. Install `gh-pages` (already in devDependencies) and run:
```bash
npm run build
npm run deploy
```

_NOTE_: Replace `<your-github-username>` and `<your-repo-name>` with your values.

## How it works

- The app injects the GTM and gtag scripts when you save the IDs in the Settings panel.
- `Custom Tag Builder` pushes objects to `window.dataLayer` (so GTM can pick them up) and calls `gtag('event', ...)` for GA4 simultanously.
- `Funnels` demonstrates an *open* funnel (events fired in any order) and a *closed* funnel that requires sequential steps to be completed.

## Notes & Safety

- This is a demo. For production use review consent management, cookie settings, and ensure compliance with privacy laws (GDPR, CCPA).
- Replace any hardcoded values and enrich types/validation as needed.

