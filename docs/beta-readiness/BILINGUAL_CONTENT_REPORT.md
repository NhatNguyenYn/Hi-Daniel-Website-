# BILINGUAL_CONTENT_REPORT

i18n architecture unchanged: Vietnamese at `/…/` (default, `x-default`), English at `/en/…/`. No new i18n library.

## How parity is enforced
| Content | Mechanism |
|---|---|
| Landing (`content/vi.ts`, `content/en.ts`) | `en: Dictionary` (type of `vi`) — TypeScript fails the build on any missing/extra field |
| Content pages (`content/pages/{vi,en}.ts`) | Both typed `SitePages` |
| Blog (`content/blog/{vi,en}/{a,b,c}.ts`) | Same `id`s in the same order (verified: identical id sequence); translations linked by `id`, each with its own native slug |
| Language switch | `PageShell` passes each page's own VI/EN URL → switch keeps the visitor on the same page; on blog posts it goes to the translated article |
| `<html lang>` | Inline script sets `lang="en"` before first paint on `/en/` paths; `hreflang` attributes on language links |

## Checks run
| Check | Result |
|---|---|
| `tsc --noEmit` (type parity) | PASS |
| Blog ids VI vs EN | PASS — 12 / 12, identical order |
| FAQ count VI vs EN | PASS — 46 / 46 (26 Help Center + 20 on solution/demo pages) |
| Vietnamese text inside the 32 exported `/en/` pages (scan for Vietnamese diacritics outside script/style) | 1 page flagged: `/en/` — names inside the pre-existing drawn product mockup (`components/mockups.tsx`: "Daniel Nguyễn", chat names). Decorative UI illustration, not copy; listed in KNOWN_ISSUES. All new pages: 0 |
| Every VI page has an EN counterpart | PASS — 32 VI content routes ↔ 32 EN routes (+ `/404/`) |
| hreflang reciprocal (vi / en / x-default) on every page and in sitemap | PASS (see SEO_AUDIT_REPORT) |

## Translation approach
Texts were written in Vietnamese first and adapted (not machine-translated) into English with the same meaning, structure and
statuses. Product names, status labels and honesty statements are identical in both languages. Currency on the EN pricing card
is the pre-existing USD value (owner to confirm — `OWNER_APPROVAL_REQUIRED.md` #8).

## Page-by-page status
All pages listed in `PAGE_INVENTORY_BEFORE_AFTER.csv` exist in both languages. Blog article lengths: VI 770–1,095 words
(whitespace-separated syllables), EN 539–766 words.
