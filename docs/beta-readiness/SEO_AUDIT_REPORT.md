# SEO_AUDIT_REPORT

Checked on the exported HTML (`out/`, 64 pages excluding `/404/`) with a script over every `index.html`, plus `out/sitemap.xml`.

| Item | Before (`0e1dba7`) | After | Evidence |
|---|---|---|---|
| Indexable public pages | 5 (`/`, `/en/`, `/lms/`, `/en/lms/`, `/blog/` placeholder) | 58 indexable + 6 legal drafts (noindex) | `PAGE_INVENTORY_BEFORE_AFTER.csv` |
| Unique `<title>` | `/blog/` reused generic title | 64/64 unique (VI/EN titles of blog index and demo made distinct) | script |
| Unique meta description | `/blog/` inherited the home description | 64/64 unique, 78–200 chars | script |
| Canonical | `/blog/` had none | 64/64, self-referencing, `https://www.hidaniel.io.vn` | script |
| hreflang vi / en / x-default (reciprocal) | `/blog/` vi-only | 64/64 pages; blog posts link to their translated slug | `<link rel="alternate" hrefLang=…>` |
| `<html lang>` | always `vi` in static HTML | `en` set before first paint on `/en/` (inline script) + after hydration | `app/layout.tsx` |
| Open Graph / Twitter | site defaults | per page; `og:type=article` + `article:published_time` on 24 posts | script |
| One `<h1>` per page | — | 64/64 | script |
| Images without `alt` | 0 | 0 (blog covers are decorative CSS, `aria-hidden`) | script |
| Structured data | Organization, WebSite, WebPage | + BreadcrumbList (all new pages), BlogPosting (24), Blog (2), FAQPage (help, solutions, demo — only questions visible on the page) | JSON-LD |
| Breadcrumbs (visible) | none | all new pages | `components/site/ui.tsx` |
| Sitemap | static, 5 URLs | generated at build (`app/sitemap.ts`): 58 URLs with hreflang alternates and lastmod; drafts excluded | `out/sitemap.xml` |
| robots.txt | allow `/`, disallow `/dan-platform/` | unchanged rules; comment documents the generated sitemap and noindex drafts | `public/robots.txt` |
| Drafts | — | `/terms/`, `/privacy/`, `/cookies/` (+EN): `noindex, follow`, not in sitemap | `lib/site.ts` `DRAFT_PAGES` |
| Internal linking | 33 unique links, 94 `#` placeholders | Footer + nav + in-page CTAs + related posts + breadcrumbs; 0 placeholders, 0 broken | `audit-after/links.csv` |
| Custom 404 | yes | unchanged (`error-404/`), still served for unknown URLs | interaction check |

## Not done / limits
- OG image is still the square logo (pre-existing note in `lib/seo.ts`): a 1200×630 social card per page type would improve sharing.
- No Search Console / analytics verification (none exists; adding tracking was out of scope).
- `out/404/index.html` (Next's default 404 document) is still exported next to the custom `404.html`; it is `noindex` and unreachable via links.
- Live-site checks (redirect apex → www, real HTTP status codes) could not be run from this environment.
