// Blog index and article pages (server components). Content: content/blog/.
import type { Metadata } from "next";
import PageShell from "../site/PageShell";
import { Breadcrumbs, CtaPanel, JsonLd } from "../site/ui";
import SmartLink from "../SmartLink";
import BlogList from "./BlogList";
import Cover from "./Cover";
import { blogPath, blogUi, headingId, postPath, posts, readingMinutes, translationOf, wordCount } from "@/content/blog";
import type { Post } from "@/content/blog/types";
import type { Locale } from "@/content";
import { sitePages } from "@/content/pages";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const other = (l: Locale): Locale => (l === "vi" ? "en" : "vi");
const minutes = (p: Post, l: Locale) => blogUi[l].minRead.replace("{n}", String(readingMinutes(p)));
const fmtDate = (d: string) => d.split("-").reverse().join("/");

export function blogIndexMetadata(locale: Locale): Metadata {
  const u = blogUi[locale];
  return buildPageMetadata({
    title: u.meta.title,
    description: u.meta.description,
    locale,
    canonicalPath: blogPath[locale],
    viPath: blogPath.vi,
    enPath: blogPath.en,
  });
}

export function BlogIndex({ locale }: { locale: Locale }) {
  const u = blogUi[locale];
  const home = sitePages[locale].ui.home;
  const crumbs = [
    { name: home, path: locale === "vi" ? "/" : "/en/" },
    { name: u.crumb, path: blogPath[locale] },
  ];
  const cards = posts[locale].map((p) => ({
    id: p.id,
    href: postPath(p, locale),
    category: p.category,
    title: p.title,
    description: p.description,
    date: p.date,
    minutes: minutes(p, locale),
  }));
  return (
    <PageShell locale={locale} alternates={blogPath}>
      <JsonLd
        data={[
          webPageJsonLd({ url: absoluteUrl(blogPath[locale]), name: u.meta.title, description: u.meta.description, inLanguage: locale }),
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": absoluteUrl(blogPath[locale]) + "#blog",
            name: u.meta.title,
            inLanguage: locale,
            publisher: { "@id": "https://www.hidaniel.io.vn/#organization" },
            blogPost: posts[locale].map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(postPath(p, locale)), datePublished: p.date })),
          },
        ]}
      />
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div className="container-x">
          <Breadcrumbs label={sitePages[locale].ui.breadcrumbLabel} items={[{ name: home, href: crumbs[0].path }, { name: u.crumb }]} />
          <span className="eyebrow mt-8 !text-flame-700">{u.eyebrow}</span>
          <h1 className="heading-lg mt-4 max-w-[18ch] text-navy-900">{u.title}</h1>
          <p className="mt-6 max-w-[60ch] text-body-lg text-fg-muted sm:text-[19px]">{u.lead}</p>
        </div>
      </section>
      <section className="bg-paper pb-24 sm:pb-32">
        <div className="container-x">
          <BlogList
            cards={cards}
            categories={u.categories}
            all={u.all}
            searchLabel={u.searchLabel}
            searchPlaceholder={u.searchPlaceholder}
            noResults={u.noResults}
          />
        </div>
      </section>
    </PageShell>
  );
}

export const postSlugs = (locale: Locale) => posts[locale].map((p) => ({ slug: p.slug }));

const find = (locale: Locale, slug: string) => posts[locale].find((p) => p.slug === slug)!;

export function postMetadata(locale: Locale, slug: string): Metadata {
  const p = find(locale, slug);
  const tr = translationOf(p, locale);
  const self = postPath(p, locale);
  const otherPath = tr ? postPath(tr, other(locale)) : null;
  return buildPageMetadata({
    title: `${p.title} — Hi Daniel!`,
    description: p.description,
    locale,
    canonicalPath: self,
    viPath: locale === "vi" ? self : otherPath ?? self,
    enPath: locale === "en" ? self : otherPath,
    article: { publishedTime: p.date, section: blogUi[locale].categories[p.category] },
  });
}

/** Renders the body markup described in content/blog/types.ts. */
function Body({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.startsWith("## ")) {
      const t = b.slice(3);
      out.push(
        <h2 key={i} id={headingId(t)} className="mt-12 scroll-mt-24 text-[clamp(1.4rem,2.6vw,1.75rem)] leading-tight font-extrabold tracking-[-0.02em] text-navy-900">
          {t}
        </h2>,
      );
    } else if (b.startsWith("### ")) {
      out.push(
        <h3 key={i} className="mt-8 text-title text-navy-900">
          {b.slice(4)}
        </h3>,
      );
    } else if (b.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) items.push(blocks[i++].slice(2));
      i--;
      out.push(
        <ul key={i} className="mt-5 list-disc space-y-2 pl-6 marker:text-flame-500">
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>,
      );
    } else if (b.startsWith("> ")) {
      out.push(
        <p key={i} className="mt-8 rounded-quote border-l-4 border-flame-500 bg-flame-50 p-5 font-medium text-navy-900">
          {b.slice(2)}
        </p>,
      );
    } else {
      out.push(
        <p key={i} className="mt-5">
          {b}
        </p>,
      );
    }
  }
  return <>{out}</>;
}

export function PostPage({ locale, slug }: { locale: Locale; slug: string }) {
  const u = blogUi[locale];
  const p = find(locale, slug);
  const tr = translationOf(p, locale);
  const self = postPath(p, locale);
  const home = sitePages[locale].ui.home;
  const crumbs = [
    { name: home, path: locale === "vi" ? "/" : "/en/" },
    { name: u.crumb, path: blogPath[locale] },
    { name: p.title, path: self },
  ];
  const toc = p.body.filter((b) => b.startsWith("## ")).map((b) => b.slice(3));
  const sameCat = posts[locale].filter((x) => x.id !== p.id && x.category === p.category);
  const related = [...sameCat, ...posts[locale].filter((x) => x.id !== p.id && x.category !== p.category)].slice(0, 3);
  const alternates = { [locale]: self, [other(locale)]: tr ? postPath(tr, other(locale)) : blogPath[other(locale)] } as Record<Locale, string>;

  return (
    <PageShell locale={locale} alternates={alternates}>
      <JsonLd
        data={[
          articleJsonLd({
            path: self,
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            inLanguage: locale,
            section: u.categories[p.category],
            wordCount: wordCount(p),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <article>
        <header className="pt-28 pb-10 sm:pt-36">
          <div className="container-x max-w-[920px]">
            <Breadcrumbs
              label={sitePages[locale].ui.breadcrumbLabel}
              items={[{ name: home, href: crumbs[0].path }, { name: u.crumb, href: blogPath[locale] }, { name: p.title }]}
            />
            <p className="mt-8">
              <span className="badge bg-flame-50 text-flame-700">{u.categories[p.category]}</span>
            </p>
            <h1 className="mt-5 text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy-900">{p.title}</h1>
            <p className="mt-5 text-body-lg text-fg-muted sm:text-[19px]">{p.description}</p>
            <p className="mt-6 text-caption text-fg-muted">
              {u.author} · <time dateTime={p.date}>{fmtDate(p.date)}</time> · {minutes(p, locale)}
            </p>
          </div>
          <div className="container-x mt-10 max-w-[1100px]">
            <Cover category={p.category} label={u.categories[p.category]} className="h-40 rounded-window sm:h-56" />
          </div>
        </header>

        <div className="container-x grid max-w-[1100px] gap-12 pb-20 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label={u.onThisPage} className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-caption font-semibold tracking-wide text-fg-muted uppercase">{u.onThisPage}</p>
            <ol className="mt-3 flex flex-col gap-2 border-l border-line pl-4 text-[14px]">
              {toc.map((t) => (
                <li key={t}>
                  <a href={`#${headingId(t)}`} className="rounded-sm text-navy-900/75 hover:text-link focus-visible:outline-2 focus-visible:outline-focus">
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="min-w-0 max-w-[68ch] text-[17px] leading-[1.75] text-navy-900/85">
            <Body blocks={p.body} />
            {p.references && p.references.length > 0 && (
              <section aria-labelledby="refs" className="mt-14 border-t border-line pt-8">
                <h2 id="refs" className="text-title text-navy-900">
                  {u.references}
                </h2>
                <ol className="mt-4 list-decimal space-y-2 pl-6 text-[15px] leading-relaxed text-fg-muted">
                  {p.references.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ol>
              </section>
            )}
            <p className="mt-10 text-caption text-fg-muted">{u.disclaimer}</p>
          </div>
        </div>
      </article>

      <section className="bg-paper py-20 sm:py-24" aria-labelledby="related">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related" className="text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-[-0.03em] text-navy-900">
              {u.related}
            </h2>
            <SmartLink href={blogPath[locale]} className="text-[15px] font-semibold text-link hover:underline">
              {u.backToBlog} →
            </SmartLink>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <SmartLink
                  href={postPath(r, locale)}
                  className="group flex h-full flex-col overflow-hidden rounded-card bg-surface ring-1 ring-line transition-[box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Cover category={r.category} label={u.categories[r.category]} className="h-28" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[18px] leading-snug font-bold text-navy-900">{r.title}</h3>
                    <p className="mt-auto pt-4 text-caption text-fg-muted">{minutes(r, locale)}</p>
                  </div>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaPanel
        title={u.ctaTitle}
        text={u.ctaText}
        actions={[
          { ...u.ctaPrimary, variant: "primary" },
          { ...u.ctaSecondary },
        ]}
      />
    </PageShell>
  );
}
