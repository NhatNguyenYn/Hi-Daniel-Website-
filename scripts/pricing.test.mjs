// PRICING-V1.0 tests. Run: npm test  (Node ≥ 22.18 loads the .ts sources directly)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as P from "../config/pricing.ts";
import { pricingVi } from "../content/pricing.vi.ts";
import { pricingEn } from "../content/pricing.en.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

test("official monthly and annual prices", () => {
  assert.equal(P.PRICING_VERSION, "PRICING-V1.0");
  assert.equal(P.CURRENCY, "VND");
  const expected = { free: [0, 0], plus: [149_000, 1_490_000], pro: [349_000, 3_490_000], ultra: [549_000, 5_490_000] };
  for (const [id, [m, a]] of Object.entries(expected)) {
    assert.equal(P.PLANS[id].monthly, m, `${id} monthly`);
    assert.equal(P.PLANS[id].annual, a, `${id} annual`);
  }
  assert.equal(P.RECOMMENDED_PLAN, "pro");
});

test("yearly maths: pay 10 months, use 12", () => {
  const eq = { plus: 124_167, pro: 290_833, ultra: 457_500 };
  const save = { plus: 298_000, pro: 698_000, ultra: 1_098_000 };
  for (const id of ["plus", "pro", "ultra"]) {
    assert.equal(P.PLANS[id].annual, P.PLANS[id].monthly * 10);
    assert.equal(P.monthlyEquivalent(P.PLANS[id]), eq[id]);
    assert.equal(P.annualSavings(P.PLANS[id]), save[id]);
  }
  assert.equal(P.annualSavingsPercent(), 16.7);
  assert.equal(P.formatPercent(16.7, "vi"), "16,7%");
  assert.equal(P.formatPercent(16.7, "en"), "16.7%");
});

test("VND formatting is the same in every locale", () => {
  assert.equal(P.formatVnd(149_000), "149.000 VND");
  assert.equal(P.formatVnd(1_490_000), "1.490.000 VND");
  assert.equal(P.formatVnd(0), "0 VND");
});

test("nothing is sold or promoted without Owner approval", () => {
  assert.equal(P.SALES.checkoutEnabled, false);
  assert.equal(P.SALES.registrationEnabled, false);
  assert.equal(P.SALES.checkoutUrl, null);
  const f = P.PROMOTIONS.foundingMembers;
  assert.equal(f.enabled, false, "Founding Members stays off by default");
  assert.equal(f.stackableWithAnnual, false);
  assert.deepEqual(f.monthly, { plus: 119_000, pro: 279_000, ultra: 439_000 });
  assert.equal(f.seats, 100);
  assert.equal(f.durationMonths, 12);
  assert.equal(P.LIMITS_STATUS, "PROPOSED");
});

test("product architecture: one platform, PLAY inside it, exactly five tools", () => {
  assert.deepEqual([...P.TOOLS], ["lms", "insight", "studio", "live", "access"]);
  assert.ok(!P.TOOLS.includes("danPlay"));
  // Nothing is marked as generally available yet.
  for (const [k, v] of Object.entries(P.AVAILABILITY)) assert.notEqual(v, "available", k);
});

test("resource limits match the proposed policy", () => {
  assert.deepEqual(P.LIMITS.activeClasses, { free: 3, plus: 20, pro: 100, ultra: 300 });
  assert.deepEqual(P.LIMITS.activeLearners, { free: 50, plus: 300, pro: 1000, ultra: 3000 });
  assert.deepEqual(P.LIMITS.lmsCourses, { free: 1, plus: 10, pro: 50, ultra: 200 });
  assert.deepEqual(P.LIMITS.storageGb, { free: 1, plus: 10, pro: 50, ultra: 150 });
  assert.deepEqual(P.LIMITS.aiCredits, { free: "trial", plus: 1, pro: 3, ultra: 6 });
});

const shape = (o) =>
  Array.isArray(o) ? `[${o.length}${o.length && typeof o[0] === "object" ? shape(o[0]) : ""}]` : o && typeof o === "object" ? `{${Object.keys(o).sort().map((k) => `${k}:${shape(o[k])}`).join(",")}}` : typeof o;

test("VI and EN copy have the same keys and list lengths", () => {
  assert.equal(shape(pricingEn), shape(pricingVi));
  assert.equal(pricingVi.faq.items.length, 15);
});

test("every config key has copy in both languages", () => {
  for (const c of [pricingVi, pricingEn]) {
    for (const plan of Object.values(P.PLANS)) {
      for (const b of plan.benefits) assert.ok(c.benefits[b.key], `benefit ${b.key}`);
      assert.ok(c.cta[plan.cta.launch] && c.cta[plan.cta.fallback]);
    }
    for (const r of [...P.SUMMARY, ...P.GROUPS.flatMap((g) => g.rows)]) {
      assert.ok(c.compare.rows[r.key], `row ${r.key}`);
      for (const lv of Object.values(r.values)) assert.ok(c.compare.levels[lv], `level ${lv}`);
    }
    for (const g of P.GROUPS) assert.ok(c.compare.groups[g.key], `group ${g.key}`);
    for (const k of Object.keys(P.LIMITS)) assert.ok(c.limits.rows[k], `limit ${k}`);
    for (const cap of P.ENTERPRISE.capabilities) assert.ok(c.enterprise.capabilities[cap.key], `capability ${cap.key}`);
    for (const k of P.AI_CREDITS.plannedUi) assert.ok(c.ai.plannedUi[k], `ai ui ${k}`);
    for (const [plan, items] of Object.entries(P.PREVIEW_HIGHLIGHTS)) {
      for (const h of items) assert.ok(c.preview.highlights[h.key], `preview highlight ${h.key}`);
      if (plan !== "enterprise") assert.ok(c.preview.audiences[plan], `preview audience ${plan}`);
    }
    for (const s of ["available", "closedBeta", "comingSoon", "planned", "notVerified"]) assert.ok(c.status[s] && c.statusLegend[s]);
  }
});

test("copy makes no forbidden claims and holds no hard-coded prices", () => {
  // The only allowed mentions are the explicit denials ("no plan includes unlimited …").
  const denials = [/No plan includes unlimited (storage|AI)\./g, /Không có gói nào lưu trữ không giới hạn\./g, /Không gói nào có AI không giới hạn\./g, /Not a lifetime price/g];
  const text = denials.reduce((s, re) => s.replace(re, ""), JSON.stringify([pricingVi, pricingEn]));
  for (const bad of [/unlimited/i, /không giới hạn/i, /most popular/i, /phổ biến nhất/i, /lifetime/i, /trọn đời(?!;)/i, /\d{2,3}\.\d{3}/])
    assert.ok(!bad.test(text), `forbidden: ${bad}`);
});

test("no stale prices anywhere in the site source", () => {
  const stale = [/499\.000/, /399\.000/, /Tiết kiệm 20%/, /Save 20%/, /"Starter"/];
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  const files = ["app", "components", "content", "lib", "config"].flatMap((d) => walk(join(root, d))).filter((f) => /\.(tsx?|mjs)$/.test(f));
  for (const f of files) {
    const s = readFileSync(f, "utf8");
    for (const re of stale) assert.ok(!re.test(s), `${f} contains ${re}`);
  }
});

test("homepage preview reads the shared config and links to the pricing page", () => {
  assert.deepEqual(Object.keys(P.PREVIEW_HIGHLIGHTS).sort(), [...P.PLAN_IDS, "enterprise"].sort());
  assert.equal(pricingVi.preview.title, "Đơn giản, minh bạch, phù hợp mọi quy mô.");
  assert.equal(pricingEn.preview.title, "Simple, transparent pricing for every scale.");
  assert.equal(pricingVi.preview.details, "Xem thêm chi tiết");
  assert.equal(pricingEn.preview.details, "View Full Pricing Details");
  assert.ok(!/\d/.test(pricingVi.preview.save.replace("{percent}", "")), "save badge takes its % from config");
  const home = readFileSync(join(root, "components/sections/Pricing.tsx"), "utf8");
  assert.ok(home.includes("@/config/pricing"), "preview imports the central config");
  assert.ok(!/\d{2,3}[.,_]\d{3}/.test(home), "no hard-coded prices in the preview");
  assert.ok(!/Phổ biến nhất|Most popular/i.test(home));
});

test("details link keeps language and billing choice", () => {
  // lib/pricing.ts uses the @/ alias (not loadable by plain Node), so check its source; the browser check covers runtime.
  const lib = readFileSync(join(root, "lib/pricing.ts"), "utf8");
  assert.match(lib, /pricingPath\[locale\]\}\$\{billing === "yearly" \? "\?billing=yearly" : ""\}#\$\{PLANS_ANCHOR\}/);
  assert.match(lib, /PLANS_ANCHOR = "plans"/);
  const page = readFileSync(join(root, "components/PricingPage.tsx"), "utf8");
  assert.ok(page.includes("id={PLANS_ANCHOR}") && page.includes("billingFromSearch(window.location.search)"));
});
