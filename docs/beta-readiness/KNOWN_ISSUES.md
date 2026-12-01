# KNOWN_ISSUES

Severity: **P0** blocks release · **P1** must fix before public Beta · **P2** should fix soon · **P3** minor / accepted.
"Env" = local static build served by `scripts/beta-audit.mjs` (Chromium/Playwright), unless stated otherwise.

| ID | Sev | Route · viewport | Steps to reproduce | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|---|---|
| KI-01 | P2 | `/press/`, `/en/press/` · all | Open the page and watch the network log | No failed requests | Logo download links used `next/link`, which prefetched `/brand/*.svg.txt?_rsc=…` → 6 × 404 per view (96 console/network errors in the pre-fix audit run) | pre-fix audit run on `bf582b3` (raw log superseded); fix commit `9699157` | **FIXED** — plain `<a download>`; re-verified in the final run (`audit-after/console.csv`) |
| KI-02 | P3 | Every page with `btn-primary` · all | axe WCAG 2 AA scan | ≥ 4.5:1 for small text | White on `flame-500` = 2.87:1 (header CTA, primary CTAs) | `audit-after/a11y-axe.csv` (rule `color-contrast`, `btn-primary`) | **ACCEPTED** — documented brand exception (DESIGN.md §5: CTA ≥15px semibold) |
| KI-03 | P3 | Content pages · ≥ 640px | Load any content page with a hero action | Max one orange button per screen (DESIGN.md §8) | Header "Liên hệ tư vấn" + hero primary CTA are both orange — same pattern as the existing landing page (header CTA + hero CTA) | screenshots `*-1440.jpg` | OPEN — design decision for the owner (no redesign in freeze) |
| KI-04 | P3 | `/`, `/en/` · 1440 | axe scan | No contrast/list violations | 88 nodes on landing: drawn product mockups (decorative UI text), inactive product tabs at 40% opacity, pricing details; `list` rule: `<span>` progress bar inside the products `<ol>` | `audit-after/a11y-axe.csv` | OPEN — pre-existing landing design, outside this change |
| KI-05 | P3 | `/en/blog/*` | Count words | ~800–1,500 words (initial target) | EN articles 539–766 words; VI 770–1,095 | `BILINGUAL_CONTENT_REPORT.md` | **ACCEPTED deviation** — reviewed in freeze: each article is complete (intro, analysis, examples, conclusion, sources where claims are made); not padded |
| KI-06 | P3 | `/en/` | Read the drawn mockups | English only | Mockup illustration shows names "Daniel Nguyễn", "Bảo Anh" (`components/mockups.tsx`) | parity scan | OPEN — pre-existing decorative illustration |
| KI-07 | P3 | `/404/` | Open `/404/` directly | Custom 404 | Next.js default not-found document is still exported at `out/404/index.html` (noindex, not linked); unknown URLs correctly get the custom `404.html` | route inventory | OPEN — pre-existing |
| KI-08 | P2 | build tooling | `npm audit --omit=dev` | 0 advisories | `next@15.5.28` (moderate: image optimiser, Edge runtime, self-hosted response forwarding) + bundled `postcss@8.4.31` (high: CSS stringify / source maps). Not exploitable in this static export (no server, no image optimiser, CSS is first-party) | `RELEASE_MANIFEST.md` | OPEN — fix needs a major Next upgrade; not done in freeze (owner) |
| KI-09 | P3 | repo | `npx eslint` | Lint PASS | **LINT — NOT CONFIGURED / NOT TESTED** (no ESLint config/dependency); `tsc --noEmit` strict PASS | — | OPEN |
| KI-10 | P1 for public Beta | `/contact/`, `/en/contact/` | Open contact page | Official channel | "Kênh liên hệ chính thức đang được cập nhật" (by design until configured) | `CONTACT_CONFIGURATION.md` | **OWNER ACTION REQUIRED — OFFICIAL CONTACT EMAIL** |
| KI-11 | P2 | `/terms/`, `/privacy/`, `/cookies/` (+EN) | Open via footer | Approved policies | Drafts with banner, `noindex`, not in sitemap — but publicly reachable (noindex is not access control) | `LEGAL_CONTENT_APPROVAL_REQUIRED.md` | OWNER DECISION — allow drafts on production or hold |
| KI-12 | P3 | all | Share a page | 1200×630 card | OG image is the square logo (pre-existing) | `lib/seo.ts` | OPEN |
| KI-13 | P3 | `/en/*` | View static HTML without JS | `lang="en"` | Static HTML has `lang="vi"` (single root layout); an inline script sets `en` before first paint | `app/layout.tsx` | ACCEPTED (architecture unchanged in freeze) |
| KI-14 | P3 | `/`, `/en/` | Screen reader on testimonials / audience marquee | Each item read once | Marquee rows duplicate items for the loop (pre-existing pattern) | `Testimonials.tsx`, `Stats.tsx` | OPEN |
| KI-15 | — | production | — | — | **PRODUCTION VERIFICATION — NOT TESTED** (host blocked from this environment) | — | Run `scripts/production-smoke.mjs` after deploy |

No P0 issues. No open P1 within the authorised scope (KI-10 depends only on owner configuration).
