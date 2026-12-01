# OWNER_APPROVAL_REQUIRED

Decisions only the Product Owner can make. Nothing below was implemented beyond the safe default shown.

| # | Topic | Tag | Safe default in this change | What the owner needs to decide / provide |
|---|---|---|---|---|
| 1 | 4 functions reserved for Muse AI | DEFERRED — RESERVED FOR MUSE AI | Untouched; roadmap labels kept | Update statuses when accepted (`MUSE_RESERVED_SCOPE.md`) |
| 2 | Public account registration | DEFERRED — OWNER APPROVAL REQUIRED | All sign-up CTAs removed (header, mobile menu, hero, Starter plan, final CTA, `/lms/`) | Approve or keep closed; if approved, restore `lms:/register` links |
| 3 | Beta access / invitations / demo accounts | DEFERRED — OWNER APPROVAL REQUIRED | `/demo/` is information-only; no waitlist, no form | Decide the access process to describe |
| 4 | Trial policy ("Dùng thử 14 ngày") | DEFERRED — OWNER APPROVAL REQUIRED | Removed; Help Center says no self-service trial | Confirm whether a trial will exist |
| 5 | **Official contact channel** | OWNER ACTION REQUIRED | `/contact/` says "đang được cập nhật"; no address invented | Set repo Variables `CONTACT_EMAIL` (and `CONTACT_PHONE`) → buttons "Viết email" appear per topic. **Main blocker for Beta** |
| 6 | Official social media accounts | OWNER ACTION REQUIRED | Icons hidden | Add URLs to `footer.socials` in `content/vi.ts` / `en.ts` |
| 7 | Legal entity, legal texts | DRAFT — PENDING OWNER AND LEGAL REVIEW | Drafts, noindex | See `LEGAL_CONTENT_APPROVAL_REQUIRED.md` |
| 8 | Plans and prices | OWNER CONFIRMATION REQUIRED | Prices unchanged, labelled "tham khảo"; unverifiable plan features re-labelled | Confirm prices, limits (50 learners / 3 courses / unlimited), USD prices on EN, SLA/support terms |
| 9 | Marketing claims removed or re-worded | OWNER CONFIRMATION REQUIRED | See `CONTENT_INTEGRITY_REPORT.md` | If any figure/testimonial/partner is real, provide evidence and written permission to restore it |
| 10 | Sample courses on the home page | OWNER CONFIRMATION REQUIRED | Labelled "Khóa học mẫu · minh họa" | Keep as samples, replace with real catalogue, or hide the section |
| 11 | Site meta description mentions live classes / AI authoring | OWNER CONFIRMATION REQUIRED | Unchanged | Approve wording or replace |
| 12 | Mockup domains `app.hidaniel.vn` etc. (`content/media.ts`) | OWNER CONFIRMATION REQUIRED | Unchanged | Confirm official subdomains |
| 13 | LMS / Dan Platform public URLs | OWNER ACTION REQUIRED | Unset → `/lms/` explains not public; Dan buttons hidden | Set repo Variables `LMS_URL`, `DAN_PLATFORM_LOGIN_URL`, `DAN_PLATFORM_URL` when public |
| 14 | Password recovery wording | OWNER CONFIRMATION REQUIRED | Help says "use the recovery option on the product's sign-in page if available, otherwise your administrator" | Confirm the LMS / Dan Platform really offer self-service recovery |
| 15 | Blog articles (24 texts written by AI) | OWNER EDITORIAL REVIEW | Published under "Ban biên tập Hi Daniel!" | Review tone, facts and citations before production |
| 16 | Webinar programme | OWNER APPROVAL | Topics only, no dates/speakers | Provide dates, speakers, registration method when approved |
| 17 | Careers | OWNER APPROVAL | "No open positions" | Provide real openings when available |
| 18 | Logo downloads on `/press/` | OWNER APPROVAL | Existing public brand files offered | Confirm the logo may be distributed |
| 19 | Dependency security update (next 15.5.28 advisories) | OWNER APPROVAL | Not upgraded (major bump) | See `KNOWN_ISSUES.md` |
| 20 | **Production deployment** | OWNER APPROVAL | Pushed to feature branch only; nothing merged to `main` | Review, merge to `main` (triggers GitHub Pages deploy) |
