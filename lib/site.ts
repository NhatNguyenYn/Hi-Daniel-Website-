// Registry of the website's content pages: one source of truth for routes, sitemap and language switching.
// Every page exists in Vietnamese at `/<path>/` and in English at `/en/<path>/`.
import type { Locale } from "@/content";

/** Pages rendered by app/[page] and app/en/[page]. */
export const SIMPLE_PAGES = [
  "about",
  "contact",
  "careers",
  "press",
  "help",
  "webinars",
  "developers",
  "mobile",
  "demo",
  "terms",
  "privacy",
  "cookies",
] as const;
export type SimplePage = (typeof SIMPLE_PAGES)[number];

export const SOLUTION_SEGMENTS = ["schools", "academies", "business", "teachers"] as const;
export type SolutionSegment = (typeof SOLUTION_SEGMENTS)[number];

/**
 * Legal texts are drafts pending owner and legal review: they are reachable
 * (footer links) but marked noindex and kept out of the sitemap.
 */
export const DRAFT_PAGES: readonly string[] = ["terms", "privacy", "cookies"];

/** "/about/" → "/en/about/" for English; paths are always written in their Vietnamese (default) form. */
export function localize(path: string, locale: Locale): string {
  if (locale === "vi") return path;
  return path === "/" ? "/en/" : `/en${path}`;
}

/** Both language versions of a path written in its Vietnamese form. */
export function alternatesOf(path: string): Record<Locale, string> {
  return { vi: path, en: localize(path, "en") };
}
