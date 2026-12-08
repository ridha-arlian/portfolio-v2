# Ridha Arlian - Portfolio

Personal portfolio website of Ridha Arlian. Built with Nuxt 4 and Tailwind CSS v4.

**Live:** https://ridhaarlian.my.id

## Tech Stack

- [Nuxt](https://nuxt.com/) 4 + [Vue](https://vuejs.org/) 3.5 (SSR)
- [Tailwind CSS](https://tailwindcss.com/) v4 (via `@tailwindcss/vite`)
- [shadcn-nuxt](https://www.shadcn-vue.com/) / [Reka UI](https://reka-ui.com/) components, [Lucide](https://lucide.dev/) icons
- [@nuxtjs/i18n](https://i18n.nuxtjs.org/) 10 - English (default) + Indonesian (`/id` prefix)
- [@nuxtjs/sitemap](https://nuxtseo.com/sitemap) 8 - prerendered sitemap (`zeroRuntime`)
- [@nuxtjs/color-mode](https://color-mode.nuxtjs.org/) - dark / light mode
- Package manager: [pnpm](https://pnpm.io/) (Node.js 20+ required)

## Features

- **Graph node navigation** - homepage is an interactive node graph; hover a node on desktop to preview, tap a node on mobile to visit. Node labels adapt their placement (and simplify to one line on mobile) so nothing gets clipped.
- **Bilingual (EN/ID)** - English by default, Indonesian under the `/id` prefix with `prefix_except_default` strategy. Language toggle lives in the header on desktop and in the footer on mobile. The choice is remembered via the `i18n_redirected` cookie.
- **Dark / light mode** - system-aware toggle with smooth color transitions across all elements (disabled automatically for `prefers-reduced-motion`).
- **Private project case studies** - projects without a public link get a shared, data-driven detail page at `/projects/[slug]`. These pages are `noindex`, excluded from the sitemap, and fall back to a minimal notice when detail copy is not ready.
- **CV viewer** - `/cv` reproduces the source DOCX (Legal 8.5 × 14 in, Arial 10 pt) on a fixed-width sheet. The `− % + FIT` toolbar scales only the sheet (40%-200%, fit-to-width by default on narrow screens) and the page around it never pans or pinch-zooms. `DOWNLOAD PDF` serves the real, already-blurred PDFs, and the print stylesheet keeps it Legal at 2 pages.
- **SEO** - per-page titles/descriptions/OG tags in both locales, canonical + `hreflang` (`en`/`id`/`x-default`) cluster, prerendered `sitemap.xml` (index + per-locale sitemaps), `robots.txt` with sitemap directive, JSON-LD `Person` schema and OG image on the homepage.

## Getting Started

Prerequisites: Node.js 20+ and pnpm.

```bash
# Install dependencies
pnpm install

# Start the dev server (http://localhost:3000)
pnpm dev

# Generate Nuxt types (.nuxt)
pnpm exec nuxi prepare

# Build for production
pnpm build

# Preview the production build locally
pnpm preview
```

## Project Structure

```
app/
├── pages/            # index, about, skills, experiences, projects, projects/[slug], cv, contact
├── components/       # GraphNav, NetworkLines, LocaleToggle, ColorModeToggle, LocalTime, SakoeDonateButton
│   └── ui/           # shadcn-vue primitives (button, tooltip, scroll-area, ...)
├── composables/      # useNetworkNodes (graph layout + mobile detection)
├── data/             # navigation, skills, experiences, projects, cv (static content)
├── layouts/          # default layout (header / footer)
└── assets/css/       # tailwind.css (theme tokens, base transitions, .cv-* and print rules)
i18n/locales/         # en.json, id.json — translatable copy (everything except the CV)
public/               # robots.txt, og-image.png, logo*.svg, cv/*.pdf
nuxt.config.ts        # modules, i18n, sitemap, site URL, global head tags
```

## Working with i18n

- All user-facing copy lives in `i18n/locales/en.json` and `id.json` (same key structure) and is rendered via `$t()` / `useI18n()` - except the CV, which lives in `app/data/cv.ts` (only `seo.cv` and `nav.nodes.cv` stay in the locale files).
- Array content (experiences, skill groups) is translated per index, e.g. `$t('experiences.items[' + i + '].role')` - keep the order of locale arrays in sync with `app/data/*`.
- Project copy is keyed by slug, e.g. `projects.items.catardot.description`, so projects can be reordered without breaking translations.
- Internal links must go through `localePath()` / `switchLocalePath()` so they stay inside the active locale.
- **Do not use `|` inside locale strings** - vue-i18n parses it as a plural separator and truncates the message (use `-` instead).
- After adding the `@nuxtjs/i18n` module or new locale files, restart the dev server (locale hashes are read at startup).

## Working with projects

Project metadata lives in `app/data/projects.ts`. Public projects need a `url` and open externally; private projects use the shared `/projects/[slug]` page and are marked `noindex`.

To add a private project:

1. Add an entry with a unique `slug` and `visibility: 'private'` to `app/data/projects.ts`.
2. Add `projects.items.<slug>.description` in both locale files.
3. Optionally add `projects.items.<slug>.detail` for the intro, metadata, sections, and media alt/caption, then list the section IDs in the project's `detailSections`.

Without detail copy, the page still renders a minimal private-project notice using the card description.

## Working with the CV

CV copy lives in `app/data/cv.ts`, one entry per locale (`cvContent.en`, `cvContent.id`) with the same shape. TypeScript (`CvContent`) rejects a missing field or a wrong type, and `link` is optional, so a project without a URL simply omits it.

- To add a project, experience, organization, or certificate, duplicate a block inside that section's `items` array. Item counts are automatic - nothing to update elsewhere.
- The sheet must stay `8.5in` wide at `10pt`, with dates on the same row as the title. The viewer only scales it (`zoom`, 40%-200%); do not add responsive width or font rules.
- `contain: layout paint` on `.cv-scroll` stops a zoomed sheet from widening the browser's layout viewport (which is what let the whole page pinch-zoom). The print block resets it with `contain: none` and `zoom: 1`.
- Default zoom is fit-to-width, applied before first paint by a small inline script in `<head>`; remounting the page (for example a locale switch) refits in `onMounted`.
- **The PDFs are not generated.** When the copy changes, replace `public/cv/ridhaarlianalhaqie-cv-en.pdf` and `public/cv/ridhaarlianalhaqie-cv-id.pdf` by hand. Keep the phone number blurred - the real digits must not exist in the PDF text layer.
- Print output is verified at Legal 612 × 1008 pt, 2 pages, with the break between Projects and Skills.

## SEO & Deployment

- Production URL is pinned in `nuxt.config.ts` (`site.url`, `i18n.baseUrl`, canonical/hreflang, `og:image`): `https://ridhaarlian.my.id`.
- After deploying, submit `sitemap.xml` in Google Search Console and request indexing for `/` and key pages. The sitemap is prerendered at build time, so crawlers always get an instant `200`.

## Troubleshooting

- **Stale dev server** - config, dependency, and locale-file changes require a dev server restart (and sometimes `pnpm exec nuxi prepare`).
- **Stuck in Indonesian on `/`** - the `i18n_redirected` cookie remembers a previous manual switch to ID; delete it (or use an incognito window) to see the English default.
- **Port already in use** - make sure only one `pnpm dev` instance is running (`localhost:3000` vs. leftover processes on other ports).
- **CV page can be pinched / renders wider than the screen** - the page is locked by `contain: layout paint` on `.cv-scroll` and the pre-paint fit script in `app/pages/cv.vue`; check neither was removed.
- **CV text changed but the downloaded PDF did not** - the PDFs in `public/cv/` are static files, not generated from `app/data/cv.ts`; replace both by hand (see "Working with the CV").
