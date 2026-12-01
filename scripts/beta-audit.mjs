// Functional audit of the exported static site (out/) with Playwright.
// Usage:
//   npm run build
//   node scripts/beta-audit.mjs --site out --report docs/beta-readiness/audit-after [--screens docs/beta-readiness/screenshots] [--viewports all]
// It serves the folder locally (no network access needed), visits every exported page and records:
//   routes (status, title, h1, canonical, robots, hreflang), every <a> and <button>, broken internal links and
//   anchors, placeholder links, console/page errors, horizontal overflow per viewport, interactive checks
//   (mobile menu, language switch, pricing toggle, accordions, search/filter), keyboard focus visibility.
// Nothing is sent anywhere: external links are only listed (status NOT TESTED).
import { createServer } from "node:http";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { createRequire } from "node:module";

// Uses the Playwright already installed on the machine (global) or in node_modules; it is not a project dependency.
const { chromium } = createRequire(import.meta.url)("playwright");

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]?.startsWith("--") ? true : all[i + 1] ?? true]] : acc), []),
);
const SITE = resolve(args.site || "out");
const REPORT = resolve(args.report || "docs/beta-readiness/audit");
const SCREENS = args.screens ? resolve(args.screens) : null;
const ALL_VIEWPORTS = args.viewports === "all";
mkdirSync(REPORT, { recursive: true });
if (SCREENS) mkdirSync(SCREENS, { recursive: true });

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain", ".woff2": "font/woff2", ".json": "application/json", ".jpg": "image/jpeg", ".webp": "image/webp" };

function fileFor(pathname) {
  const p = decodeURIComponent(pathname.split("?")[0]);
  const candidates = p.endsWith("/") ? [join(SITE, p, "index.html")] : [join(SITE, p), join(SITE, p + ".html"), join(SITE, p, "index.html")];
  return candidates.find((c) => c.startsWith(SITE) && existsSync(c) && statSync(c).isFile()) ?? null;
}

const server = createServer((req, res) => {
  const f = fileFor(new URL(req.url, "http://x").pathname);
  if (!f) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    return res.end(existsSync(join(SITE, "404.html")) ? readFileSync(join(SITE, "404.html")) : "404");
  }
  res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

// Route inventory = every exported index.html (plus 404.html).
const routes = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "_next") continue;
      walk(full);
    } else if (name === "index.html") routes.push("/" + relative(SITE, dir).split("\\").join("/") + (dir === SITE ? "" : "/"));
  }
})(SITE);
routes.sort();

const VIEWPORTS = ALL_VIEWPORTS
  ? [1920, 1440, 1280, 1024, 768, 390, 375].map((w) => ({ width: w, height: w > 1000 ? 900 : 844 }))
  : [{ width: 1440, height: 900 }, { width: 390, height: 844 }];

const browser = await chromium.launch();
const routeRows = [];
const linkRows = [];
const buttonRows = [];
const consoleRows = [];
const overflowRows = [];
const focusRows = [];
const htmlCache = new Map();

async function htmlOf(path) {
  if (!htmlCache.has(path)) {
    const r = await fetch(ORIGIN + path);
    htmlCache.set(path, { status: r.status, html: await r.text(), finalPath: new URL(r.url).pathname });
  }
  return htmlCache.get(path);
}

async function newPage(viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, reducedMotion: opts.reducedMotion ?? "no-preference" });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => {
    if (!r.url().startsWith(ORIGIN)) return; // external requests are expected to fail offline
    errors.push(`requestfailed: ${r.url()}`);
  });
  page.on("response", (r) => r.url().startsWith(ORIGIN) && r.status() >= 400 && !r.url().endsWith(".txt") && errors.push(`http ${r.status()}: ${r.url().replace(ORIGIN, "")}`));
  return { ctx, page, errors };
}

let done = 0;
async function auditRoute(route) {
  const { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  process.stderr.write(`route ${++done}/${routes.length}: ${route}\n`);
  const resp = await page.goto(ORIGIN + route, { waitUntil: "networkidle" });
  // Scroll through the page so scroll-triggered code runs too.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => {
    const meta = (sel, attr = "content") => document.querySelector(sel)?.getAttribute(attr) ?? "";
    const text = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    const area = (el) => el.closest("header") ? "header" : el.closest("footer") ? "footer" : el.closest("[data-lenis-prevent]") ? "mobile-menu" : el.closest("nav[aria-label]") ? "breadcrumb" : "main";
    return {
      title: document.title,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.replace(/\s+/g, " ").trim()),
      lang: document.documentElement.lang,
      canonical: meta('link[rel="canonical"]', "href"),
      robots: meta('meta[name="robots"]'),
      description: meta('meta[name="description"]'),
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => `${l.hreflang}=${l.getAttribute("href")}`),
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
        try {
          const j = JSON.parse(s.textContent);
          return (Array.isArray(j) ? j : [j]).map((x) => x["@type"]);
        } catch {
          return ["INVALID"];
        }
      }),
      words: document.querySelector("main")?.innerText.split(/\s+/).filter(Boolean).length ?? 0,
      lorem: /lorem ipsum/i.test(document.body.innerText),
      imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
      imgsBroken: [...document.querySelectorAll("img")].filter((i) => i.complete && i.naturalWidth === 0).length,
      hrefHash: [...document.querySelectorAll('a[href="#"]')].length,
      links: [...document.querySelectorAll("a")].map((a) => ({ href: a.getAttribute("href"), text: text(a), area: area(a), target: a.target, hreflang: a.getAttribute("hreflang") })),
      buttons: [...document.querySelectorAll("button, [role=button], summary")].map((b, i) => ({
        i,
        tag: b.tagName.toLowerCase(),
        text: text(b),
        area: area(b),
        disabled: b.disabled === true,
        visible: !!(b.offsetWidth || b.offsetHeight),
      })),
    };
  });
  routeRows.push({ route, status: resp?.status() ?? 0, ...info, linkCount: info.links.length, buttonCount: info.buttons.length, links: undefined, buttons: undefined });

  for (const l of info.links) {
    const href = l.href ?? "";
    let status = "PASS";
    let note = "";
    if (!href || href === "#" || href.startsWith("javascript:")) {
      status = "PLACEHOLDER";
      note = "href is empty, # or javascript:";
    } else if (/^(mailto|tel):/.test(href)) {
      status = "NOT TESTED";
      note = "mailto/tel link (not activated in tests)";
    } else if (/^https?:/.test(href) && !href.startsWith(ORIGIN)) {
      status = "NOT TESTED";
      note = "external link (no network access in audit)";
    } else {
      const u = new URL(href, ORIGIN + route);
      const target = await htmlOf(u.pathname);
      // Language consistency: an /en/ page must link to /en/ pages (and vice versa), except the language switch and asset files.
      const pageEn = route.startsWith("/en/");
      const isPage = u.pathname.endsWith("/");
      const targetEn = u.pathname.startsWith("/en/");
      if (isPage && !l.hreflang && route !== "/404/" && pageEn !== targetEn) {
        status = "WRONG LANGUAGE";
        note = `${pageEn ? "EN" : "VI"} page links to ${targetEn ? "EN" : "VI"} page`;
      }
      if (status === "WRONG LANGUAGE") {
        /* keep */
      } else if (target.status >= 400) {
        status = "BROKEN";
        note = `HTTP ${target.status}`;
      } else if (u.hash && u.hash.length > 1) {
        const id = decodeURIComponent(u.hash.slice(1));
        if (!new RegExp(`id="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`).test(target.html)) {
          status = "BROKEN";
          note = `anchor #${id} not found on ${u.pathname}`;
        }
      }
    }
    linkRows.push({ page: route, area: l.area, text: l.text, href, status, note });
  }

  // Click every visible button once (fresh page each time) and check that something happens without errors.
  // One browser context per route; the page is reloaded before each click so every test starts clean.
  const t = await newPage({ width: 1440, height: 900 });
  for (const b of info.buttons.filter((x) => x.visible && !x.disabled)) {
    t.errors.length = 0;
    await t.page.goto(ORIGIN + route, { waitUntil: "load" });
    let result = "PASS";
    let note = "";
    try {
      const handle = (await t.page.$$("button, [role=button], summary"))[b.i];
      await handle.scrollIntoViewIfNeeded();
      await t.page.waitForTimeout(150);
      const before = await t.page.evaluate(() => document.body.innerHTML.length + "|" + location.href + "|" + [...document.querySelectorAll("[aria-expanded],[aria-pressed],[aria-selected],details")].map((e) => e.getAttribute("aria-expanded") + e.getAttribute("aria-pressed") + e.getAttribute("aria-selected") + (e.open ?? "")).join(""));
      await handle.click({ timeout: 3000 });
      await t.page.waitForTimeout(400);
      const after = await t.page.evaluate(() => document.body.innerHTML.length + "|" + location.href + "|" + [...document.querySelectorAll("[aria-expanded],[aria-pressed],[aria-selected],details")].map((e) => e.getAttribute("aria-expanded") + e.getAttribute("aria-pressed") + e.getAttribute("aria-selected") + (e.open ?? "")).join(""));
      const alreadyActive = (await handle.getAttribute("aria-pressed")) === "true";
      if (before === after && alreadyActive) {
        note = "already the active option (aria-pressed=true): no change expected";
      } else if (before === after) {
        // A button that re-selects the current state (e.g. the active tab) changes nothing; flag for review.
        result = "NO VISIBLE CHANGE";
        note = "click changed neither DOM, URL nor ARIA state (may already be the active option)";
      }
    } catch (e) {
      result = "FAIL";
      note = e.message.split("\n")[0];
    }
    if (t.errors.length) {
      result = "FAIL";
      note += ` errors: ${t.errors.join(" | ")}`;
    }
    buttonRows.push({ page: route, area: b.area, tag: b.tag, text: b.text, result, note: note.trim() });
  }
  await t.ctx.close();

  // Keyboard: Tab through the first 12 focusable elements and check focus is visible.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const f = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const visible = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== "none");
      return { tag: el.tagName.toLowerCase(), text: (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 50), visible };
    });
    if (f) focusRows.push({ page: route, ...f });
  }

  for (const e of errors) consoleRows.push({ page: route, viewport: 1440, error: e });
  await ctx.close();

  for (const vp of VIEWPORTS) {
    const v = await newPage(vp);
    await v.page.goto(ORIGIN + route, { waitUntil: "load" });
    await v.page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 900) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 15));
      }
    });
    await v.page.waitForTimeout(250);
    const o = await v.page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width) return false;
          // ignore content inside elements that clip or scroll horizontally on purpose
          for (let p = el.parentElement; p; p = p.parentElement) {
            const ox = getComputedStyle(p).overflowX;
            if (ox === "hidden" || ox === "auto" || ox === "scroll" || ox === "clip") return false;
          }
          return r.right > docW + 1;
        })
        .slice(0, 3)
        .map((el) => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ").slice(0, 2).join(".") : ""));
      return { scrollW: document.documentElement.scrollWidth, docW, wide };
    });
    overflowRows.push({ page: route, viewport: vp.width, overflow: o.scrollW > o.docW ? "FAIL" : "PASS", scrollWidth: o.scrollW, clientWidth: o.docW, offenders: o.wide.join(" ") });
    for (const e of v.errors) consoleRows.push({ page: route, viewport: vp.width, error: e });
    if (SCREENS && (vp.width === 1440 || vp.width === 390)) {
      await v.page.evaluate(() => window.scrollTo(0, 0));
      await v.page.waitForTimeout(1600);
      const name = (route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replace(/\//g, "_")) + `-${vp.width}.jpg`;
      await v.page.screenshot({ path: join(SCREENS, name), type: "jpeg", quality: 62 });
    }
    await v.ctx.close();
  }
}

// Several routes at a time (each route uses its own browser contexts).
const CONCURRENCY = Number(args.concurrency || 4);
const queue = [...routes];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await auditRoute(queue.shift());
  }),
);
routeRows.sort((a, b) => a.route.localeCompare(b.route));

// Targeted interaction checks.
const checks = [];
let sitemapCount = 0;
async function check(name, fn, viewport = { width: 390, height: 844 }, opts = {}) {
  const t = await newPage(viewport, opts);
  t.page.setDefaultTimeout(15000);
  process.stderr.write(`check: ${name}\n`);
  try {
    // Every check is bounded: a hung check is reported as FAIL instead of stalling the audit.
    const r = await Promise.race([fn(t.page), new Promise((_, rej) => setTimeout(() => rej(new Error("check timed out after 90s")), 90000))]);
    const errors = t.errors.filter((e) => !(name.includes("404") && /404/.test(e)));
    checks.push({ check: name, result: errors.length ? "FAIL" : r === true ? "PASS" : "FAIL", note: (r === true ? "" : String(r)) + (errors.length ? " errors: " + errors.join(" | ") : "") });
  } catch (e) {
    checks.push({ check: name, result: "FAIL", note: e.message.split("\n")[0] });
  }
  await t.ctx.close();
}
const has = (r) => routes.includes(r);
await check("Mobile menu opens, lists links, closes (390px, /)", async (p) => {
  await p.goto(ORIGIN + "/", { waitUntil: "networkidle" });
  await p.click('header button[aria-expanded]');
  await p.waitForTimeout(500);
  const n = await p.locator("[data-lenis-prevent] a").count();
  await p.click('header button[aria-expanded]');
  await p.waitForTimeout(300);
  const closed = (await p.locator("[data-lenis-prevent]").count()) === 0;
  return n >= 6 && closed ? true : `links=${n} closed=${closed}`;
});
await check("Mobile menu link navigates to its page (390px)", async (p) => {
  await p.goto(ORIGIN + "/", { waitUntil: "networkidle" });
  await p.click('header button[aria-expanded]');
  await p.waitForTimeout(1800);
  const link = p.locator('[data-lenis-prevent] a[href^="/"]').first();
  const href = await link.getAttribute("href");
  await link.click();
  await p.waitForURL((u) => u.pathname === href, { timeout: 8000 }).catch(() => {});
  return new URL(p.url()).pathname === href ? true : `expected ${href}, got ${p.url()}`;
});
await check("Language switch keeps the current page (vi → en)", async (p) => {
  const target = has("/about/") ? "/about/" : "/lms/";
  await p.goto(ORIGIN + target, { waitUntil: "networkidle" });
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.waitForTimeout(1500);
  await p.click('header a:text-is("en")');
  await p.waitForURL((u) => u.pathname === "/en" + target, { timeout: 8000 }).catch(() => {});
  return new URL(p.url()).pathname === "/en" + target ? true : `got ${p.url()}`;
});
await check("Pricing monthly/yearly toggle changes the Pro price", async (p) => {
  await p.goto(ORIGIN + "/", { waitUntil: "networkidle" });
  const pro = () => p.locator("#pricing h3:text-is('Pro') ~ div span").first().textContent();
  const before = await pro();
  await p.locator("#pricing button").first().click();
  await p.waitForTimeout(300);
  const after = await pro();
  return before !== after ? true : `price unchanged (${before})`;
});
if (has("/help/"))
  await check("Help Center search filters FAQs", async (p) => {
    await p.goto(ORIGIN + "/help/", { waitUntil: "networkidle" });
    const all = await p.locator("details:visible").count();
    await p.fill('input[type="search"]', "mật khẩu");
    await p.waitForTimeout(300);
    const some = await p.locator("details:visible").count();
    await p.fill('input[type="search"]', "zzzzqqq");
    await p.waitForTimeout(300);
    const none = await p.locator("details:visible").count();
    const empty = await p.locator("[data-empty]").isVisible();
    return all >= 20 && some > 0 && some < all && none === 0 && empty ? true : `all=${all} some=${some} none=${none} emptyMsg=${empty}`;
  });
if (has("/help/"))
  await check("Help Center accordion opens with keyboard", async (p) => {
    await p.goto(ORIGIN + "/help/", { waitUntil: "networkidle" });
    await p.locator("details summary").first().focus();
    await p.keyboard.press("Enter");
    return (await p.locator("details").first().getAttribute("open")) !== null ? true : "did not open";
  });
if (has("/blog/"))
  await check("Blog category filter", async (p) => {
    await p.goto(ORIGIN + "/blog/", { waitUntil: "networkidle" });
    const all = await p.locator("[data-post]:visible").count();
    await p.locator("[data-filter]").nth(1).click({ timeout: 5000 });
    await p.waitForTimeout(300);
    const filtered = await p.locator("[data-post]:visible").count();
    return all >= 12 && filtered > 0 && filtered < all ? true : `all=${all} filtered=${filtered}`;
  });
await check("Unknown URL serves the custom 404", async (p) => {
  const r = await p.goto(ORIGIN + "/khong-ton-tai/", { waitUntil: "domcontentloaded" });
  return r.status() === 404 && (await p.title()).includes("404") ? true : `status=${r.status()} title=${await p.title()}`;
});
await check("Site sets no cookies and no storage on normal pages", async (p) => {
  for (const r of routes.filter((x) => x !== "/404/").slice(0, 60)) await p.goto(ORIGIN + r, { waitUntil: "networkidle" });
  const cookies = await p.context().cookies();
  const ls = await p.evaluate(() => Object.keys(localStorage).length + Object.keys(sessionStorage).length);
  return cookies.length === 0 && ls === 0 ? true : `cookies=${cookies.length} storageKeys=${ls}`;
});

await check("Mobile menu works on an English sub-page (375px, /en/help/)", async (p) => {
  await p.goto(ORIGIN + "/en/help/", { waitUntil: "networkidle" });
  await p.click("header button[aria-expanded]");
  await p.waitForTimeout(1800);
  // The language switch (hreflang) is the one link that intentionally points to the other language.
  const links = await p.locator("[data-lenis-prevent] a:not([hreflang])").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  const vi = links.filter((h) => h && h.startsWith("/") && !h.startsWith("/en/") && h !== "/");
  return links.length >= 6 && vi.length === 0 ? true : `links=${links.length} non-English=${vi.join(" ")}`;
}, { width: 375, height: 812 });
await check("Language switch on a blog post opens the translated article", async (p) => {
  await p.goto(ORIGIN + "/blog/ai-dang-thay-doi-cach-day-va-hoc/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  await p.click('header a:text-is("en")');
  await p.waitForURL((u) => u.pathname.startsWith("/en/blog/"), { timeout: 8000 }).catch(() => {});
  return new URL(p.url()).pathname === "/en/blog/how-ai-is-changing-teaching-and-learning/" ? true : `got ${p.url()}`;
}, { width: 1440, height: 900 });
await check("Blog search filters articles and shows the empty state", async (p) => {
  await p.goto(ORIGIN + "/blog/", { waitUntil: "networkidle" });
  await p.fill("#blog-search", "giao vien");
  await p.waitForTimeout(300);
  const some = await p.locator("[data-post]:visible").count();
  await p.fill("#blog-search", "zzzzqqq");
  await p.waitForTimeout(300);
  const none = await p.locator("[data-post]:visible").count();
  return some > 0 && some < 12 && none === 0 ? true : `some=${some} none=${none}`;
});
await check("Related article card opens another article", async (p) => {
  await p.goto(ORIGIN + "/en/blog/responsible-ai-in-education/", { waitUntil: "networkidle" });
  const link = p.locator("section[aria-labelledby=related] ul a").first();
  const href = await link.getAttribute("href");
  await link.click();
  await p.waitForURL((u) => u.pathname === href, { timeout: 8000 }).catch(() => {});
  return new URL(p.url()).pathname === href && href !== "/en/blog/responsible-ai-in-education/" ? true : `href=${href} got ${p.url()}`;
});
await check("Breadcrumb link returns to the parent page", async (p) => {
  await p.goto(ORIGIN + "/solutions/schools/", { waitUntil: "networkidle" });
  await p.locator("nav[aria-label] ol a").nth(1).click();
  await p.waitForURL((u) => u.pathname === "/solutions/", { timeout: 8000 }).catch(() => {});
  return new URL(p.url()).pathname === "/solutions/" ? true : `got ${p.url()}`;
});
await check("Reduced motion: content is visible without animation", async (p) => {
  await p.goto(ORIGIN + "/solutions/schools/", { waitUntil: "networkidle" });
  const hidden = await p.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length);
  const lenis = await p.evaluate(() => document.documentElement.classList.contains("lenis"));
  return hidden === 0 && !lenis ? true : `hidden=${hidden} lenis=${lenis}`;
}, { width: 1440, height: 900 }, { reducedMotion: "reduce" });
await check("Contact page without configured email: transparent notice, no mailto, no form", async (p) => {
  await p.goto(ORIGIN + "/contact/", { waitUntil: "networkidle" });
  const mail = await p.locator('a[href^="mailto:"]').count();
  const forms = await p.locator("form").count();
  const notice = await p.locator('[role="note"]').count();
  return (mail === 0 && notice > 0) || mail > 0 ? (forms === 0 ? true : `forms=${forms}`) : `mailto=${mail} notice=${notice}`;
});
await check("Every sitemap URL exists, is indexable and self-canonical", async (p) => {
  const xml = readFileSync(join(SITE, "sitemap.xml"), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const bad = [];
  for (const path of locs) {
    const r = await htmlOf(path);
    const canon = (r.html.match(/rel="canonical" href="([^"]+)"/) || [])[1] || "";
    if (r.status !== 200 || /noindex/.test(r.html.match(/name="robots" content="([^"]+)"/)?.[1] ?? "") || !canon.endsWith(path)) bad.push(path);
  }
  sitemapCount = locs.length;
  return bad.length === 0 && new Set(locs).size === locs.length ? true : `bad=${bad.join(" ")} dup=${locs.length - new Set(locs).size}`;
});

// Optional: axe-core WCAG 2 A/AA scan of every route (pass --axe <path to axe.min.js>; axe-core is not a project dependency).
const axeRows = [];
if (args.axe) {
  const axeSrc = readFileSync(resolve(args.axe), "utf8");
  for (const route of routes) {
    const { ctx, page } = await newPage({ width: 1440, height: 900 }, { reducedMotion: "reduce" });
    await page.goto(ORIGIN + route, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSrc });
    const res = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
    for (const v of res.violations)
      for (const n of v.nodes) axeRows.push({ page: route, rule: v.id, impact: v.impact, target: n.target.join(" ").slice(0, 120), html: n.html.slice(0, 120), message: (n.any[0]?.message ?? "").slice(0, 140) });
    await ctx.close();
  }
}

await browser.close();
server.close();

// ---- write reports
const csv = (rows) => {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v) => {
    const s = Array.isArray(v) ? v.join(" ; ") : v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n") + "\n";
};
writeFileSync(join(REPORT, "ROUTE_INVENTORY.json"), JSON.stringify(routeRows, null, 2));
writeFileSync(join(REPORT, "LINK_INVENTORY.json"), JSON.stringify(linkRows, null, 2));
writeFileSync(join(REPORT, "BUTTON_INVENTORY.json"), JSON.stringify(buttonRows, null, 2));
writeFileSync(join(REPORT, "links.csv"), csv(linkRows));
writeFileSync(join(REPORT, "buttons.csv"), csv(buttonRows));
writeFileSync(join(REPORT, "routes.csv"), csv(routeRows.map(({ hreflang, h1, jsonld, ...r }) => ({ ...r, h1: h1.join(" / "), hreflang: hreflang.join(" "), jsonld: jsonld.join(" ") }))));
writeFileSync(join(REPORT, "responsive.csv"), csv(overflowRows));
writeFileSync(join(REPORT, "console.csv"), csv(consoleRows.length ? consoleRows : [{ page: "", viewport: "", error: "none" }]));
writeFileSync(join(REPORT, "focus.csv"), csv(focusRows));
writeFileSync(join(REPORT, "interactions.csv"), csv(checks));
if (args.axe) writeFileSync(join(REPORT, "a11y-axe.csv"), csv(axeRows.length ? axeRows : [{ page: "", rule: "none" }]));

const count = (rows, k, v) => rows.filter((r) => r[k] === v).length;
const uniq = (rows) => new Set(rows.map((r) => r.page + "|" + r.href)).size;
const summary = {
  site: SITE,
  routes: routeRows.length,
  routesNon200: routeRows.filter((r) => r.status !== 200).map((r) => r.route),
  links: linkRows.length,
  internalLinks: linkRows.filter((l) => !/^(https?:|mailto:|tel:)/.test(l.href) || l.href.startsWith(ORIGIN)).length,
  uniqueLinks: uniq(linkRows),
  linksBroken: count(linkRows, "status", "BROKEN"),
  linksPlaceholder: count(linkRows, "status", "PLACEHOLDER"),
  linksWrongLanguage: count(linkRows, "status", "WRONG LANGUAGE"),
  linksExternalNotTested: count(linkRows, "status", "NOT TESTED"),
  buttons: buttonRows.length,
  buttonsPass: count(buttonRows, "result", "PASS"),
  buttonsNoChange: count(buttonRows, "result", "NO VISIBLE CHANGE"),
  buttonsFail: count(buttonRows, "result", "FAIL"),
  overflowFail: count(overflowRows, "overflow", "FAIL"),
  overflowChecks: overflowRows.length,
  consoleErrors: consoleRows.length,
  focusNotVisible: focusRows.filter((f) => !f.visible).length,
  focusChecked: focusRows.length,
  interactionChecks: checks.map((c) => `${c.result}: ${c.check}${c.note ? " — " + c.note : ""}`),
  lorem: routeRows.filter((r) => r.lorem).map((r) => r.route),
  imagesBroken: routeRows.reduce((n, r) => n + r.imgsBroken, 0),
  hrefHashPlaceholders: routeRows.reduce((n, r) => n + r.hrefHash, 0),
  sitemapUrls: sitemapCount,
  checksPass: checks.filter((c) => c.result === "PASS").length,
  checksFail: checks.filter((c) => c.result !== "PASS").length,
  axeViolationNodes: args.axe ? axeRows.length : "not run",
};
writeFileSync(join(REPORT, "SUMMARY.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
