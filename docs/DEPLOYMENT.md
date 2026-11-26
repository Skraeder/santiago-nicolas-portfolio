# Release guide — GitHub to Vercel

## Local preflight

```bash
node --version                 # >=22 recommended
npm install
npm run test:logic
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

If any step fails, do not mark the site production-ready. Check `docs/VALIDATION.md` for environment-specific limitations.

## GitHub

1. Extract the final archive to a local working folder.
2. Replace the previous portfolio repository files with the **contents** of the archive, leaving `package.json` at repository root.
3. Commit: `feat: build interactive editorial portfolio and research labs`.
4. Push to a feature branch and verify Vercel Preview, then merge to production after inspection. Do not edit the collaborative Flight Delay repository with these personal portfolio files.

## Vercel settings

- Framework Preset: Next.js
- Root Directory: `./`
- Build Command: default `next build`
- Output Directory: default
- Node runtime: use supported version; local target Node 22
- Optional public variable: `NEXT_PUBLIC_SITE_URL=https://your-final-domain` (only after confirmed)
- No Databricks environment variables, API keys or private tokens needed for current offline mode.

## Final browser review

- Desktop 1440 / 1024 and mobile 768 / 390 widths.
- Navigate every link, every project slug and `/about`; verify language persistence and responsive menu.
- Flight: airports, duplicate error, controls, simulation results, pause/resume, seed repeatability, model toggle and propagation steps.
- Irrigation: change moisture/rainfall/temperature/soil and confirm visual & index update; compare baseline.
- FRAME: rotate object, zoom, change finish/chapter, upload and clear a local image, explode layers, enter browser gallery, next/previous, fullscreen and keyboard arrows.
- Finance: change every parameter and verify tables/charts recalculate. Process: stages/RACI/9-box.
- Check browser console, contrast, focus ring, keyboard and prefers-reduced-motion.
- Verify that all displayed economic/scenario results are labeled as illustrative and all verified metrics have documented sources.

Do not call the site deployed or live unless Vercel confirms a Ready deployment and the above checks pass on that version.
