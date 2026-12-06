"use client";

import { useState } from "react";
import { ArrowRight, Building2, Check, Info } from "lucide-react";
import SplitReveal from "../anim/SplitReveal";
import SmartLink from "../SmartLink";
import { BillingToggle, StatusPill } from "../pricing/PlanCards";
import { PLAN_CARD_BACKGROUND, PlanBackgroundAnimator, PlanMark, PlanStrip } from "../pricing/PlanMark";
import {
  AVAILABILITY,
  CURRENCY,
  PLAN_IDS,
  PLANS,
  PREVIEW_HIGHLIGHTS,
  RECOMMENDED_PLAN,
  annualSavings,
  formatNumber,
  formatVnd,
  monthlyEquivalent,
  type Billing,
  type ToolId,
} from "@/config/pricing";
import { enterpriseCta, fill, notOnSale, planCta, pricingCopy, pricingDetailsHref } from "@/lib/pricing";
import type { PricingCopy } from "@/content/pricing.vi";
import type { Locale } from "@/content";

type Highlight = { key: string; tool?: ToolId };

/**
 * Homepage quick pricing (per-plan tinted cards, monthly/yearly switch).
 * Every price, status and CTA comes from config/pricing.ts — the same source as the pricing page —
 * so changing a price there updates both. The full comparison stays on the pricing page.
 * Pro is no longer a dark-navy card: like the other plans it now uses its own
 * blue tint, identified by its logo mark and animated gradient strip.
 */
export default function Pricing({ locale }: { locale: Locale }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const copy = pricingCopy[locale];
  const p = copy.preview;
  const ent = enterpriseCta(copy, locale);

  return (
    <section id="pricing" className="relative bg-paper py-28 sm:py-36">
      <div className="container-x">
        <div className="text-center">
          <span data-reveal className="eyebrow">
            {copy.hero.eyebrow}
          </span>
          <SplitReveal className="heading-lg mx-auto mt-5 max-w-[17ch] text-navy-900">{p.title}</SplitReveal>
          <p data-reveal role="note" className="mx-auto mt-6 flex max-w-[640px] items-start gap-2.5 rounded-control bg-surface px-4 py-3 text-left text-[14px] font-medium text-fg ring-1 ring-line">
            <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-info" />
            {copy.hero.notice}
          </p>
          <div data-reveal className="mt-10">
            <BillingToggle billing={billing} onChange={setBilling} copy={copy} locale={locale} compact />
          </div>
        </div>

        {/* Four individual plans: 1 col → 2 cols (tablet) → 4 cols (≥1280px). */}
        <PlanBackgroundAnimator>
          <ul className="mt-14 grid items-stretch gap-6 md:grid-cols-2 xl:mt-16 xl:grid-cols-4 xl:gap-5">
            {PLAN_IDS.map((id) => (
              <PlanCard key={id} id={id} billing={billing} copy={copy} locale={locale} />
            ))}
          </ul>
        </PlanBackgroundAnimator>

        {/* Enterprise: a full-width horizontal card under the four plans. */}
        <div data-reveal className="mt-6 grid gap-7 rounded-card bg-surface xl:mt-10 p-7 ring-1 ring-line sm:p-8 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden className="grid h-10 w-10 place-items-center rounded-chip bg-navy-800 text-white">
                <Building2 size={20} />
              </span>
              <h3 className="text-title text-fg">{p.enterpriseName}</h3>
            </div>
            <p className="mt-3 text-body text-fg-muted">{p.enterpriseAudience}</p>
            <p className="mt-4 text-[30px] leading-none font-extrabold tracking-tight text-fg">{p.enterprisePrice}</p>
            <p className="mt-2 text-caption text-fg-muted">{p.enterpriseNote}</p>
          </div>
          <HighlightList items={PREVIEW_HIGHLIGHTS.enterprise} copy={copy} twoCols />
          <SmartLink href={ent.href} className="group btn-ghost !bg-surface-muted w-full lg:w-auto">
            {ent.label}
            <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>

        {/* Gateway to the detailed pricing page (same language, keeps the billing choice). */}
        <div data-reveal className="mt-14 flex flex-col items-center text-center">
          <p className="max-w-[52ch] text-body-lg text-fg-muted">{p.detailsIntro}</p>
          <SmartLink href={pricingDetailsHref(locale, billing)} className="group btn-secondary mt-6">
            {p.details}
            <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}

function PlanCard({ id, billing, copy, locale }: { id: (typeof PLAN_IDS)[number]; billing: Billing; copy: PricingCopy; locale: Locale }) {
  const plan = PLANS[id];
  const p = copy.preview;
  const featured = id === RECOMMENDED_PLAN;
  const free = plan.monthly === 0;
  const yearly = billing === "yearly" && !free;
  const amount = yearly ? monthlyEquivalent(plan) : plan.monthly;
  const cta = planCta(plan, copy, locale);

  return (
    <li
      data-reveal
      style={{ background: PLAN_CARD_BACKGROUND[id], backgroundSize: "200% 200%" }}
      className={`plan-card-bg group/card relative flex flex-col rounded-card p-7 text-fg transition-[transform,box-shadow] duration-500 ease-out-expo motion-safe:hover:-translate-y-1.5 ${
        featured ? "shadow-window ring-2 ring-flame-500 xl:-my-4 xl:py-11" : "ring-1 ring-line hover:shadow-card-hover"
      }`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-7 rounded-full bg-flame-500 px-3.5 py-1 text-caption font-bold text-navy-950 shadow-cta">
          {p.recommended}
        </span>
      )}

      <PlanStrip id={id} />
      <PlanMark id={id} />
      <h3 className="relative text-title text-fg">{copy.plans[id].name}</h3>
      <p className="relative mt-1 min-h-[3em] text-[14px] leading-snug text-fg-muted">{p.audiences[id]}</p>

      {/* Fixed-height price block: switching billing never shifts the layout. */}
      <div className="relative mt-5 min-h-[112px]" aria-live="polite">
        <p className="flex items-baseline gap-x-1.5 whitespace-nowrap">
          {free ? (
            <span key={`${id}-${billing}`} className="text-[32px] leading-none font-extrabold tracking-tight motion-safe:animate-fade-up">
              {copy.card.freePrice}
            </span>
          ) : (
            <>
              <span key={`${id}-${billing}`} className="text-[32px] leading-none font-extrabold tracking-tight tabular-nums motion-safe:animate-fade-up">
                {formatNumber(amount)}
              </span>
              <span className="text-[14px] font-bold">
                {CURRENCY}
                <span className="font-medium text-fg-muted">{copy.card.perMonth}</span>
              </span>
            </>
          )}
        </p>
        {free ? (
          <p className="mt-2 text-caption text-fg-muted">{copy.card.freeForever}</p>
        ) : yearly ? (
          <>
            <p className="mt-2 text-caption text-fg-muted">{p.equivalentNote}</p>
            <p className="mt-1 text-caption font-semibold text-fg">
              {fill(p.billedYearly, { annual: formatVnd(plan.annual) })}
              <span className="text-success"> · {fill(p.yearlySavings, { savings: formatVnd(annualSavings(plan)) })}</span>
            </p>
          </>
        ) : (
          <p className="mt-2 text-caption text-fg-muted">{copy.card.billedMonthly}</p>
        )}
      </div>

      {notOnSale && (
        <p className="relative mb-3">
          <span className="badge bg-surface-muted text-fg-muted">{copy.card.notOnSale}</span>
        </p>
      )}
      <SmartLink href={cta.href} className={`group relative w-full ${featured ? "btn-secondary" : "btn-ghost !bg-surface-muted"}`}>
        {cta.label}
        <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
      </SmartLink>

      <div className="relative mt-7 border-t border-line pt-6">
        <HighlightList items={PREVIEW_HIGHLIGHTS[id]} copy={copy} accent={featured} />
      </div>
    </li>
  );
}

/** Short benefit list. A tool's status pill is shown once per card (first mention), so nothing unreleased reads as live. */
function HighlightList({ items, copy, accent = false, twoCols = false }: { items: Highlight[]; copy: PricingCopy; accent?: boolean; twoCols?: boolean }) {
  const seen = new Set<ToolId>();
  return (
    <ul aria-label={copy.card.benefitsTitle} className={`flex flex-col gap-3 ${twoCols ? "sm:grid sm:grid-cols-2 sm:gap-x-6" : ""}`}>
      {items.map((h) => {
        const status = h.tool && !seen.has(h.tool) ? AVAILABILITY[h.tool] : undefined;
        if (h.tool) seen.add(h.tool);
        return (
          <li key={h.key} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-fg">
            <span aria-hidden className={`mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-white ${accent ? "bg-flame-500" : "bg-navy-800"}`}>
              <Check size={11} strokeWidth={3} />
            </span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {copy.preview.highlights[h.key as keyof PricingCopy["preview"]["highlights"]]}
              {status && status !== "available" && <StatusPill status={status} copy={copy} />}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
