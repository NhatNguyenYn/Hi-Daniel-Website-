# REGRESSION_TEST_REPORT

Baseline `0e1dba7` vs Release Candidate source `9699157` (see `RELEASE_MANIFEST.md`). **Result: no regression found.** Same audit script on both builds
(`audit-before/`, `audit-after/`), plus source-diff review.

## Out-of-scope areas — must be unchanged
| Area | Method | Result |
|---|---|---|
| LMS link logic (`lib/lms.ts`, `lib/lms-url.ts`), build-time URL validation (`next.config.ts`) | `git diff 0e1dba7 -- …` | **No change** |
| Dan Platform links (`lib/dan-platform*.ts`, `DanPlatform.tsx`) | git diff | **No change** |
| "Đăng nhập" / "Log in" → `lms:/login` (header, mobile menu, `/lms/`) | Source + link inventory | **Unchanged** (falls back to `/lms/` while the LMS URL is unset, as before) |
| Password recovery | Not in this repo (LMS) | Not touched |
| Authentication / authorisation / sessions / SSO | None in this repo | **No change** (G10) |
| Registration | `lms:/register` no longer referenced anywhere in components/content | **No sign-up link** (G11) |
| Design tokens / generated CSS (`design-system/`) | git diff | **No change** |
| Custom 404 + minigame (`error-404/`) | git diff + audit check "Unknown URL serves the custom 404" | **No change**, PASS |
| Deploy workflow | git diff | Only adds two optional `vars` (`CONTACT_EMAIL`, `CONTACT_PHONE`); triggers unchanged (`push: main`, manual) |
| robots.txt rules | git diff | Rules unchanged; comment added |

## Behaviour regression (before → after, same script)
| Check | Before | After |
|---|---|---|
| Mobile menu opens/closes | PASS | PASS |
| Mobile menu link navigates | PASS | PASS |
| Language switch keeps page | PASS | PASS |
| Pricing monthly/yearly toggle | PASS | PASS |
| Custom 404 for unknown URL | PASS | PASS |
| No cookies / storage on normal pages | PASS | PASS |
| Horizontal overflow (7 viewports) | 0 / 42 | 0 / 455 |
| Console / page errors | 0 | 0 |
| Keyboard focus visible (first 12 Tab stops / page) | 54 / 54 | 768 / 768 |

## Landing page changes (intentional, content-only)
Hero, stats, products, features, courses, testimonials, pricing, final CTA and footer keep their layout and animations;
only copy, link targets and labels changed (see `CONTENT_INTEGRITY_REPORT.md`). Pinned/horizontal-scroll sections
(products, courses) were exercised by the audit's full-page scroll at all 7 viewports.

## Not available
Unit / integration / existing E2E suites: **none exist in the repository** (NOT TESTED — nothing to run).
ESLint: **LINT — NOT CONFIGURED / NOT TESTED**. TypeScript strict `tsc --noEmit`: PASS.
