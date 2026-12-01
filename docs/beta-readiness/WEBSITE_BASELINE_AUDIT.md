# WEBSITE_BASELINE_AUDIT

Baseline: revision `0e1dba7` on `main` (2026-12-01), built locally with `npm run build` (no `NEXT_PUBLIC_LMS_URL`, no Dan Platform URLs — the
same configuration the docs describe for production). Machine-readable evidence: `audit-before/` (`ROUTE_INVENTORY.json`,
`LINK_INVENTORY.json`, `BUTTON_INVENTORY.json`, CSVs, `SUMMARY.json`) produced by `scripts/beta-audit.mjs`.

**Production comparison: NOT TESTED.** `www.hidaniel.io.vn` is blocked by this environment's network policy (proxy 403 / DNS
failure), so parity between the repository and the live site could not be verified. The `public/sitemap.xml` comments record
a manual check on 2026-11-06 that `/`, `/blog/`, `/lms/`, `/en/`, `/en/lms/` returned 200 and `/en/blog/` 404.

## 1. Repository and architecture

| Item | Finding |
|---|---|
| Framework | Next.js 15.5 App Router, `output: "export"`, `trailingSlash: true`, React 19, TypeScript 5.8 strict |
| Styling | Tailwind CSS 4 + shared design system (`design-system/`: tokens.json → generated theme/tokens CSS, components.css) |
| Animation | GSAP 3 (ScrollTrigger, SplitText) + Lenis smooth scroll; `prefers-reduced-motion` handled; off-screen loops paused |
| i18n | Two dictionaries `content/vi.ts`, `content/en.ts` (same type); routes `/` and `/en/`; `Navbar` `alternates` prop for language switch |
| Routes | 5 pages: `/`, `/en/`, `/lms/`, `/en/lms/`, `/blog/` (placeholder "sắp ra mắt", VI only, no metadata of its own) + custom 404 (`error-404/`, minigame) |
| Shared UI | `Navbar`, `Footer`, `SmartLink` (basePath-aware), `Logo`, `mockups.tsx`, `anim/SplitReveal` |
| Backend / API | **None.** No server code, no API routes, no database, no forms |
| Authentication | **None in this repo.** "Đăng nhập" links to LMS `/login` (or `/lms/` when the LMS URL is unset); Dan Platform login link only when configured |
| SEO | `lib/seo.ts`: metadataBase, canonical + hreflang, OG/Twitter, JSON-LD (Organization, WebSite, WebPage). Static `public/sitemap.xml` (5 URLs) and `robots.txt` (disallow `/dan-platform/`) |
| Deploy | GitHub Actions → GitHub Pages on push to `main` |
| Tests / lint | **No test suite, no ESLint config.** Only `tsc` via `next build` |

## 2. Findings (classified)

| # | Component | Status | Detail |
|---|---|---|---|
| B1 | 15 footer column links (Live, Studio, Insights, Mobile, 4 solutions, Help, Webinar, API docs, 4 company links) | PLACEHOLDER | `href="#"` (`Footer.tsx` fallback `l.href ?? "#"`) |
| B2 | 3 legal links (Điều khoản, Bảo mật, Cookie) | PLACEHOLDER | `href="#"` |
| B3 | 4 social icons | PLACEHOLDER | `href="#"`, no verified accounts |
| B4 | Pricing "Dùng thử 14 ngày", "Nói chuyện với chúng tôi" | PLACEHOLDER | `href="#"` |
| B5 | Final CTA "Đặt lịch demo" | PLACEHOLDER | `href="#"` |
| B6 | "Đăng ký miễn phí" (header, mobile menu), "Bắt đầu miễn phí" (hero, Starter), "Tạo tài khoản miễn phí" | INCORRECT DESTINATION / DEFERRED — OWNER APPROVAL | Public-registration CTAs (`lms:/register`); with no LMS URL they land on `/lms/` which says the LMS is not public |
| B7 | "Xem demo 2 phút" | INCORRECT DESTINATION | No video exists; scrolls to `#products` |
| B8 | Hero badge "Hi Daniel! 2.0 với trợ giảng AI" | UNSUPPORTED CLAIM | No AI assistant shipped |
| B9 | "Khóa học" (nav), "Xem tất cả khóa học" | INCORRECT DESTINATION | LMS not public → `/lms/` (same as the "LMS" link) |
| B10 | EN nav "Blog" | INCORRECT DESTINATION | Points to the Vietnamese `/blog/`; `/en/blog/` does not exist (404) |
| B11 | `/blog/` | PLACEHOLDER | "Blog — sắp ra mắt / Coming soon", inherits home OG metadata, no canonical |
| B12 | Stats, partner logos, testimonials, course data, plan features | MISSING EVIDENCE | See `CONTENT_INTEGRITY_REPORT.md` |
| B13 | Pages referenced by the footer (solutions ×4, about, contact, careers, press, help, webinars, API docs, mobile, terms, privacy, cookies) | MISSING CONTENT | No route |
| B14 | Language switch | PASS | Keeps the page on `/lms/` ↔ `/en/lms/`; landing ↔ landing |
| B15 | Mobile menu | PASS | Opens, lists links, closes; scroll lock |
| B16 | Pricing monthly/yearly toggle | PASS (functional) | Buttons lacked `aria-pressed` (accessibility) |
| B17 | Custom 404 | PASS | Served for unknown URLs |
| B18 | Cookies / storage on normal pages | PASS | None set |
| B19 | `<html lang>` on EN pages | ISSUE | Static HTML always `lang="vi"`; corrected only after hydration |
| B20 | 4 product modules (Live, Studio, Insights) + LMS/Dan Platform internals | DEFERRED — MUSE / out of repo | Not in this repository |
| B21 | Public registration, trial, Beta access | DEFERRED — OWNER APPROVAL | — |

Baseline metrics are in `CONTENT_COMPLETION_REPORT.md` §Metrics (from `audit-before/SUMMARY.json`).
