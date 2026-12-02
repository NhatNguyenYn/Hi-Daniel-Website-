"use client";

import { useEffect } from "react";
import { ArrowRight, Info } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./sections/Footer";
import SmartLink from "./SmartLink";
import {
  dictionaries,
  pageAlternatesOf,
  pages,
  pagesCommonByLocale,
  type Locale,
  type PageCard,
  type PageSlug,
  type StatusKey,
} from "@/content";

// Status pill: neutral chip (fg on surface-muted, AA) + a coloured dot, so colour is never the only signal.
const statusDot: Record<StatusKey, string> = {
  available: "bg-success",
  closedBeta: "bg-info",
  comingSoon: "bg-flame-500",
  planned: "bg-fg-subtle",
  unavailable: "bg-danger",
};

/**
 * Generic content page. Everything comes from content/pages.{vi,en}.ts, so VI and EN cannot drift
 * apart in structure. No forms and no data collection: contact and Beta channels are published
 * only once the Owner supplies them (D-021-1…4).
 */
export default function InfoPage({ locale, slug }: { locale: Locale; slug: PageSlug }) {
  const t = dictionaries[locale];
  const base = pages[locale][slug];
  // Pricing numbers live only in the dictionary (content/vi.ts, en.ts); the page reuses them.
  const page =
    slug === "pricing"
      ? { ...base, sections: base.sections.map((s) => (s.id === "plans" ? { ...s, cards: t.pricing.plans.map((pl) => ({ title: pl.name, text: "", price: /\d/.test(pl.price) && pl.price !== "0đ" ? `${pl.price}${t.pricing.perMonth}` : pl.price })) } : s)) }
      : base;
  const common = pagesCommonByLocale[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <Navbar t={t} locale={locale} onLanding={false} alternates={pageAlternatesOf(slug)} />
      <main id="main">
        <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[520px] max-w-[900px] rounded-full opacity-70"
            style={{
              background:
                "radial-gradient(closest-side, rgb(255 106 19 / .2), transparent 70%), radial-gradient(closest-side at 25% 60%, rgb(61 139 255 / .16), transparent 70%)",
            }}
          />
          <div className="container-x text-center">
            <span className="eyebrow">{page.eyebrow}</span>
            <h1 className="heading-lg mx-auto mt-5 max-w-[20ch] text-navy-900">{page.title}</h1>
            <p className="mx-auto mt-6 max-w-[620px] text-body-lg text-fg-muted">{page.subtitle}</p>
          </div>
        </section>

        {page.sections.map((s, i) => (
          <section key={s.id ?? i} id={s.id} className="scroll-mt-24 py-8 sm:py-10">
            <div className="container-x">
              {s.title && <h2 className="text-title text-fg">{s.title}</h2>}
              {s.intro && <p className="mt-3 max-w-[62ch] text-body text-fg-muted">{s.intro}</p>}

              {s.notice && (
                <div role="note" className="mx-auto flex max-w-[760px] gap-4 rounded-card bg-surface p-7 ring-1 ring-line">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-chip bg-navy-800 text-white">
                    <Info size={20} aria-hidden />
                  </span>
                  <div>
                    <h2 className="text-title text-fg">{s.notice.title}</h2>
                    <p className="mt-2 text-body text-fg-muted">{s.notice.text}</p>
                  </div>
                </div>
              )}

              {s.cards && (
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {s.cards.map((c) => (
                    <Card key={c.title} c={c} locale={locale} />
                  ))}
                </ul>
              )}

              {s.faq && (
                <div className="mx-auto mt-2 max-w-[800px] divide-y divide-line rounded-card bg-surface ring-1 ring-line">
                  {s.faq.map((f) => (
                    <details key={f.q} className="group p-6">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
                        {f.q}
                        <ArrowRight size={18} aria-hidden className="shrink-0 text-flame-700 transition-transform group-open:rotate-90" />
                      </summary>
                      <p className="mt-3 text-body text-fg-muted">{f.a}</p>
                    </details>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="py-14 sm:py-20">
          <div className="container-x flex flex-col items-center justify-center gap-3 sm:flex-row">
            {page.cta && (
              <SmartLink href={page.cta.href} className="btn-secondary group">
                {page.cta.label}
                <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </SmartLink>
            )}
            <SmartLink href={locale === "vi" ? "/" : "/en/"} className="btn-ghost">
              {common.home}
            </SmartLink>
          </div>
        </section>
      </main>
      <Footer t={t} locale={locale} alternate={pageAlternatesOf(slug)[locale === "vi" ? "en" : "vi"]} />
    </>
  );

  function Card({ c, locale: l }: { c: PageCard; locale: Locale }) {
    return (
      <li className="flex flex-col rounded-card bg-surface p-7 ring-1 ring-line transition-shadow hover:shadow-card-hover">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-title text-fg">{c.title}</h3>
          {c.status && (
            <span className="badge bg-surface-muted text-fg">
              <span aria-hidden className={`mr-1.5 inline-block h-2 w-2 rounded-full ${statusDot[c.status]}`} />
              {pagesCommonByLocale[l].statusLabels[c.status]}
            </span>
          )}
        </div>
        {c.price && <p className="mt-3 text-[28px] leading-none font-extrabold tracking-tight text-navy-900">{c.price}</p>}
        {c.text && <p className="mt-3 text-body text-fg-muted">{c.text}</p>}
        {c.points && (
          <ul className="mt-4 flex flex-col gap-1.5 text-[14.5px] text-fg">
            {c.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame-500" />
                {p}
              </li>
            ))}
          </ul>
        )}
        {c.caption && <p className="mt-4 text-caption text-fg-muted">{c.caption}</p>}
        {c.href && (
          <SmartLink href={c.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-link">
            {c.linkLabel}
            <ArrowRight size={16} aria-hidden />
          </SmartLink>
        )}
      </li>
    );
  }
}
