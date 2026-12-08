# CV Page Design

**Date:** 2026-12-08
**Status:** Approved

## Intent

Add the CV to the portfolio site as a document-faithful page at `/cv`, with a print-to-PDF download. The page must reproduce the layout of `D:\Work\Curriculum Vitae\CV - English.docx` and `CV - Indo.docx`, not a redesigned portfolio layout.

## Source material

- `CV - English.docx` (en), `CV - Indo.docx` (id). Both read and transcribed.
- Page: Legal 8.5 × 14 in; margins top 1.5 cm, sides/bottom 1 cm; single column; no tables.
- Font: Arial. Body 10 pt, name 16 pt bold centered. Section title 10 pt bold with 0.5 pt bottom border. Item title bold left + date right (tab stop). Company/stack italic. Body justified. Paragraph spacing before 6 pt.

## Decisions

- **Privacy:** the phone number never appears in any shipped file. The contact row renders the placeholder `+62 851-••••-••••` with `filter: blur(4px)`, `select-none`, `aria-hidden`, plus an sr-only "Phone number hidden". Only email and public links are real.
- **Paper size:** Legal 8.5 × 14 in, matching the DOCX exactly (user choice, option B).
- **Screen behaviour:** the sheet is 8.5 in wide (816 px) on desktop and fluid below that (reflow, no transform scaling). It stays white with black text in dark mode, like a real document on a desk.
- **Download:** `DOWNLOAD PDF` calls `window.print()`; print CSS sets `@page { size: 8.5in 14in; margin: 0 }` and the sheet's own padding provides page margins.
- **Content source:** `i18n/locales/{en,id}.json` under `cv.*`, matching the repo's existing i18n pattern. Existing pages (`experiences`, `skills`, `projects`) are not touched; the CV is an independent document.

## Approaches considered

1. **Download-only PDF (`public/cv.pdf`)** — rejected: a committed PDF with the real number, or an unverifiable sanitised rebuild; also cannot blur a PDF text layer honestly.
2. **Portfolio-styled CV page** — rejected: user wants the document layout reproduced exactly.
3. **Document-faithful page + print-to-PDF (chosen)** — one readable source of truth, no public binary, blur is real because the digits never exist.

## Non-goals

- Editing the DOCX or producing a new PDF asset.
- Syncing the CV with the `experiences`/`skills`/`projects` pages.
- ATS parsing guarantees; the DOCX remains the file to submit to job portals.

## Acceptance

- `/cv` and `/id/cv` show the full CV in DOCX order and formatting.
- 816 px sheet on desktop, readable on mobile, usable in light and dark mode.
- Phone digits absent from page source and from the repo.
- Print preview is Legal, unclipped, without site chrome.
- CV reachable as node 6 on the home graph.
