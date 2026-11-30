# Shree Sai Infra — Website

Single-page company website for **Shree Sai Infra**, MEPF Designers & Contractors, Vadodara.
Built with **React 18 + TypeScript + Vite**. No UI framework — plain CSS with design tokens.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Project structure

```
src/
  data/
    company.ts        ← ALL text content (services, projects, clients, contact). Edit here.
    gallery.ts        ← gallery captions + image lookup
  assets/
    brand/            ← logo, founder photo
    projects/         ← site photos (fire-*, hvac-*, elec-* → auto-categorised)
  components/         ← one folder per section: Component.tsx + Component.css
  hooks/              ← useReveal (scroll animation), useCountUp, useActiveSection
  styles/global.css   ← colour tokens, typography, buttons, shared utilities
```

### Common edits

| Want to…                         | Do this |
|----------------------------------|---------|
| Change phone / email / address   | `company` object in `src/data/company.ts` |
| Add a project                    | Push to `projects` array in `company.ts` |
| Add a gallery photo              | Drop `elec-xxx.webp` / `hvac-xxx.webp` / `fire-xxx.webp` into `src/assets/projects/`, add a caption in `gallery.ts` |
| Change brand colours             | CSS variables at the top of `src/styles/global.css` |

## Design notes

- Theme borrows from engineering drawings: blueprint grid, title block in the hero,
  drawing-sheet codes (M-01, F-02, E-03…), corner frame marks.
- Colour per discipline: HVAC = cyan, Fire = red, Electrical = safety orange, ELV = green.
- Fonts are self-hosted via Fontsource (Barlow Condensed / Barlow / JetBrains Mono).

## Before going live

1. **Contact form** sends enquiries via [Web3Forms](https://app.web3forms.com) to
   `company.email` (key in `src/data/company.ts`). After buying the domain, update the
   form's Website URL in the Web3Forms dashboard — the key stays the same.
2. **Photos** were extracted from the PDF profile and are low-resolution. Replace with
   original site photos (same filenames) for a sharper result.
3. Add `og:image`, a `sitemap.xml` and `robots.txt` once the domain is known.
4. Deploy `dist/` to Vercel, Netlify, or any static host.

## Accessibility & performance

- Keyboard-navigable tabs (arrow keys), lightbox (Esc / ← →), skip link, focus styles.
- Respects `prefers-reduced-motion`.
- Images are WebP and lazy-loaded; JS bundle ≈ 70 KB gzipped.
