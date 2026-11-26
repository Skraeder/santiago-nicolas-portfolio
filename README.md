# NS/ — Nicolás Schroeder

Personal research and product portfolio of **Nicolás Schroeder**. Six bilingual case studies in data science, operations, design and finance, implemented with Next.js App Router, React 19 and TypeScript.

This is a working source-code project, **not** an image of a website. Its maps, comparison charts, controllable journeys, Monte Carlo motor, frame geometry, gallery, agricultural index and financial sensitivity panels are written in code. All illustrative scenarios are identified as such.

## What is inside

| Route | Content | Interaction |
|---|---|---|
| `/` | Curated homepage, experience, work, contact | EN/ES, filters, links, scroll |
| `/projects` | Six-project archive | Category filters and case links |
| `/about` | Education, DiDi/KONNEN, skills, contact | Bilingual |
| `/projects/flight-delay-intelligence` | BTS dataset, XGBoost, aircraft rotations, limitations | Airport route builder, animated flight, deterministic Monte Carlo, ROC/PR & confusion matrix, propagation explorer |
| `/projects/predicting-irrigation-need` | 630K-record Kaggle preparation milestone | Responsive field cross-section, humidity/rain/temperature/soil controls and disclosed rule-based stress index |
| `/projects/frame-private-archive` | Technical concept and 3D design with pointer rotation/zoom, finishes, exploded view, local photo upload, browser spatial gallery |
| `/projects/gap-cbx-investment-case` | Independent investment research | Normalized illustrative EV/EBITDA sensitivity |
| `/projects/energy-financial-forecasting` | Four-year academic forecast study | Revenue scenarios, operating cost, CAPEX and index table |
| `/projects/process-mapping-talent-analytics` | Recruitment and quarterly performance design | Process flow, RACI, conceptual 9-box |

### Start locally

Node.js **22+** recommended. From the folder containing `package.json`:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production build:

```bash
npm run typecheck
npm run test:logic
npm run build
npm run start
```

Optional end-to-end browser tests:

```bash
npx playwright install chromium
npm run test:e2e
```

Playwright saves screenshots of 1440/1024/768/390 px viewport checks under `test-results/`. Do not commit screenshots containing private account details.

### Deploy with Vercel

1. Create or use a **separate personal portfolio** repository. Do not mix this site into the collaborative `flight-delay-bigdata` codebase.
2. Push **the contents of this directory**. `package.json` must be at the repository root.
3. Vercel → New Project → Import repository → Next.js → Root Directory `./`.
4. Leave Build and Output commands at Next.js defaults. Optionally configure `NEXT_PUBLIC_SITE_URL=https://your-real-domain.example` after assigning the domain.
5. Deploy, then check all eight route groups, mobile menu, EN/ES, five labs, contact links and the interactive gallery.
6. A successful Vercel build is **still required** before treating the website as production-verified.

No keys or Databricks credentials are necessary: this portfolio presents **offline historical results** and **self-contained scenarios**. To integrate validated route-level exports later, see `docs/DATA_INTEGRATION.md`.

### Content and privacy

- Edit project text, names, factual metrics and links in `data/projects.ts`.
- Edit research notes in `data/research.ts`.
- Edit airports in `data/airports.ts` (reference coordinates only; *no flight-route observations*).
- The Monte Carlo engine is `lib/flight-sim.ts`, deterministic with seed.
- The irrigation teaching index is `lib/agri-sim.ts`, **not** a Kaggle ML prediction.
- FRAME renders a parametric object and browser spatial room in `components/frame/FrameExperience.tsx`; **headset VR / commercial AR is not verified**.
- Dedicated editorial image assets include an aviation scene and a conceptual FRAME product still life. Diagrams, charts, copy, controls and layout are written in HTML, React, SVG and WebGL; no AI-generated screenshot is used as an interface.
- The original résumé contains personal data. No downloadable résumé PDF is bundled; contact details are limited to a public professional email and profile links.
- DiDi and KONNEN are **past** experiences. **KPMG is not part of the work history**.
- Flight Delay is collaborative (José Miguel Guevara and Diego García). Irrigation was developed with José Miguel Guevara and Sofía Villegas. Academic collaborations are credited within case studies.

### Source integrity and scenarios

Please read `docs/CONTENT_PROVENANCE.md` and `docs/ASSUMPTIONS_AND_LIMITATIONS.md`. The 8.65M flight count, ROC-AUC comparison and transition rates come from the academic Databricks notebooks; **route-level probabilities are not available** in this site. The simulator does not silently substitute global descriptive rates for any flight path.

The following are implemented simulations (real code), **not** deployed predictive models: flight itinerary Monte Carlo, irrigation stress rules and financial projections. This distinction is visible in their respective user interfaces.

### Design and quality

- `docs/DESIGN_SYSTEM.md` — layout, color, content and movement rules.
- `docs/CONTENT_PROVENANCE.md` — factual claim traceability.
- `docs/ASSUMPTIONS_AND_LIMITATIONS.md` — model cards and caveats.
- `docs/DATA_INTEGRATION.md` — schema for optional route-level model exports.
- `docs/DEPLOYMENT.md` — release checklist and Vercel settings.
- `docs/VALIDATION.md` — executed and blocked checks.
- `docs/CHANGELOG.md` — how the V2 code was changed.

**Current verification:** 17 logic/content tests passed. TypeScript source passed syntax transpilation and a restricted static type pass using temporary declarations. A full Next.js build and browser E2E check were **not completed** in the authoring container because it cannot resolve the npm registry. This is disclosed rather than treated as a successful production release.


## Editorial rebuild — 26 November 2026

The homepage was redesigned as an introduction to **Nicolás Schroeder** with the globally shared `#101113`, `#FF571A`, `#F4F4F2` visual system. `components/PortfolioHome.tsx` and `app/ns-system.css` own that treatment. Other pages retain their substantive source documentation and interactive laboratories, while their visible brand is normalized. The homepage is composed from actual HTML/CSS/SVG and is **not** an AI-generated screenshot.

**FRAME:** the editor uses a rebuilt FRAME GLB, included in `public/frame/models/nogal-1.glb` and generated from the documented concept dimensions. Material variants, image upload, zoom and image-position adjustments modify the viewer texture. The browser gallery is implemented with Three.js; VR is only enabled if `navigator.xr.isSessionSupported('immersive-vr')` returns true. On other devices it is disabled. AR uses the model-viewer AR activation API, also gated by device support. External AR viewers may not preserve runtime photo changes; do not claim personalized AR output without confirming on the device. The physical mechanism is conceptual and has not been fabrication validated.

**Assets:** original and locally generated FRAME concept assets are shipped with the project. A dedicated conceptual FRAME product still life is included as an independent image, not as a simulated webpage (`public/art/frame-studio.png`). Natural photograph colors do not replace the 3-color UI identity.

**Flight Delay:** the Monte Carlo simulation is an illustrative scenario tool with transparent assumptions, **not** a production model serving route-specific risk. XGBoost figures cited in the project come from notebooks. No new external data feeds or inference service is claimed.

### Production readiness checklist

- [ ] Install dependencies with network connectivity; verify FRAME asset download succeeded.
- [ ] `npm run typecheck`, `npm run test:logic`, `npm run build`.
- [ ] `npx playwright install chromium && npm run test:e2e`; inspect actual screenshots at 1440, 1280, 768 and 390 px.
- [ ] Check uploaded photographs and custom crop in model-viewer on an actual browser.
- [ ] Check 3D gallery pointer/keyboard navigation on desktop and touch on mobile.
- [ ] Test AR / VR on supported real hardware; do not label either feature verified otherwise.
- [ ] Deploy to a Vercel Preview URL first and promote only after visual review.
