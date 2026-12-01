import type { Locale } from "@/content";
import type { BlogUi, Post } from "./types";
import viA from "./vi/a";
import viB from "./vi/b";
import viC from "./vi/c";
import enA from "./en/a";
import enB from "./en/b";
import enC from "./en/c";
import { blogUiVi, blogUiEn } from "./ui";

export const posts: Record<Locale, Post[]> = {
  vi: [...viA, ...viB, ...viC],
  en: [...enA, ...enB, ...enC],
};

export const blogUi: Record<Locale, BlogUi> = { vi: blogUiVi, en: blogUiEn };

/** Blog base path per language. */
export const blogPath: Record<Locale, string> = { vi: "/blog/", en: "/en/blog/" };

export const postPath = (p: Post, locale: Locale) => `${blogPath[locale]}${p.slug}/`;

/** The same post in the other language (posts share `id`). */
export function translationOf(p: Post, locale: Locale): Post | undefined {
  return posts[locale === "vi" ? "en" : "vi"].find((x) => x.id === p.id);
}

const WORDS_PER_MINUTE = 220;

export function wordCount(p: Post): number {
  return [p.title, p.description, ...p.body].join(" ").replace(/^[#>-]+\s/gm, "").split(/\s+/).filter(Boolean).length;
}

export const readingMinutes = (p: Post) => Math.max(1, Math.round(wordCount(p) / WORDS_PER_MINUTE));

/** Anchor id for a heading: lower-case ASCII ("Vai trò của giáo viên" → "vai-tro-cua-giao-vien"). */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
