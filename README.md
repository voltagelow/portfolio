# Shubham Joshi | Portfolio

Single-page portfolio built with React 19 and Vite, prerendered to static HTML at build time so search engines, link previews and visitors without JavaScript see the full content.

## Editing content

All copy lives in [`src/content_option.js`](src/content_option.js): hero, about, skills, experience, projects, contact and social links. Search the file for `TODO` to find what still needs your input. TODO placeholders are highlighted in `npm run dev` and hidden from production builds.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Production build + prerender into `build/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run images` | Regenerate headshot sizes (AVIF/WebP/JPEG), favicons and the social preview card |
| `npm run deploy` | Build and publish `build/` to GitHub Pages |

## Images

- Source photos live in `assets-src/` (not served). `npm run images` writes optimised files to `public/images/`, plus `public/favicon.*`, `public/icon-*.png`, `public/apple-touch-icon.png` and `public/og-image.jpg`.
- To replace the headshot: save a new photo as `assets-src/headshot-source.jpg`, adjust the `crop` box in `scripts/generate-images.mjs`, then run `npm run images`.
- Project images are optional. Add `image: { src, width, height, alt }` to a project in `content_option.js`; without one, a generated cover is shown.

## Resume

The resume is served from `public/files/shubham-joshi-resume.pdf`. Replace that file to update it.
