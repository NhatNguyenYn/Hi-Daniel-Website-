# MUSE_RESERVED_SCOPE

`DEFERRED — RESERVED FOR MUSE AI`

The Product Owner will build four product functions with Muse AI. Their list was **not provided** and was **not inferred**.

## What this change did and did not do

- This repository contains no product module code (LMS, Live, Studio, Insights, Dan Platform live elsewhere). No module, API
  contract, permission model, data model or business rule was created or modified.
- Product status on the website was **kept as found**: Hi Daniel! LMS = product page `/lms/` (features already listed there);
  Dan Platform = landing section (buttons appear only when its URLs are configured); Live / Studio / Insights = "Coming soon"
  (now also in the footer, as plain text with a "Coming soon" badge instead of dead `#` links).
- No product pages were created for Live, Studio or Insights (that would simulate unfinished modules).
- Marketing copy that described Live / Studio / Insights / AI features as available was re-labelled **roadmap**
  ("Định hướng phát triển" / "On the roadmap"); nothing about their design or scope was decided.

## Items that depend on the Muse functions (owner to update later)

| Where | What to update when a function ships |
|---|---|
| `content/vi.ts` / `en.ts` → `products.items`, `features.items` (`roadmap: true`) | Remove the roadmap label once accepted |
| `content/pages/*.ts` → cards with `status: "roadmap"` | Change to `"beta"` / `"available"` with verified wording |
| Footer `Live`, `Studio`, `Insights` | Add `href` when a product page exists |
| `/demo/` "What can be demonstrated" | Add the function once it passes acceptance |
| Blog posts mentioning Studio / Live / Insights as "in development" | Update or add an announcement post |
