# S/N — Selected Works · Portfolio v2

An editorial, bilingual, responsive portfolio for Santiago Nicolás Roldán Schroeder. Built in Next.js / React / TypeScript with **bespoke SVG illustrations**, readable case studies and small, directly interactive labs. No commercial map tiles, tracking SDKs or API keys required.

## Contents

- Main index: 5 selected projects, filters, professional experience, method and contact.
- Dedicated detail pages for each project: challenge, methodology, real evidence, caveats and contribution.
- Interactive experiments:
  - **Flight Delay**: verified retrospective XGBoost comparison; Monte Carlo scenario illustrating historical aircraft-delay transitions.
  - **Irrigation**: transparent rule-based stress index with moisture/rainfall/temperature controls (not a trained competition model).
  - **FRAME**: concept configurator for cartridges, palette, finish and perspective (not functioning AR or a manufactured device).
  - **GAP × CBX**: generic normalized EV/EBITDA sensitivity study, not a valuation of the companies.
  - **Energy Financial Forecasting**: normalized four-year scenario index; not an output of the academic spreadsheet.
- Persistent EN/ES switch, mobile menu, scroll progress, reduced-motion support, semantic labels, custom OG share image and favicon.

## Install & run

Requirements: Node.js 20.9+ (Node.js 22 recommended), npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

Pure-function checks (Node 22+):

```bash
npm run test:logic
```

## Deploy to Vercel

1. Create a fresh GitHub repository for the portfolio (do **not** mix it into the `flight-delay-bigdata` team repository).
2. Push the **contents** of this folder so `package.json` is at the repository root.
3. In Vercel → Add New → Project → Import Git Repository; choose `Next.js`, Root Directory `./`.
4. Deploy. Future pushes to the production branch will trigger new deployments automatically.
5. Optional: set `NEXT_PUBLIC_SITE_URL` to your final HTTPS domain so Open Graph metadata uses the canonical domain.
6. Check language switch, the five case study routes, interactive controls, mobile layout and social previews.

**Privacy:** The uploaded source résumé contains personal contact information. This repository deliberately does NOT bundle a public résumé PDF. The ‘Request résumé’ link opens an email draft; only publish a sanitized PDF if desired.

## Factual integrity and data provenance

- Flight Delay retrospective analytical subset: 8,655,359 flight records; weather classification ROC-AUC 0.6917 (Notebook 05), plausible aircraft-leg transitions 4,422,412 (Notebook 06).
- Baseline vs weather test, 44,687 flights: ROC-AUC 0.6758 vs 0.6917, PR-AUC 0.3512 vs 0.3808. Captured delayed flights: top 5% 989 vs 1121, top 10% 1903 vs 2039.
- Flight cascade lab uses historical **descriptive** transition rates of 14.50% / 48.11% from the 30-origin-airport subset, with an explicit homogeneous Markov scenario and invented configurable time-value assumptions. It is NOT a route prediction, calibrated causal forecast or airline itinerary simulator.
- Irrigation Need: documented EDA/feature engineering milestone, 630k rows, 20 predictors, 3 target classes; no unverified final model score is asserted.
- FRAME: technical concept, dimensions, modular cartridge designs and verification plans; no physical validation, functional AR or VR is claimed.
- GAP × CBX and Energy demos use **hypothetical indices only**, not corporate disclosed figures or the source financial projection.
- Professional experience summaries omit confidential raw data.

## Files

```text
app/                 # Next.js routes, layout, SEO, CSS
components/          # Home, project details, visualizations, labs, utilities
data/projects.ts      # EN/ES portfolio text and data
lib/scenarios.ts     # Pure illustrative scenario math
public/og-cover.png  # Original share image
app/icon.svg         # Original SVG favicon
tests/                # Node built-in test runner tests
preview-polished.html# Static visual preview (not a Next.js build)
```

## Scope of verification

The code is shipped as source and has passed TypeScript/JSX syntax parsing and nine pure-function tests locally. A complete `next build` was **not completed in the authoring environment** because dependency installation was unable to finish; run `npm install && npm run build` in your own environment or inspect Vercel build logs. If it fails, use the exact error to address missing dependencies or type issues.

## Credits

Santiago Nicolás Roldán Schroeder — personal portfolio. The source projects include academic collaborations. Flight Delay was developed with José Miguel Guevara and Diego García; Irrigation with José Miguel Guevara and Sofía Villegas. Other cases credit team participation where known. The portfolio does not imply exclusive authorship of collaborative research.
