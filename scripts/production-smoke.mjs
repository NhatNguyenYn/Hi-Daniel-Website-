// Read-only smoke test for a DEPLOYED site (production or staging). Run it after deployment:
//   node scripts/production-smoke.mjs                       # https://www.hidaniel.io.vn
//   node scripts/production-smoke.mjs https://staging.example.com
// It only loads pages and follows links: no form is submitted, no email is sent, no account is created.
// Output: docs/beta-readiness/production-smoke/<timestamp>/ (summary.json + results.csv). Exit code 1 on any failure.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const BASE = (process.argv[2] || "https://www.hidaniel.io.vn").replace(/\/+$/, "");
const OUT = join("docs/beta-readiness/production-smoke", new Date().toISOString().replace(/[:.]/g, "-"));
mkdirSync(OUT, { recursive: true });

const rows = [];
const add = (area, target, ok, note = "") => rows.push({ area, target, result: ok ? "PASS" : "FAIL", note });

// 1. HTTPS + apex → www redirect
try {
  const r = await fetch("http://www.hidaniel.io.vn/", { redirect: "manual" });
  add("https", "http → https redirect", [301, 302, 307, 308].includes(r.status) && (r.headers.get("location") || "").startsWith("https://"), `status ${r.status} → ${r.headers.get("location")}`);
} catch (e) {
  add("https", "http → https redirect", false, e.message);
}
try {
  const r = await fetch("https://hidaniel.io.vn/", { redirect: "manual" });
  add("https", "apex → www redirect", [301, 302, 307, 308].includes(r.status) && (r.headers.get("location") || "").includes("www.hidaniel.io.vn"), `status ${r.status} → ${r.headers.get("location")}`);
} catch (e) {
  add("https", "apex → www redirect", false, e.message);
}

// 2. Sitemap: every URL returns 200 over HTTPS
let urls = [];
try {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace("https://www.hidaniel.io.vn", BASE));
  add("sitemap", "sitemap.xml", urls.length > 0, `${urls.length} URLs`);
} catch (e) {
  add("sitemap", "sitemap.xml", false, e.message);
}
for (const u of urls) {
  try {
    const r = await fetch(u);
    add("sitemap-url", u, r.status === 200 && r.url.startsWith("https://"), `status ${r.status}`);
  } catch (e) {
    add("sitemap-url", u, false, e.message);
  }
}
for (const p of ["/robots.txt", "/khong-ton-tai-smoke/"]) {
  const r = await fetch(BASE + p);
  add("special", p, p.includes("khong") ? r.status === 404 : r.status === 200, `status ${r.status}`);
}

// 3. Browser checks on key pages (desktop + mobile): console errors, failed requests, overflow, nav + footer links
const KEY = ["/", "/en/", "/solutions/", "/solutions/schools/", "/blog/", "/en/blog/", "/help/", "/contact/", "/demo/", "/lms/", "/en/help/", "/en/contact/"];
const browser = await chromium.launch();
const linkTargets = new Set();
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: vp });
  for (const path of KEY) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    page.on("pageerror", (e) => errs.push(e.message));
    page.on("requestfailed", (r) => r.url().startsWith(BASE) && errs.push("failed " + r.url()));
    const resp = await page.goto(BASE + path, { waitUntil: "networkidle" }).catch((e) => (errs.push(e.message), null));
    const info = await page
      .evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        links: [...document.querySelectorAll("header a[href], footer a[href]")].map((a) => a.href),
        hash: document.querySelectorAll('a[href="#"]').length,
      }))
      .catch(() => ({ overflow: true, links: [], hash: 0 }));
    info.links.filter((h) => h.startsWith(BASE)).forEach((h) => linkTargets.add(h.split("#")[0]));
    add(`page@${vp.width}`, path, resp?.status() === 200 && !errs.length && !info.overflow && info.hash === 0, [resp?.status(), info.overflow ? "horizontal overflow" : "", info.hash ? `${info.hash} href="#"` : "", ...errs].filter(Boolean).join(" | "));
    await page.close();
  }
  await ctx.close();
}
// Mobile menu
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.click("header button[aria-expanded]");
  await page.waitForTimeout(1500);
  const n = await page.locator("[data-lenis-prevent] a").count();
  add("mobile-menu", "/", n >= 6, `${n} links`);
  await page.close();
}
await browser.close();
for (const u of linkTargets) {
  const r = await fetch(u).catch(() => null);
  add("header/footer link", u, r?.status === 200, `status ${r?.status}`);
}

const csv = ["area,target,result,note", ...rows.map((r) => [r.area, r.target, r.result, `"${String(r.note).replace(/"/g, "'")}"`].join(","))].join("\n");
writeFileSync(join(OUT, "results.csv"), csv + "\n");
const summary = { base: BASE, at: new Date().toISOString(), total: rows.length, fail: rows.filter((r) => r.result === "FAIL").length };
writeFileSync(join(OUT, "summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
rows.filter((r) => r.result === "FAIL").forEach((r) => console.log("FAIL", r.area, r.target, r.note));
process.exit(summary.fail ? 1 : 0);
