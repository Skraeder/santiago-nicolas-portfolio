# FRAME · Editorial update

This release replaces the portfolio FRAME Canvas mock with the original working `nogal-1.glb` picture-frame geometry from the user's own `frame-poster.vercel.app` project. It adds native drag-to-rotate, zoom, selectable wood/ink finishes, photo cartridges, local JPG/PNG/WebP upload, and fully redesigned clean editorial page. The original GLB and art assets are retrieved during `npm install` by `scripts/fetch-frame-assets.mjs`. They are not recreated from scratch.

## Deploy

1. Extract files into the root of `Skraeder/santiago-nicolas-portfolio`, replacing the existing files. Keep original Git repo history.
2. `npm install` (downloads original FRAME assets), `npm run typecheck`, `npm run test:logic`, `npm run build`.
3. `git add . && git commit -m "feat: original FRAME 3D configurator and editorial redesign" && git push origin main`.
4. Vercel project `santiago-nicolas-portfolio` is linked to the GitHub main branch and auto-deploys.

Note: No changes were pushed to GitHub or published to Vercel production by the assistant. The code was compiled and its FRAME 3D model rendered successfully in a Vercel sandbox with Chrome, including responsive checks at 1440 and 390 pixels. The source remains a product concept rather than a fabricated product.
