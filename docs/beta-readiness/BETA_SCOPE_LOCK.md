# BETA_SCOPE_LOCK — Hi Daniel! website

Source revision audited: `0e1dba7` (branch `claude/upbeat-johnson-r3m5oc`). Date: 2026-12-01.

## What this repository is

A **static marketing website** (Next.js 15 `output: "export"`, deployed to GitHub Pages by `.github/workflows/deploy.yml`).
It contains **no backend, no API, no database, no authentication, no user accounts and no product module code**.
Hi Daniel! LMS and Dan Platform are separate applications in other repositories; the website only links to them through
build-time URLs (`NEXT_PUBLIC_LMS_URL`, `NEXT_PUBLIC_DAN_PLATFORM_*`).

## In scope (done in this change)

| Area | Allowed action |
|---|---|
| Content pages | New pages: solutions (index + 4), about, contact, careers, press, help, webinars, developers, mobile, demo, terms, privacy, cookies — VI + EN |
| Blog | Index, 12 articles × VI/EN, categories, search, related posts, structured data |
| CTAs / links | Re-point every `#` placeholder and every public-registration CTA to a real page |
| Content integrity | Re-word, label or hide unverified claims on the landing page |
| SEO | Per-page metadata, canonical, hreflang, generated sitemap, noindex on drafts, JSON-LD |
| QA tooling | `scripts/beta-audit.mjs` (Playwright, local, sends nothing) |

## Locked — not touched

| Locked item | Status in this change |
|---|---|
| 4 product functions reserved for Muse AI | Not identified, not implemented, no module code touched — see `MUSE_RESERVED_SCOPE.md` |
| Public registration, trial, demo accounts, Beta self-service, waitlist | **Not created.** Every "sign up / try free / create account" CTA removed — `DEFERRED — OWNER APPROVAL REQUIRED` |
| Authentication / authorization / SSO / sessions | Unchanged (none in this repo). Login links to LMS / Dan Platform unchanged |
| Password recovery | Unchanged (lives in the LMS); website only explains where to find it |
| Payments, plan sign-up, price changes | Not created; prices unchanged (now labelled "indicative") |
| Contact data collection / backend / third-party forms | Not created. Contact page uses `mailto:` only when the owner sets a verified address |
| Analytics, tracking, cookie banner | Not added |
| Design tokens, logo, typography, colours, header/footer structure, animation system | Unchanged (`design-system/` not edited; tokens build not needed) |
| DNS, production deploy, release branch | Not touched. Work pushed only to `claude/upbeat-johnson-r3m5oc` |
| Legal texts as official commitments | Published only as **DRAFT — PENDING OWNER AND LEGAL REVIEW**, `noindex`, excluded from sitemap |
