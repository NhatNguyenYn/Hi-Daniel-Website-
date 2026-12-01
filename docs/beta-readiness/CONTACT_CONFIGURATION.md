# CONTACT_CONFIGURATION

`OWNER ACTION REQUIRED — OFFICIAL CONTACT EMAIL`

No official email or phone was found in the repository, so none is published and none was invented or derived from the domain.

## How it works (verified)
| Question | Answer |
|---|---|
| Variables | `NEXT_PUBLIC_CONTACT_EMAIL` (required to show a channel), `NEXT_PUBLIC_CONTACT_PHONE` (optional) — read in `lib/contact.ts` |
| Build time or runtime? | **Build time.** The site is a static export; values are inlined into the HTML. Changing them requires a new build/deploy. |
| Where to set for production | GitHub repo → **Settings → Secrets and variables → Actions → Variables** → create `CONTACT_EMAIL` (and optionally `CONTACT_PHONE`). Use *Variables*, not *Secrets* (the value is public). `.github/workflows/deploy.yml` passes them as `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_CONTACT_PHONE` to `npm run build`. |
| Local / other hosting | `NEXT_PUBLIC_CONTACT_EMAIL=… npm run build` or `.env.production.local` (not committed); see `.env.example`. |
| Validation | Email must match `name@domain.tld`; phone `+`, digits, spaces, `().-`, 6–20 chars. An invalid value **fails the build** with `NEXT_PUBLIC_CONTACT_EMAIL is not a valid value: …` (verified). |
| Unset (current) | `/contact/` and `/en/contact/` show the notice "Kênh liên hệ chính thức đang được cập nhật" / "Our official contact channel is being updated"; no `mailto:` links, no form (verified by audit check). |
| Set | The channel box shows the email (and phone, `tel:` link); each of the 7 topics gets a "Viết email / Write an email" button = `mailto:` with a pre-filled subject. Nothing is sent or stored by the website. |

## Local verification (2026-12-01, separate worktree, nothing sent)
- `NEXT_PUBLIC_CONTACT_EMAIL=hello@example.com NEXT_PUBLIC_CONTACT_PHONE="+84 000 000 000"` → build exit 0; `out/contact/index.html` contains `mailto:hello@example.com` and `mailto:hello@example.com?subject=%5BHi%20Daniel!%5D%20T%C6%B0%20v%E1%BA%A5n%20gi%E1%BA%A3i%20ph%C3%A1p` (…), `tel:+84000000000`; the "being updated" notice is gone. Same on `/en/contact/`.
- `NEXT_PUBLIC_CONTACT_EMAIL=not-an-email` → build exit 1 with the validation message.
- `example.com` is a reserved test domain; no link was clicked, no email sent.

## Owner steps
1. Create `CONTACT_EMAIL` (e.g. the mailbox you actually monitor) in the repo Variables; optionally `CONTACT_PHONE`.
2. Merge/deploy as usual (`main`) — the next build publishes it.
3. Open `/contact/` and check the address and one "Viết email" button.
