import type { MetadataRoute } from "next";
import { posts, postPath, translationOf } from "@/content/blog";
import { DRAFT_PAGES, SIMPLE_PAGES, SOLUTION_SEGMENTS, localize } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";

// Generated at build time (static export) — replaces the hand-written public/sitemap.xml.
// Lists only published, indexable pages: legal drafts (noindex) are left out on purpose.
// Each entry carries reciprocal hreflang alternates (vi / en / x-default = vi).
export const dynamic = "force-static";

/** Date of the last content change for pages touched by the beta-readiness update. */
const UPDATED = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/lms/", priority: 0.8, freq: "monthly" },
    { path: "/solutions/", priority: 0.8, freq: "monthly" },
    ...SOLUTION_SEGMENTS.map((s) => ({ path: `/solutions/${s}/`, priority: 0.7, freq: "monthly" as const })),
    { path: "/blog/", priority: 0.7, freq: "weekly" },
    ...SIMPLE_PAGES.filter((p) => !DRAFT_PAGES.includes(p)).map((p) => ({ path: `/${p}/`, priority: 0.5, freq: "monthly" as const })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const p of pages) {
    const languages = { vi: absoluteUrl(p.path), en: absoluteUrl(localize(p.path, "en")), "x-default": absoluteUrl(p.path) };
    for (const locale of ["vi", "en"] as const) {
      entries.push({
        url: absoluteUrl(localize(p.path, locale)),
        lastModified: UPDATED,
        changeFrequency: p.freq,
        priority: locale === "vi" ? p.priority : Math.round(p.priority * 9) / 10,
        alternates: { languages },
      });
    }
  }
  for (const post of posts.vi) {
    const en = translationOf(post, "vi");
    const vi = absoluteUrl(postPath(post, "vi"));
    const languages = { vi, ...(en ? { en: absoluteUrl(postPath(en, "en")) } : {}), "x-default": vi };
    entries.push({ url: vi, lastModified: post.date, changeFrequency: "monthly", priority: 0.6, alternates: { languages } });
    if (en) entries.push({ url: absoluteUrl(postPath(en, "en")), lastModified: en.date, changeFrequency: "monthly", priority: 0.5, alternates: { languages } });
  }
  return entries;
}
