# Design system — Precision with character

## Principle
A personal research journal with a serious product-engineering spine. Large editorial headings, meaningful spacing and precise information hierarchy. Effects may reveal structure but should never conceal missing evidence.

## Palette
- Deep charcoal `#111b1b` and deep petroleum `#152625`: tools and detailed analytic work.
- Warm off-white `#f4f0e8`: reading sections and data commentary.
- Copper `#c88765`: restrained navigation and one primary accent per view.
- Green / sage `#527e76`: verified numeric series, irrigation and maps.
- Warm orange `#cd8966`: contrast or alternative scenario, not universally "bad".

Do not place multiple competing saturated surfaces within one viewport.

## Composition
- Header with physical-looking editorial identity `S / N`.
- Case-study hero with a single distinct visual, evidence cards and long-form explanation.
- Research chapters follow the sequence: source → method → evidence → boundary.
- Labs have a control surface, main scene, results and model disclosure, in that order.
- On mobile, controls become a one-column layout. Never shrink desktop tables to illegible microtext.

## Typography
Native Georgia for main editorial headings, Arial / Helvetica for the interface, Courier New for IDs, provenance labels and numeric metadata. No external font files or unnecessary font-loading dependencies.

## Media
`public/art/airport-twilight.webp` is an independent generated photo-style artwork without UI text. Other project covers are custom SVG illustrations built in React; metrics and controls remain real DOM/SVG/canvas elements.

## Motion
6.4-second explicit flight animation with pause/resume/replay; results appear upon completion. Reduced-motion preference skips traversal and reveals results immediately. 3D model responds to pointer drag and keyboard zoom/rotation buttons. Gallery moves only when asked; no autoplay or scroll hijacking.

## Content
No invented impact numbers, scores, forecast claims, inaccessible permissions, personal portraits or unsupported causal claims. Show exact denominators, periods and assumptions. Professional tone is concise without cheerleading language.
