# Validation snapshot — S/N v2

Verified locally in the authoring environment:

- 12 TypeScript/TSX source modules: syntactic transpilation with TypeScript 5.8.3, no parser diagnostics.
- Stylesheet: 333 parsed CSS rules, zero top-level parsing errors (tinycss2).
- Pure scenario functions: 9/9 Node test cases passed; deterministic seeded cascades, probability bounds, time-cost linearity, irrigation index bounds, valuation and forecast checks.
- Data caveats: Historical model scores explicitly separated from hypothetical interactive scenarios.
- Assets: self-contained SVG illustrations, an original social image and a favicon; no external maps or API keys used by portfolio labs.

Not verified here:

- Full `next build`: npm dependency installation did not complete in this environment, so compilation against `next` and `@types/react` cannot be asserted.
- Real-browser responsive rendering and behavior of a deployed Next.js site.
- A deployed Vercel URL: publication requires a GitHub push and Vercel build under the repository owner's account.

Recommended finish checklist:

1. `npm install`
2. `npm run test:logic`
3. `npm run typecheck`
4. `npm run build`
5. `npm run dev` → test 375px, 768px, 1440px viewport widths, EN/ES, all 5 case pages, sliders, mobile menu, keyboard focus, reduced-motion setting.
6. Deploy via Vercel Git integration; inspect build logs and social preview, then set `NEXT_PUBLIC_SITE_URL` to the final canonical domain.
