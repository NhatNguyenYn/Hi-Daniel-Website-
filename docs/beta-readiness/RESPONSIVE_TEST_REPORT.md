# RESPONSIVE_TEST_REPORT

Build: RC source `9699157`. Every one of the 65 routes was loaded and scrolled top to bottom at 7 viewports; the check fails if
the document is wider than the viewport. Evidence: `audit-after/responsive.csv` (455 rows), screenshots in `screenshots/`.

| Viewport | 1920 | 1440 | 1280 | 1024 | 768 | 390 | 375 |
|---|---|---|---|---|---|---|---|
| Routes checked | 65 | 65 | 65 | 65 | 65 | 65 | 65 |
| Horizontal overflow | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Console errors | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**455 / 455 PASS.** Baseline: 42 / 42 PASS (6 routes).

Screenshots: 130 JPEGs (65 routes × 1440 px and 390 px, first screen, DPR 1). File names: route with `/` → `_`, e.g.
`solutions_schools-1440.jpg`, `home-390.jpg`.

Manual review of full-page captures (1440 / 390) for `/solutions/schools/`, `/help/`, `/blog/`, a blog article, `/contact/`,
`/privacy/` and `/`: no clipped text, cards stack to one column on mobile, TOC and breadcrumbs wrap, touch targets ≥ 40 px
(filter chips, accordions, buttons). Footer "Sắp ra mắt" badges wrap cleanly (fixed during QA).

Not covered: real devices / Safari / Firefox (Chromium only); production network conditions.
