# ROLLBACK_PLAN

Deployment model: every push to `main` runs `.github/workflows/deploy.yml` → static build → GitHub Pages. There is no server,
database or migration, so rollback is a pure code revert.

## Before release
- Baseline revision: `0e1dba7` (last commit on `main` before this work).
- All changes are on branch `claude/upbeat-johnson-r3m5oc`; nothing reaches production until it is merged to `main`.

## Roll back after release
1. Revert the merge commit on `main` (GitHub "Revert" button on the PR, or `git revert -m 1 <merge-sha>`), push to `main`.
2. The workflow redeploys the previous site automatically (~2–4 minutes). Or re-run the last good "Deploy to GitHub Pages" run from the Actions tab.
3. Verify `/`, `/en/`, `/lms/`, `/blog/` return 200 and the custom 404 still works.

## Partial rollback (keep pages, undo one area)
| Area | Files |
|---|---|
| Landing copy & CTAs | `content/vi.ts`, `content/en.ts`, `components/sections/*`, `components/Navbar.tsx`, `components/LmsPage.tsx` |
| New pages | `app/[page]`, `app/en/[page]`, `app/solutions`, `app/en/solutions`, `content/pages/`, `components/site/` |
| Blog | `app/blog`, `app/en/blog`, `content/blog/`, `components/blog/` |
| Sitemap | `app/sitemap.ts` (restore `public/sitemap.xml` from `0e1dba7` if needed: `git checkout 0e1dba7 -- public/sitemap.xml` and delete `app/sitemap.ts`) |

## Side effects to know
- New routes disappear on rollback; external links to them would hit the custom 404 (expected).
- No data, cookies or user state are created by the website, so nothing needs cleaning up.
- Repo Variables `CONTACT_EMAIL` / `CONTACT_PHONE` are ignored by the old code — harmless.

## Resuming website work after the Beta (RESUME POLICY: BETA CRITICAL FIXES ONLY until then)
1. Start from the frozen branch: `git fetch origin claude/upbeat-johnson-r3m5oc` (or from `main` once merged).
2. Read `docs/beta-readiness/FINAL_BETA_READINESS_REPORT.md` → "Post-Beta backlog" and `KNOWN_ISSUES.md`.
3. Install and verify the baseline: `npm ci && npm run build && node scripts/beta-audit.mjs --site out --report /tmp/audit` — expect the numbers in `audit-after/SUMMARY.json`.
4. Content lives in `content/` (landing `vi.ts`/`en.ts`, pages `content/pages/`, blog `content/blog/`); statuses `beta`/`roadmap` must be updated when products ship (`MUSE_RESERVED_SCOPE.md`).
5. Re-run the audit and the production smoke test after every change; keep the honesty rules in `AGENTS.md`.
