// Server components that render the website's content pages from content/pages/{vi,en}.ts.
import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import PageShell from "./PageShell";
import SmartLink from "../SmartLink";
import HelpSearch from "./HelpSearch";
import { ActionLink, Blocks, Breadcrumbs, CtaPanel, IconChip, JsonLd, Notice, PageHero } from "./ui";
import { sitePages } from "@/content/pages";
import type { ContactPage, HelpPage, InfoPage, LegalPage } from "@/content/pages/types";
import type { Locale } from "@/content";
import { DRAFT_PAGES, alternatesOf, localize, type SimplePage, type SolutionSegment } from "@/lib/site";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { contactEmail, contactPhone, mailto } from "@/lib/contact";

type Key = SimplePage | "solutions" | `solutions/${SolutionSegment}`;

function pageData(key: Key, locale: Locale): InfoPage | LegalPage | HelpPage | ContactPage {
  const p = sitePages[locale];
  if (key === "solutions") return p.solutions;
  if (key.startsWith("solutions/")) return p.solutionPages[key.slice(10) as SolutionSegment];
  return p[key as SimplePage];
}

/** Vietnamese-form path of a page key: "about" → "/about/". */
const pathOf = (key: Key) => `/${key}/`;

export function pageMetadata(key: Key, locale: Locale): Metadata {
  const d = pageData(key, locale);
  const vi = pathOf(key);
  return buildPageMetadata({
    title: d.meta.title,
    description: d.meta.description,
    locale,
    canonicalPath: localize(vi, locale),
    viPath: vi,
    enPath: localize(vi, "en"),
    noindex: DRAFT_PAGES.includes(key),
  });
}

/** Breadcrumb trail: Home › (Solutions ›) Page. */
function trail(key: Key, locale: Locale) {
  const p = sitePages[locale];
  const items: { name: string; path: string }[] = [{ name: p.ui.home, path: localize("/", locale) }];
  if (key.startsWith("solutions/")) items.push({ name: p.solutions.crumb, path: localize("/solutions/", locale) });
  items.push({ name: pageData(key, locale).crumb, path: localize(pathOf(key), locale) });
  return items;
}

export function SitePage({ pageKey, locale }: { pageKey: Key; locale: Locale }) {
  const p = sitePages[locale];
  const d = pageData(pageKey, locale);
  const vi = pathOf(pageKey);
  const path = localize(vi, locale);
  const crumbs = trail(pageKey, locale);
  const crumbItems = crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }));

  let body: React.ReactNode;
  const extraLd: unknown[] = [];
  if ("sections" in d) body = <Legal d={d} crumbs={crumbItems} ui={p.ui} />;
  else if ("categories" in d) {
    body = <Help d={d} crumbs={crumbItems} ui={p.ui} />;
    extraLd.push(faqJsonLd(d.categories.flatMap((c) => c.faqs)));
  } else if ("topics" in d) body = <Contact d={d} crumbs={crumbItems} ui={p.ui} />;
  else {
    body = (
      <>
        <PageHero crumbs={crumbItems} crumbLabel={p.ui.breadcrumbLabel} {...d.hero} />
        <Blocks blocks={d.blocks} labels={p.ui} />
      </>
    );
    // FAQ blocks on solution/demo pages are visible on the page, so they may be described as FAQPage.
    const faqs = d.blocks.flatMap((b) => (b.type === "faq" ? b.items : []));
    if (faqs.length) extraLd.push(faqJsonLd(faqs));
  }

  return (
    <PageShell locale={locale} alternates={alternatesOf(vi)}>
      <JsonLd
        data={[
          webPageJsonLd({ url: absoluteUrl(path), name: d.meta.title, description: d.meta.description, inLanguage: locale }),
          breadcrumbJsonLd(crumbs),
          ...extraLd,
        ]}
      />
      {body}
    </PageShell>
  );
}

type Crumbs = { name: string; href?: string }[];
type Ui = (typeof sitePages)["vi"]["ui"];

function Legal({ d, crumbs, ui }: { d: LegalPage; crumbs: Crumbs; ui: Ui }) {
  return (
    <>
      <section className="pt-28 pb-10 sm:pt-36">
        <div className="container-x">
          <Breadcrumbs items={crumbs} label={ui.breadcrumbLabel} />
          <div className="mt-8 max-w-[860px]">
            <Notice tone="warning" title={ui.draftTitle} text={ui.draftText} />
          </div>
          <h1 className="heading-lg mt-10 max-w-[20ch] text-navy-900">{d.title}</h1>
          <p className="mt-4 text-caption text-fg-muted">
            {ui.lastUpdated}: <time dateTime={d.updated}>{d.updated.split("-").reverse().join("/")}</time>
          </p>
          <p className="mt-6 max-w-[68ch] text-body-lg text-fg-muted">{d.intro}</p>
        </div>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label={ui.onThisPage} className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-caption font-semibold tracking-wide text-fg-muted uppercase">{ui.onThisPage}</p>
            <ol className="mt-3 flex flex-col gap-1.5 text-[14.5px]">
              {d.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="rounded-sm text-navy-900/75 hover:text-link focus-visible:outline-2 focus-visible:outline-focus">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[72ch]">
            {d.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 border-b border-line py-8 first:pt-0 last:border-0">
                <h2 className="text-title text-navy-900">
                  {i + 1}. {s.title}
                </h2>
                {s.paragraphs.map((t) => (
                  <p key={t} className="mt-4 text-body-lg text-navy-900/80">
                    {t}
                  </p>
                ))}
                {s.points && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-body-lg text-navy-900/80 marker:text-flame-500">
                    {s.points.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Help({ d, crumbs, ui }: { d: HelpPage; crumbs: Crumbs; ui: Ui }) {
  return (
    <>
      <PageHero crumbs={crumbs} crumbLabel={ui.breadcrumbLabel} {...d.hero} />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <HelpSearch page={d} />
        </div>
      </section>
      <section className="bg-paper py-20 sm:py-24">
        <div className="container-x">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy-900">{d.guidesTitle}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.guides.map((g) => (
              <li key={g.href}>
                <ActionCard title={g.title} text={g.text} href={g.href} label={ui.learnMore} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaPanel title={d.stillNeedHelp.title} text={d.stillNeedHelp.text} actions={d.stillNeedHelp.actions} />
    </>
  );
}

function ActionCard({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <SmartLink
      href={href}
      className="group flex h-full flex-col rounded-card bg-surface p-7 ring-1 ring-line transition-[box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <h3 className="text-title text-navy-900">{title}</h3>
      <p className="mt-2 text-body text-fg-muted">{text}</p>
      <span className="mt-auto pt-5 text-[15px] font-semibold text-link">{label} →</span>
    </SmartLink>
  );
}

function Contact({ d, crumbs, ui }: { d: ContactPage; crumbs: Crumbs; ui: Ui }) {
  return (
    <>
      <PageHero crumbs={crumbs} crumbLabel={ui.breadcrumbLabel} {...d.hero} />
      <section className="bg-white py-16 sm:py-20" aria-labelledby="channel">
        <div className="container-x">
          <h2 id="channel" className="text-title text-navy-900">
            {d.channelTitle}
          </h2>
          {contactEmail ? (
            <dl className="mt-6 grid max-w-[760px] gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-quote bg-paper p-5 ring-1 ring-line">
                <Mail size={22} aria-hidden className="shrink-0 text-flame-700" />
                <div>
                  <dt className="text-caption text-fg-muted">{d.emailLabel}</dt>
                  <dd>
                    <a href={`mailto:${contactEmail}`} className="font-semibold break-all text-link hover:underline">
                      {contactEmail}
                    </a>
                  </dd>
                </div>
              </div>
              {contactPhone && (
                <div className="flex items-center gap-4 rounded-quote bg-paper p-5 ring-1 ring-line">
                  <Phone size={22} aria-hidden className="shrink-0 text-flame-700" />
                  <div>
                    <dt className="text-caption text-fg-muted">{d.phoneLabel}</dt>
                    <dd>
                      <a href={`tel:${contactPhone.replace(/[^+0-9]/g, "")}`} className="font-semibold text-link hover:underline">
                        {contactPhone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          ) : (
            <div className="mt-6 max-w-[860px]">
              <Notice tone="info" title={d.noChannel.title} text={d.noChannel.text} />
            </div>
          )}
          <p className="mt-6 max-w-[72ch] text-caption text-fg-muted">{d.privacyNote}</p>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24" aria-labelledby="topics">
        <div className="container-x">
          <h2 id="topics" className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy-900">
            {d.topicsTitle}
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {d.topics.map((t) => {
              const href = mailto(t.subject);
              return (
                <li key={t.id} id={t.id} data-reveal className="flex scroll-mt-24 flex-col rounded-card bg-surface p-7 ring-1 ring-line">
                  <IconChip name={t.icon} />
                  <h3 className="mt-5 text-title text-navy-900">{t.title}</h3>
                  <p className="mt-2 text-body text-fg-muted">{t.text}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-caption text-navy-900/75 marker:text-flame-500">
                    {t.bring.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {href && (
                    <a href={href} className="btn-secondary mt-auto self-start !mt-6">
                      <Mail size={16} aria-hidden /> {d.writeEmail}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-title text-navy-900">{d.notForTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-body text-navy-900/80 marker:text-flame-500">
              {d.notFor.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:items-start lg:justify-end">
            {d.related.map((a) => (
              <ActionLink key={a.href} a={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
