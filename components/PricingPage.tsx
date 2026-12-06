"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, Check, ChevronDown, Info, Minus, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Navbar from "./Navbar";
import Footer from "./sections/Footer";
import SmartLink from "./SmartLink";
import { BillingToggle, PlanGrid, StatusPill } from "./pricing/PlanCards";
import {
  AI_CREDITS,
  AVAILABILITY,
  ENTERPRISE,
  GROUPS,
  LIMITS,
  PLAN_IDS,
  PLANS,
  PROMOTIONS,
  RECOMMENDED_PLAN,
  SUMMARY,
  TOOLS,
  formatNumber,
  formatVnd,
  type Billing,
  type Level,
  type LimitKey,
  type PlanId,
} from "@/config/pricing";
import { PLANS_ANCHOR, billingFromSearch, enterpriseCta, fill, pricingCopy, pricingPath, pricingVars } from "@/lib/pricing";
import { dictionaries, pagePath, type Locale } from "@/content";
import type { PricingCopy } from "@/content/pricing.vi";

type Row = (typeof SUMMARY)[number];

/**
 * Pricing page (PRICING-V1.0). Numbers come from config/pricing.ts, words from content/pricing.*.ts.
 * No checkout, no forms: while nothing is on sale every CTA leads to an existing page (Beta, Contact).
 */
export default function PricingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const copy = pricingCopy[locale];
  const vars = pricingVars(locale);
  const [billing, setBilling] = useState<Billing>("monthly");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Keep the billing choice made on the homepage preview (?billing=yearly).
  useEffect(() => {
    const b = billingFromSearch(window.location.search);
    if (b) setBilling(b);
    // Arriving on #plans: land on the cards once the page is laid out (scroll-mt clears the header),
    // instead of trusting whatever scroll position the previous page left behind.
    // (The hash is read when landing, not now: on client navigation the URL may update after this effect.)
    // Re-check briefly (late layout or leftover scroll from the previous page), but never fight the visitor.
    let userMoved = false;
    const stop = () => (userMoved = true);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    const land = () => {
      if (!userMoved && window.location.hash === `#${PLANS_ANCHOR}`) document.getElementById(PLANS_ANCHOR)?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    let frame = requestAnimationFrame(() => (frame = requestAnimationFrame(land)));
    const timers = [250, 700].map((ms) => window.setTimeout(land, ms));
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, []);

  // Same reveal as the landing page: fade up on enter, instant with reduced motion.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.07, duration: 1, overwrite: true }),
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set("[data-reveal]", { opacity: 1, y: 0 }));
    },
    { scope: root },
  );

  const alternates = pricingPath;
  const betaHref = pagePath("beta", locale);
  const contactHref = pagePath("contact", locale);
  const ent = enterpriseCta(copy, locale);

  return (
    <div ref={root}>
      <Navbar t={t} locale={locale} onLanding={false} alternates={alternates} />
      <main id="main">
        {/* 01 Hero + 02 billing switch + 03 cards */}
        <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[560px] max-w-[980px] opacity-70"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in srgb, var(--color-flame-500) 18%, transparent), transparent 70%), radial-gradient(closest-side at 25% 60%, color-mix(in srgb, var(--color-sky-brand) 14%, transparent), transparent 70%)",
            }}
          />
          <div className="container-x">
            <div className="text-center">
              <span className="eyebrow">{copy.hero.eyebrow}</span>
              <h1 className="heading-lg mx-auto mt-5 max-w-[18ch] text-navy-900">{copy.hero.title}</h1>
              <p className="mx-auto mt-6 max-w-[620px] text-body-lg text-fg-muted">{copy.hero.subtitle}</p>
              <p role="note" className="mx-auto mt-6 flex max-w-[640px] items-start gap-2.5 rounded-control bg-surface px-4 py-3 text-left text-[14px] font-medium text-fg ring-1 ring-line">
                <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-info" />
                {copy.hero.notice}
              </p>
            </div>

            <div id={PLANS_ANCHOR} className="mt-10 scroll-mt-28">
              <BillingToggle billing={billing} onChange={setBilling} copy={copy} locale={locale} />
            </div>

            <div className="mt-12">
              <PlanGrid billing={billing} copy={copy} locale={locale} headingLevel="h2" />
            </div>
          </div>
        </section>

        {/* 04 Ecosystem */}
        <Section id="ecosystem" eyebrow={copy.ecosystem.eyebrow} title={copy.ecosystem.title} subtitle={copy.ecosystem.subtitle} tone="white">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_1.9fr]">
            <div data-reveal className="card flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-title text-fg">{copy.ecosystem.platformName}</h3>
                <StatusPill status={AVAILABILITY.danPlatform} copy={copy} />
              </div>
              <p className="mt-2 text-body text-fg-muted">{copy.ecosystem.platformText}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {copy.ecosystem.platformModules.map((m) => (
                  <li key={m} className="rounded-full bg-surface-muted px-3 py-1 text-caption font-medium text-fg">
                    {m}
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-quote bg-flame-50 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-bold text-fg">{copy.ecosystem.playName}</h4>
                  <StatusPill status={AVAILABILITY.danPlay} copy={copy} />
                </div>
                <p className="mt-1.5 text-body text-fg-muted">{copy.ecosystem.playText}</p>
              </div>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {TOOLS.map((tool, i) => (
                <li key={tool} data-reveal className={`card flex flex-col ${i === TOOLS.length - 1 ? "sm:col-span-2" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[18px] font-bold text-fg">{copy.ecosystem.tools[tool].name}</h3>
                    <StatusPill status={AVAILABILITY[tool]} copy={copy} />
                  </div>
                  <p className="mt-2 text-body text-fg-muted">{copy.ecosystem.tools[tool].text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* 05 Comparison */}
        <Section id="compare" eyebrow={copy.compare.eyebrow} title={copy.compare.title} subtitle={copy.compare.subtitle}>
          <div data-reveal>
            <CompareTable caption={copy.compare.summary} rows={SUMMARY} copy={copy} />
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {GROUPS.map((g) => (
              <details key={g.key} data-reveal className="group rounded-card bg-surface ring-1 ring-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 text-[17px] font-semibold text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                  {copy.compare.groups[g.key as keyof PricingCopy["compare"]["groups"]]}
                  <ChevronDown size={20} aria-hidden className="shrink-0 text-fg-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <div className="px-3 pb-4 sm:px-4">
                  <CompareTable caption={copy.compare.groups[g.key as keyof PricingCopy["compare"]["groups"]]} rows={g.rows} copy={copy} bare />
                </div>
              </details>
            ))}
          </div>
          <p className="mt-5 max-w-[80ch] text-caption text-fg-muted">{copy.compare.legend}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {(["closedBeta", "comingSoon", "planned", "notVerified"] as const).map((s) => (
              <li key={s} className="flex items-center gap-2 text-caption text-fg-muted">
                <StatusPill status={s} copy={copy} />
                {copy.statusLegend[s]}
              </li>
            ))}
          </ul>
        </Section>

        {/* 06 Resource limits */}
        <Section id="limits" eyebrow={copy.limits.eyebrow} title={copy.limits.title} subtitle={copy.limits.subtitle} tone="white" badge={copy.limits.badge}>
          <div data-reveal className="relative overflow-x-auto rounded-card bg-surface ring-1 ring-line">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption className="sr-only">
                {copy.limits.title} — {copy.limits.badge}
              </caption>
              <PlanHead copy={copy} />
              <tbody>
                {(Object.keys(LIMITS) as LimitKey[]).map((k) => (
                  <tr key={k} className="border-t border-line">
                    <th scope="row" className="px-5 py-3.5 text-[14.5px] font-medium text-fg">
                      {copy.limits.rows[k]}
                    </th>
                    {PLAN_IDS.map((p) => {
                      const v = LIMITS[k][p];
                      const text = v === "trial" ? copy.limits.trial : k === "storageGb" ? `${formatNumber(v)} ${copy.limits.gb}` : k === "aiCredits" ? `${v}x` : formatNumber(v);
                      return (
                        <td key={p} className={`px-3 py-3.5 text-center text-[14.5px] font-semibold text-fg tabular-nums ${p === RECOMMENDED_PLAN ? "bg-flame-50/60" : ""}`}>
                          {text}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-5 flex flex-col gap-2">
            {copy.limits.notes.map((n) => (
              <li key={n} className="flex items-start gap-2 text-caption text-fg-muted">
                <Info size={14} aria-hidden className="mt-0.5 shrink-0" />
                {n}
              </li>
            ))}
          </ul>
        </Section>

        {/* 07 AI Credits */}
        <Section id="ai-credits" eyebrow={copy.ai.eyebrow} title={copy.ai.title} subtitle={copy.ai.subtitle}>
          <div className="grid gap-5 lg:grid-cols-2">
            <div data-reveal className="card">
              <h3 className="text-title text-fg">{copy.ai.scaleTitle}</h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {([...PLAN_IDS, "enterprise"] as const).map((p) => {
                  const mult = p === "enterprise" ? null : LIMITS.aiCredits[p];
                  const width = mult === null ? 100 : mult === "trial" ? 6 : (mult / 6) * 100;
                  return (
                    <li key={p} className="grid grid-cols-[88px_1fr_96px] items-center gap-3 text-[14.5px]">
                      <span className="font-semibold text-fg">{p === "enterprise" ? copy.ai.enterprise : copy.plans[p].name}</span>
                      <span className="h-2.5 overflow-hidden rounded-full bg-surface-muted">
                        <span
                          className={`block h-full rounded-full ${p === "enterprise" ? "bg-navy-200" : p === RECOMMENDED_PLAN ? "bg-flame-500" : "bg-navy-800"}`}
                          style={{ width: `${width}%` }}
                        />
                      </span>
                      <span className="text-right font-semibold text-fg tabular-nums">{copy.ai.scale[p]}</span>
                    </li>
                  );
                })}
              </ul>
              <h3 className="mt-8 text-[17px] font-bold text-fg">{copy.ai.usedByTitle}</h3>
              <ul className="mt-3 flex flex-col gap-2.5">
                {AI_CREDITS.usedBy.map((tool) => (
                  <li key={tool} className="flex items-center justify-between gap-3 text-[14.5px] text-fg">
                    <span className="flex items-center gap-2">
                      <Sparkles size={15} aria-hidden className="text-flame-700" />
                      {copy.compare.rows[tool as keyof PricingCopy["compare"]["rows"]]}
                    </span>
                    <StatusPill status={AVAILABILITY[tool]} copy={copy} />
                  </li>
                ))}
                <li className="flex items-center justify-between gap-3 text-[14.5px] text-fg">
                  <span className="flex items-center gap-2">
                    <Sparkles size={15} aria-hidden className="text-flame-700" />
                    {copy.ai.laterTools}
                  </span>
                  <StatusPill status="planned" copy={copy} />
                </li>
              </ul>
            </div>
            <div data-reveal className="card flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-title text-fg">{copy.ai.plannedTitle}</h3>
                <StatusPill status={AI_CREDITS.status} copy={copy} />
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {AI_CREDITS.plannedUi.map((k) => (
                  <li key={k} className="rounded-control bg-surface-muted px-4 py-3 text-[14.5px] font-medium text-fg">
                    {copy.ai.plannedUi[k as keyof PricingCopy["ai"]["plannedUi"]]}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-col gap-2">
                {copy.ai.notes.map((n) => (
                  <li key={n} className="flex items-start gap-2 text-caption text-fg-muted">
                    <Info size={14} aria-hidden className="mt-0.5 shrink-0" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 08 Founding Members — rendered only when the Owner turns the promotion on. */}
        {PROMOTIONS.foundingMembers.enabled && <Founding copy={copy} vars={vars} />}

        {/* 09 Enterprise */}
        <section id="enterprise" className="hd-dark scroll-mt-24 bg-canvas py-24 sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div data-reveal>
              <span className="eyebrow !text-flame-400">{copy.enterprise.eyebrow}</span>
              <h2 className="heading-lg mt-5 max-w-[14ch] text-fg">{copy.enterprise.title}</h2>
              <p className="mt-5 max-w-[48ch] text-body-lg text-fg-muted">{copy.enterprise.subtitle}</p>
              <SmartLink href={ent.href} className="btn-ghost-dark group mt-8">
                <Building2 size={18} aria-hidden />
                {ent.label}
                <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </SmartLink>
            </div>
            <div data-reveal className="rounded-card bg-surface p-7 ring-1 ring-line">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-title text-fg">{copy.enterprise.capabilitiesTitle}</h3>
                <StatusPill status="planned" copy={copy} />
              </div>
              <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {ENTERPRISE.capabilities.map((cap) => (
                  <li key={cap.key} className="flex items-start gap-2.5 text-[14.5px] text-fg">
                    <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-flame-400" />
                    {copy.enterprise.capabilities[cap.key as keyof PricingCopy["enterprise"]["capabilities"]]}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-caption text-fg-muted">{copy.enterprise.note}</p>
            </div>
          </div>
        </section>

        {/* 10 FAQ */}
        <Section id="faq" eyebrow={copy.faq.eyebrow} title={copy.faq.title} tone="white" center>
          <div className="mx-auto max-w-[820px] divide-y divide-line rounded-card bg-surface ring-1 ring-line">
            {copy.faq.items.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown size={20} aria-hidden className="shrink-0 text-flame-700 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="mt-3 text-body text-fg-muted">{fill(f.a, vars)}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* 11 Final CTA */}
        <section className="py-24 sm:py-28">
          <div className="container-x text-center">
            <h2 data-reveal className="heading-lg mx-auto max-w-[18ch] text-navy-900">
              {copy.final.title}
            </h2>
            <p data-reveal className="mx-auto mt-5 max-w-[560px] text-body-lg text-fg-muted">
              {copy.final.subtitle}
            </p>
            <div data-reveal className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <SmartLink href={betaHref} className="btn-secondary group">
                {copy.cta.beta}
                <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </SmartLink>
              <SmartLink href={contactHref} className="btn-ghost">
                {copy.cta.contact}
              </SmartLink>
            </div>
          </div>
        </section>
      </main>
      {/* 12 Footer */}
      <Footer t={t} locale={locale} alternate={alternates[locale === "vi" ? "en" : "vi"]} />
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  badge,
  tone = "paper",
  center = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  badge?: string;
  tone?: "paper" | "white";
  center?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${tone === "white" ? "bg-white" : "bg-paper"}`}>
      <div className="container-x">
        <div data-reveal className={center ? "text-center" : ""}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className={`heading-lg mt-5 max-w-[20ch] text-navy-900 ${center ? "mx-auto" : ""}`}>{title}</h2>
          {badge && <p className="badge mt-5 bg-warning-soft text-warning">{badge}</p>}
          {subtitle && <p className={`mt-5 max-w-[62ch] text-body-lg text-fg-muted ${center ? "mx-auto" : ""}`}>{subtitle}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function PlanHead({ copy, sticky = false }: { copy: PricingCopy; sticky?: boolean }) {
  return (
    <thead className={sticky ? "lg:sticky lg:top-16 lg:z-10" : ""}>
      <tr className="bg-surface">
        <th scope="col" className="w-[34%] px-5 py-4 text-caption font-semibold tracking-wide text-fg-muted uppercase">
          {copy.compare.feature}
        </th>
        {PLAN_IDS.map((p) => (
          <th key={p} scope="col" className={`px-3 py-4 text-center ${p === RECOMMENDED_PLAN ? "bg-flame-50" : ""}`}>
            <span className="block text-[15px] font-bold text-fg">{copy.plans[p].name}</span>
            <span className="block text-caption font-medium text-fg-muted tabular-nums">
              {p === "free" ? copy.card.freePrice : formatVnd(PLANS[p].monthly)}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

function Cell({ level, copy }: { level: Level; copy: PricingCopy }) {
  const label = copy.compare.levels[level];
  if (level === "included")
    return (
      <>
        <Check size={18} aria-hidden className="mx-auto text-success" />
        <span className="sr-only">{label}</span>
      </>
    );
  if (level === "notIncluded")
    return (
      <>
        <Minus size={18} aria-hidden className="mx-auto text-fg-subtle" />
        <span className="sr-only">{label}</span>
      </>
    );
  return <span className={level === "tbd" ? "text-fg-muted" : "font-semibold text-fg"}>{label}</span>;
}

function CompareTable({ caption, rows, copy, bare = false }: { caption: string; rows: Row[]; copy: PricingCopy; bare?: boolean }) {
  // Horizontal scroll stays inside this box on small screens; on desktop the header sticks under the navbar.
  return (
    <div className={`relative overflow-x-auto lg:overflow-visible ${bare ? "" : "rounded-card bg-surface ring-1 ring-line"}`}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <PlanHead copy={copy} sticky={!bare} />
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className="border-t border-line">
              <th scope="row" className="px-5 py-3.5 text-[14.5px] font-medium text-fg">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {copy.compare.rows[r.key as keyof PricingCopy["compare"]["rows"]]}
                  {r.availability !== "available" && <StatusPill status={r.availability} copy={copy} />}
                </span>
              </th>
              {PLAN_IDS.map((p: PlanId) => (
                <td key={p} className={`px-3 py-3.5 text-center text-[14px] ${p === RECOMMENDED_PLAN ? "bg-flame-50/60" : ""}`}>
                  <Cell level={r.values[p]} copy={copy} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Founding({ copy, vars }: { copy: PricingCopy; vars: Record<string, string> }) {
  const f = PROMOTIONS.foundingMembers;
  const paid = PLAN_IDS.filter((p): p is Exclude<PlanId, "free"> => p !== "free");
  return (
    <Section id="founding" eyebrow={copy.founding.eyebrow} title={copy.founding.title} subtitle={fill(copy.founding.subtitle, vars)} tone="white">
      <div data-reveal className="relative overflow-x-auto rounded-card bg-surface ring-1 ring-line">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <caption className="sr-only">{copy.founding.title}</caption>
          <thead>
            <tr>
              <th scope="col" className="px-5 py-4 text-caption font-semibold text-fg-muted uppercase">{copy.founding.plan}</th>
              <th scope="col" className="px-5 py-4 text-right text-caption font-semibold text-fg-muted uppercase">{copy.founding.standard}</th>
              <th scope="col" className="px-5 py-4 text-right text-caption font-semibold text-fg-muted uppercase">{copy.founding.founding}</th>
            </tr>
          </thead>
          <tbody>
            {paid.map((p) => (
              <tr key={p} className="border-t border-line">
                <th scope="row" className="px-5 py-3.5 font-semibold text-fg">{copy.plans[p].name}</th>
                <td className="px-5 py-3.5 text-right text-fg-muted tabular-nums">
                  <s>{formatVnd(PLANS[p].monthly)}</s> {copy.card.perMonth}
                </td>
                <td className="px-5 py-3.5 text-right font-bold text-fg tabular-nums">
                  {formatVnd(f.monthly[p])} {copy.card.perMonth}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-5 flex flex-col gap-2">
        {copy.founding.notes.map((n) => (
          <li key={n} className="flex items-start gap-2 text-caption text-fg-muted">
            <Info size={14} aria-hidden className="mt-0.5 shrink-0" />
            {fill(n, vars)}
          </li>
        ))}
      </ul>
    </Section>
  );
}
