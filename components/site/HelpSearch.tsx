"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { HelpPage } from "@/content/pages/types";
import { ICONS } from "./icons";

/** Accent-insensitive search ("mat khau" finds "mật khẩu"). */
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");

/** Client-side FAQ search + topic filter. All questions are in the HTML, so it also works without JavaScript. */
export default function HelpSearch({ page }: { page: HelpPage }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const q = fold(query.trim());
  const visible = useMemo(
    () =>
      page.categories.map((c) => ({
        ...c,
        faqs: c.faqs.filter((f) => (!topic || topic === c.id) && (!q || fold(f.q + " " + f.a + " " + c.title).includes(q))),
      })),
    [page.categories, q, topic],
  );
  const total = visible.reduce((n, c) => n + c.faqs.length, 0);

  return (
    <div>
      <div className="relative max-w-[640px]">
        <label htmlFor="help-search" className="sr-only">
          {page.searchLabel}
        </label>
        <Search size={20} aria-hidden className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-fg-muted" />
        <input
          id="help-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={page.searchPlaceholder}
          autoComplete="off"
          className="field !h-14 !rounded-full !pl-13 !text-[16px] shadow-float"
        />
      </div>
      <p aria-live="polite" className="mt-3 text-caption text-fg-muted">
        {page.resultsCount.replace("{n}", String(total))}
      </p>

      <div role="group" aria-label={page.allTopics} className="mt-8 flex flex-wrap gap-2">
        {[{ id: null as string | null, title: page.allTopics }, ...page.categories.map((c) => ({ id: c.id as string | null, title: c.title }))].map((c) => (
          <button
            key={c.id ?? "all"}
            type="button"
            aria-pressed={topic === c.id}
            onClick={() => setTopic(c.id)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold ring-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.97] ${
              topic === c.id ? "bg-navy-800 text-white ring-navy-800" : "bg-surface text-navy-900 ring-line-strong hover:bg-navy-50"
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-14">
        {visible.map((c) => {
          if (!c.faqs.length) return null;
          const Icon = ICONS[c.icon];
          return (
            <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-24">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-chip bg-navy-800 text-white">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <h2 id={`h-${c.id}`} className="text-title text-navy-900">
                    {c.title}
                  </h2>
                  <p className="mt-1 text-body text-fg-muted">{c.text}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                {c.faqs.map((f) => (
                  <details key={f.q} className="group rounded-quote bg-surface ring-1 ring-line open:ring-line-strong">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-quote p-5 text-[16px] font-semibold text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-6 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown size={20} aria-hidden className="mt-0.5 shrink-0 text-fg-muted transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <p className="-mt-1 px-5 pb-5 text-body text-fg-muted sm:px-6 sm:pb-6">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
        <p data-empty hidden={total > 0} className="rounded-quote bg-surface p-6 text-body text-fg-muted ring-1 ring-line">
          {page.noResults}
        </p>
      </div>
    </div>
  );
}
