# LEGAL_CONTENT_APPROVAL_REQUIRED

`DRAFT — PENDING OWNER AND LEGAL REVIEW`

Pages: `/terms/`, `/privacy/`, `/cookies/` and `/en/terms/`, `/en/privacy/`, `/en/cookies/`.
Source: `content/pages/vi.ts` and `content/pages/en.ts` (keys `terms`, `privacy`, `cookies`).

Current protection while pending:
- A visible banner "BẢN DỰ THẢO — CHỜ CHỦ SỞ HỮU VÀ BỘ PHẬN PHÁP LÝ XEM XÉT" / "DRAFT — PENDING OWNER AND LEGAL REVIEW" on every legal page.
- `<meta name="robots" content="noindex, follow">` and excluded from `sitemap.xml` (`DRAFT_PAGES` in `lib/site.ts`).
- Linked from the footer so visitors can read them (previously the footer links were `#`).

To publish officially: complete the table below, update the texts, remove the page from `DRAFT_PAGES`, remove the draft banner (`Legal` in `components/site/pages.tsx`) and rebuild.

## Information the owner must confirm

| # | Item | Where it is needed | Current text |
|---|---|---|---|
| 1 | Legal entity name (company / household business / individual), tax code, registered address | Terms §10, Privacy §1 & §10 | "will be added once confirmed" |
| 2 | Person/department responsible for personal-data protection | Privacy §10 | not stated |
| 3 | Official contact email (and phone) for legal/privacy requests | Terms §10, Privacy §10, Contact page | `NEXT_PUBLIC_CONTACT_EMAIL` unset → "being updated" |
| 4 | Hosting provider of www.hidaniel.io.vn (workflow deploys to GitHub Pages; custom domain/CDN to confirm) | Privacy §2 | "hosting provider" (unnamed) |
| 5 | Server-log retention period at the hosting provider | Privacy §2 | not stated |
| 6 | Applicable law and jurisdiction; whether Decree 13/2023/ND-CP and the Personal Data Protection Law apply and how | Privacy §8, Terms | "Vietnamese personal-data-protection law… scope confirmed by legal review" |
| 7 | Data-subject rights procedure and response time | Privacy §8 | general statement only |
| 8 | Product privacy policies (LMS, Dan Platform): data collected, retention, processors, children's consent flow with schools | Privacy §5–6 (referenced) | "set out in each product's own policy" |
| 9 | Whether any AI provider will process user data, which one, where | Privacy §7 | "currently none" |
| 10 | Liability limitation wording and governing law | Terms §6 | generic draft |
| 11 | Licensing of blog content / logo usage terms | Terms §4–5, Press page | generic draft |
| 12 | Effective date of the official version | All | "Last updated 01/12/2026" (draft date) |

## Facts verified from code (basis of the drafts)

| Claim in draft | Evidence |
|---|---|
| No forms, no analytics, no ads, no third-party tracking | `grep` of repo: no `<form>`, no gtag/analytics/pixel scripts; Playwright: no third-party requests on content pages |
| No cookies set | Playwright check "Site sets no cookies and no storage on normal pages" = PASS (`audit-after/interactions.csv`) |
| 404 page stores language in `localStorage` key `hd404.lang` | `error-404/game.js` (`store.set("hd404.lang", …)`) |
| 404 page loads Google Fonts at runtime | `error-404/404.html` `<link href="https://fonts.googleapis.com/…">`; other pages self-host the font via `next/font` |
| "Google Fonts sets no cookies" | Google Fonts FAQ statement — **owner/legal should re-verify** (could not be fetched from this environment) |
| Website stores no passwords | No auth code in repo; login links go to LMS / Dan Platform |
