# FUNCTIONAL_TEST_REPORT

Build under test: RC source `9699157` (clean build, see `RELEASE_MANIFEST.md`). Tool: `scripts/beta-audit.mjs` (Playwright/Chromium,
local static server, no network access, nothing submitted). Raw evidence: `audit-after/` (`SUMMARY.json`, `routes.csv`, `links.csv`,
`buttons.csv`, `interactions.csv`, `focus.csv`, `console.csv`, `responsive.csv`, `a11y-axe.csv`, `BUILD.txt`, JSON inventories).
Baseline with the same script: `audit-before/`.

## Coverage
65 / 65 exported routes (every `index.html`, including the 6 legal drafts and Next's default `/404/`). The previous "64/65" was not a
skipped route: all routes had completed and the run then hung in the post-route interaction checks (no timeouts). Checks are now
bounded (90 s each) and log progress; the final run completed all routes and all checks.

## Results
| Area | Before (`0e1dba7`) | After (RC) |
|---|---|---|
| Routes / HTTP 200 | 6 / 6 | **65 / 65** |
| Links checked (all occurrences) | 167 | **2,592** (1,974 unique page+href) |
| Broken internal links / anchors | 0 | **0** |
| `href="#"` placeholders | 94 | **0** |
| Links to the wrong language | not checked | **0** |
| External links | 0 | 0 (none on the site) |
| Buttons clicked (fresh page each) | 12 PASS | **130 / 130 PASS** (one is "Tất cả chủ đề", already active → no change expected) |
| Console / page / network errors | 0 | **0** |
| Broken images / images without alt | 0 / 0 | **0 / 0** |
| Keyboard: first 12 Tab stops per page with visible focus | 54 / 54 | **768 / 768** |
| Lorem ipsum | none | **none** |
| Targeted interaction checks | 6 / 7 PASS (blog filter: placeholder page) | **17 / 17 PASS** |

### Targeted checks (actual behaviour, not DOM presence)
Mobile menu open/close (390 px) · mobile-menu link navigation · mobile menu on `/en/help/` (375 px) contains only English links ·
language switch keeps the page (`/about/` → `/en/about/`) · language switch on a blog post opens the translated slug · pricing
monthly/yearly changes the Pro price · Help Center search (≥ 20 FAQs, accent-insensitive, empty state) · FAQ accordion opens by
keyboard · blog category filter · blog search + empty state · related-article card navigation · breadcrumb navigation ·
reduced motion (`prefers-reduced-motion: reduce`: all reveal content visible, no smooth-scroll) · custom 404 for unknown URL ·
no cookies / no storage across all pages · contact page without configured email (notice, no mailto, no form) ·
every sitemap URL (58) returns 200, is indexable and self-canonical, no duplicates.

### Not exercised (by design)
`mailto:`/`tel:` links are only verified in HTML (no mail client opened, no email sent); login links point to the LMS address
(unset → `/lms/`), no sign-in performed; no forms exist.

## Accessibility (axe-core 4.10.2, WCAG 2 A/AA, all 65 routes)
218 violating nodes: **124** = white on `flame-500` primary buttons (documented brand exception, KI-02) on content pages;
**94** on the landing pages (pre-existing mockups, product tabs, primary buttons — KI-04). **0** other violations on new pages.
Fixed during QA: status badges, language switch, audience marquee, plan descriptions, `/lms/` labels (navy text / `fg-muted`).

## Issues found during final QA
| ID | Sev | Finding | Resolution |
|---|---|---|---|
| KI-01 | P2 | `/press/` logo downloads prefetched RSC `.txt` → 404 (96 console errors) | Fixed in `9699157`, re-tested: 0 errors |
| QA-02 | — | Audit false positive: EN mobile menu check counted the language switch | Check excludes `hreflang` links; product OK |
| QA-03 | — | Audit hang after the last route | Bounded checks + progress log |
Open issues: `KNOWN_ISSUES.md` (no P0, no P1 in scope).
