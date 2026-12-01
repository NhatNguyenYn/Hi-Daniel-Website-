# RELEASE_MANIFEST — Website Release Candidate

| Item | Value |
|---|---|
| Release candidate source (code under test) | `969915783c818969672f2721a17a4dbf1f1f7d6f` |
| Evidence commit | the commit that adds this file (documentation/evidence only on top of the RC source — no code change) |
| Branch | `claude/upbeat-johnson-r3m5oc` |
| Base (production `main` at start) | `0e1dba7` |
| Version | `package.json` 0.1.0 — unchanged (no version convention to bump) |
| Build command | `npm run build` (= `next build` + `node error-404/build.mjs`), clean (`rm -rf .next out` first) |
| Build environment | Linux container, Node v22.23.5, npm 10.9.9, no `NEXT_PUBLIC_*` variables set (same as current production config: LMS/Dan Platform/contact unset) |
| Build time (UTC) | 2026-12-01T17:31:58Z → 17:32:19Z, exit 0 |
| `package-lock.json` sha256 | `79b167bad740134b8f89bdfc8cddde0e7c00ae9cdced749e484dbeb7a8bab27c` |
| `out/` artifact | 190 files, 9.5 MB; sha256 of sorted per-file sha256 list: `8ad7698d4bdad5691f321907bd71d1fa0bb3f179ae96a62c9921ae4cf540b6a9` |
| Key dependencies | next 15.5.28, react/react-dom 19.3.1, tailwindcss 4.3.3, gsap 3.15.0, lenis 1.3.27, lucide-react 1.66.0, typescript 5.9.3 |
| Pages exported | 65 `index.html` (32 VI + 32 EN content routes + Next default `/404/`) + custom `404.html` + `sitemap.xml` (58 URLs) |
| First Load JS | landing 191 kB; content pages 181 kB; blog 178 kB; shared 103 kB |
| Typecheck | `tsc --noEmit` PASS |
| Lint | LINT — NOT CONFIGURED / NOT TESTED |
| Dependency audit (`npm audit --omit=dev`) | 2 advisories (next moderate, bundled postcss high) — not exploitable in static export; KI-08 |
| Functional audit | `audit-after/SUMMARY.json` (run on this exact build) |

## Commits on the branch (oldest → newest)
`32e39bd` content pages, blog, honest CTAs · `eae3070` a11y contrast + reports · `bf582b3` audit script checks ·
`d242810` production smoke script · `9699157` press download fix + audit refinements (**RC source**) · evidence commit.

## Deployment
Not deployed. `.github/workflows/deploy.yml` runs only on `push` to `main` or manual dispatch, so pushing the feature
branch does not deploy. Production deployment = owner merges to `main` (see `BETA_RELEASE_CHECKLIST.md`).
