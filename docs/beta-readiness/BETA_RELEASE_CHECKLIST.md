# BETA_RELEASE_CHECKLIST

## A. Release candidate (done here)
- [x] Final source revision fixed: `9699157` on `claude/upbeat-johnson-r3m5oc`
- [x] Clean production build PASS (`RELEASE_MANIFEST.md`)
- [x] Typecheck PASS · Lint NOT CONFIGURED / NOT TESTED
- [x] Playwright audit on the final build: 65/65 routes, 0 broken links, 0 placeholders, 0 wrong-language links, 130/130 buttons, 17/17 checks, 0 console errors, 455/455 viewport checks
- [x] No sign-up, trial, payment, auth or Muse-scope changes (`REGRESSION_TEST_REPORT.md`)
- [x] Evidence reviewed: no secrets, tokens, cookies, credentials or personal data in `audit-*`/`screenshots` (inventories contain site paths only; verified no `127.0.0.1`, e-mail or personal data)
- [x] Rollback plan (`ROLLBACK_PLAN.md`)
- [ ] Push branch — see final report (push status)

## B. Owner decisions before production (blocking items in **bold**)
- [ ] **Set `CONTACT_EMAIL` (and optionally `CONTACT_PHONE`) in repo Variables** — `CONTACT_CONFIGURATION.md`
- [ ] **Decide whether the legal DRAFT pages (`/terms/`, `/privacy/`, `/cookies/` + EN) may be publicly reachable** — they are noindex and bannered, but noindex is not access control (KI-11)
- [ ] Review AI-written content (24 blog articles, page copy) and spot-check citations
- [ ] Confirm reference pricing wording and plan features (`OWNER_APPROVAL_REQUIRED.md` #8)
- [ ] Review and merge the branch into `main` (merging deploys automatically)

## C. Deployment (owner)
1. Merge the PR / branch into `main` (no force push).
2. GitHub Actions "Deploy to GitHub Pages" runs; wait for green.
3. Run the production smoke test (below). Record results in `docs/beta-readiness/production-smoke/`.

## D. Production smoke test — PRODUCTION VERIFICATION: NOT TESTED until run
Automated (read-only, sends nothing):
```bash
node scripts/production-smoke.mjs https://www.hidaniel.io.vn
```
It checks: http→https and apex→www redirects; `sitemap.xml` and every listed URL (200, HTTPS); `robots.txt`; custom 404 status;
home, solutions, blog (VI/EN), help (VI/EN), contact (VI/EN), demo, LMS pages at 1440 px and 390 px (status, console/network errors,
horizontal overflow, no `href="#"`); every header/footer link target returns 200; mobile menu opens with ≥ 6 links.

Manual (5 minutes, desktop + phone):
- [ ] VI ↔ EN switch on home, a solution page and a blog post
- [ ] Header CTA "Liên hệ tư vấn" → `/contact/`; hero "Khám phá giải pháp" → `/solutions/`; "Tìm hiểu Beta Demo" → `/demo/`
- [ ] "Đăng nhập" goes to the configured LMS login (or `/lms/` if unset) — do not sign in with real data unless intended
- [ ] Contact page shows the official email once configured; click one "Viết email" (opens mail app; do not send)
- [ ] Footer: every link opens a page; Live/Studio/Insights show "Sắp ra mắt"; no social icons until configured
- [ ] HTTPS padlock; no mixed-content warnings in DevTools
