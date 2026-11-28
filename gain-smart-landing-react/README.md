# GAIN SMART Landing Page (React)

The GAIN SMART sales page rebuilt as a small React + Vite project. The look is the same as the static version in `../gain-smart-landing`; the difference is that the page is now made of components and all copy lives in one data file, so it is easier to change.

## Stack
- React 18 and Vite 5
- Plain CSS (`src/styles.css`, copied unchanged from the static page, plus the sticky header rules)
- No backend, database or UI library

## Run locally
```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # preview the production build
```
Requires Node.js 18 or newer.

## Where to edit things
| To change | Edit |
|---|---|
| Any text, price, FAQ answer, link or cover image | `src/data/content.js` |
| A section's layout | the matching file in `src/components/` |
| Colours, spacing, responsive rules | `src/styles.css` |
| Page title and share (Open Graph) tags | `index.html` |

## Header
The header is sticky (`position: sticky; top: 0; z-index: 100`) with a 94% solid background and a light blur so text behind it never makes the navigation hard to read. Anchor links use `scroll-margin-top` so section headings are not hidden under it.

## Deploy (Vercel)
Import the repository as a Vite project with the root directory set to `gain-smart-landing-react`. Build command `npm run build`, output directory `dist`.

## Purchase flow
All Buy Now links use `PRODUCT.buyUrl` in `src/data/content.js` and point to the GAIN SMART page on Peerseek, which handles checkout and delivery. Confirm the live product URL and the current price before changing them.

## Notes
- The cover image is loaded from Peerseek's public image URL.
- The FAQ and health disclaimer are educational, not medical claims.

© 2026 GAIN SMART
