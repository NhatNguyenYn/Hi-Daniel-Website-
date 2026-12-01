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
