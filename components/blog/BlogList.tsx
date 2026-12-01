"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SmartLink from "../SmartLink";
import Cover from "./Cover";
import type { Category } from "@/content/blog/types";

export type PostCard = { id: string; href: string; category: Category; title: string; description: string; date: string; minutes: string };

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");

/** Category filter + search over post titles and descriptions. Every post is in the HTML; filtering only hides cards. */
export default function BlogList({
  cards,
  categories,
  all,
  searchLabel,
  searchPlaceholder,
  noResults,
}: {
  cards: PostCard[];
  categories: Record<Category, string>;
  all: string;
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
}) {
  const [cat, setCat] = useState<Category | null>(null);
  const [query, setQuery] = useState("");
  const q = fold(query.trim());
  const shown = (c: PostCard) => (!cat || c.category === cat) && (!q || fold(`${c.title} ${c.description} ${categories[c.category]}`).includes(q));
  const count = cards.filter(shown).length;

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={all} className="flex flex-wrap gap-2">
          {([null, ...(Object.keys(categories) as Category[])] as (Category | null)[]).map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              data-filter
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold ring-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.97] ${
                cat === c ? "bg-navy-800 text-white ring-navy-800" : "bg-surface text-navy-900 ring-line-strong hover:bg-navy-50"
              }`}
            >
              {c ? categories[c] : all}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-[340px]">
          <label htmlFor="blog-search" className="sr-only">
            {searchLabel}
          </label>
          <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-fg-muted" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            autoComplete="off"
            className="field !rounded-full !pl-11"
          />
        </div>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.id} data-post hidden={!shown(c)}>
            <SmartLink
              href={c.href}
              className="group flex h-full flex-col overflow-hidden rounded-card bg-surface ring-1 ring-line transition-[box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Cover category={c.category} label={categories[c.category]} className="h-40" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-title text-navy-900 group-hover:text-navy-800">{c.title}</h2>
                <p className="mt-2 line-clamp-3 text-body text-fg-muted">{c.description}</p>
                <p className="mt-auto pt-5 text-caption text-fg-muted">
                  <time dateTime={c.date}>{c.date.split("-").reverse().join("/")}</time> · {c.minutes}
                </p>
              </div>
            </SmartLink>
          </li>
        ))}
      </ul>
      <p aria-live="polite" hidden={count > 0} className="mt-8 rounded-quote bg-surface p-6 text-body text-fg-muted ring-1 ring-line">
        {noResults}
      </p>
    </>
  );
}
