# S/N — Personal Portfolio

An editorial, bilingual (English / Spanish) portfolio for Santiago Nicolás Roldán Schroeder.
Built with **Next.js 15, TypeScript, React and custom CSS/SVG**.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Push this directory to a new GitHub repository (do not mix it with the `flight-delay-bigdata` course repository).
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected **Next.js** framework and deploy.
4. Update content in `data/projects.ts` and deploy again.

## Portfolio structure

- `/` — editorial home page, featured work, category filters, professional experience, bio.
- `/projects/flight-delay-intelligence` — aviation analytics study.
- `/projects/predicting-irrigation-need` — 630K-row irrigation-need EDA.
- `/projects/frame-private-archive` — physical–digital product concept.
- `/projects/gap-cbx-investment-case` — independent financial case study (in progress).
- `/projects/energy-financial-forecasting` — four-year financial forecasting case.

Professional experiences at DiDi and KONNEN are presented separately and do not expose proprietary company data.

## Design decisions

- No remote map tiles, external fonts, paid API keys or stock placeholder images.
- Original SVG illustrations and charts are **conceptual graphics**, not falsely attributed experimental data.
- The language switch persists between pages with localStorage.
- Project filters work client-side.
- Responsive layouts with `prefers-reduced-motion` support.
- Claims are limited to verified milestones from the CV and supporting project materials.

## Customize next

1. Replace placeholder narrative with your final personal contribution details in `data/projects.ts`.
2. Add screenshots or media **only after checking permissions**, especially for professional work.
3. Add a live irrigation classifier or flight analytics laboratory only after validated model artifacts are available; the visuals today are storytelling rather than real-time experiments.
4. Add `public/cv.pdf` with a public-safe resume, if you want a PDF download.
5. Add project evidence (GitHub links, technical reports) where you own or can share them.
6. Improve SEO, analytics and accessibility by testing on real devices.

## Important scope notes

- FRAME is a **technical/conceptual prototype**. Its technical memo does not substantiate functioning AR/VR, a fabricated frame or a production product.
- Irrigation Need's available first milestone documents EDA and feature preparation, **not a final competition score**.
- Flight Delay's historical weather model and retrospective Monte Carlo results are **not live validated flight predictions**.
- GAP × CBX is listed as independent research in progress, not a completed transaction recommendation.

## Team recognition

Flight Delay is a collaborative academic project; the site reflects a personal focus without claiming sole authorship. Irrigation Need and FRAME also have team participation. Update contribution text to match your specific work and link to team evidence where appropriate.
