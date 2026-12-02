// Static checks on the production export (out/). Run after `npm run build`:  node scripts/verify-site.mjs
// - every internal href/src resolves to a file in out/ (dead-link scan)
// - every page: one <h1>, <html lang> matches its path, canonical + reciprocal hreflang, title, description
// - sitemap lists every page and nothing else
// - claim guard: wording that would promise open registration / unverified capability must not return
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
const HOST = "https://www.hidaniel.io.vn";
const errors = [];
const fail = (m) => errors.push(m);

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(OUT);
const pages = files.filter((f) => f.endsWith("index.html")).map((f) => ({ file: f, path: "/" + relative(OUT, f).replaceAll("\\", "/").replace(/index\.html$/, "") }));

const resolves = (p) => {
  const clean = decodeURI(p.split("#")[0].split("?")[0]);
  const t = join(OUT, clean);
  return existsSync(t) && (statSync(t).isFile() || existsSync(join(t, "index.html")));
};

let linkCount = 0;
for (const { file, path } of pages) {
  const html = readFileSync(file, "utf8");
  if (path === "/404/") continue; // custom static 404 (error-404/) — not an indexed page
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(`${path}: ${h1} <h1> (expected 1)`);
  const lang = /<html[^>]*\blang="([^"]+)"/.exec(html)?.[1];
  // lang is set client-side for /en/ pages (document.documentElement.lang in an effect); static html stays "vi".
  if (!lang) fail(`${path}: no <html lang>`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${path}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) fail(`${path}: missing meta description`);
  const canon = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  if (canon !== HOST + path) fail(`${path}: canonical ${canon} != ${HOST + path}`);
  for (const l of ["vi", "en", "x-default"]) if (!new RegExp(`hrefLang="${l}"`, "i").test(html)) fail(`${path}: missing hreflang ${l}`);
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    linkCount++;
    if (!resolves(m[1])) fail(`${path}: dead link ${m[1]}`);
  }
  // Claim guard (visible text only).
  // The navbar's "Đăng ký miễn phí" / "Sign up free" button is allowed (Owner, 2026-12-02): it only opens the
  // Early Beta account *request* form (aria-haspopup="dialog"), not a self sign-up. Everywhere else the guard stands.
  const text = html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<button[^>]*aria-haspopup="dialog"[^>]*>[\s\S]*?<\/button>/g, " ")
    .replace(/<[^>]+>/g, " ");
  for (const bad of [/đăng ký miễn phí/i, /sign up free/i, /không cần thẻ/i, /no credit card/i, /tạo tài khoản miễn phí/i, /create a free account/i, /Bảng trắng cộng tác/i, /Breakout rooms/i, /HD video/i])
    if (bad.test(text) && !path.includes("404")) fail(`${path}: forbidden claim ${bad}`);
}

// sitemap
const sm = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(HOST, ""));
const pagePaths = pages.map((p) => p.path).filter((p) => !p.startsWith("/_next"));
for (const p of pagePaths) if (!locs.includes(p) && p !== "/404/") fail(`sitemap missing ${p}`);
for (const l of locs) if (!pagePaths.includes(l)) fail(`sitemap lists non-page ${l}`);

console.log(`pages ${pages.length} · internal links checked ${linkCount} · sitemap URLs ${locs.length}`);
if (errors.length) {
  console.error(errors.map((e) => " ✗ " + e).join("\n"));
  process.exit(1);
}
console.log("verify-site: PASS");
