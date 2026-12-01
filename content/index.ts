import vi from "./vi";
import en from "./en";

export type { Dictionary } from "./vi";
export type Locale = "vi" | "en";

export const dictionaries = { vi, en };

// URL of the landing page for each language.
export const localePath: Record<Locale, string> = { vi: "/", en: "/en/" };

// URL of the LMS product page for each language.
export const lmsProductPath: Record<Locale, string> = { vi: "/lms/", en: "/en/lms/" };

import { pagesVi, pagesCommon } from "./pages.vi";
import { pagesEn, pagesCommonEn } from "./pages.en";
import { PAGE_SLUGS, type PageSlug } from "./page-types";

export { PAGE_SLUGS };
export type { PageSlug, Page, PageSection, PageCard, StatusKey } from "./page-types";

export const pages = { vi: pagesVi, en: pagesEn };
export const pagesCommonByLocale = { vi: pagesCommon, en: pagesCommonEn };

/** URL of a sub-page in each language (always ends with a slash: trailingSlash is on). */
export function pagePath(slug: PageSlug, locale: Locale): string {
  return locale === "vi" ? `/${slug}/` : `/en/${slug}/`;
}
export function pageAlternatesOf(slug: PageSlug): Record<Locale, string> {
  return { vi: pagePath(slug, "vi"), en: pagePath(slug, "en") };
}
