"use client";

import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import SmartLink from "../SmartLink";
import {
  AVAILABILITY,
  PLAN_IDS,
  PLANS,
  RECOMMENDED_PLAN,
  CURRENCY,
  annualSavings,
  formatNumber,
  formatVnd,
  monthlyEquivalent,
  type Availability,
  type Billing,
} from "@/config/pricing";
import { fill, notOnSale, planCta, pricingVars } from "@/lib/pricing";
import { PLAN_CARD_BACKGROUND, PlanBackgroundAnimator, PlanMark, PlanStrip } from "./PlanMark";
import type { PricingCopy } from "@/content/pricing.vi";
import type { Locale } from "@/content";

// Neutral chip + coloured dot (colour is never the only signal), as on the Products page.
const statusDot: Record<Availability, string> = {
  available: "bg-success",
  closedBeta: "bg-info",
  comingSoon: "bg-flame-500",
  planned: "bg-fg-subtle",
  notVerified: "bg-warning",
};

export function StatusPill({ status, copy, className = "" }: { status: Availability; copy: PricingCopy; className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-muted px-2.5 py-0.5 text-caption font-semibold whitespace-nowrap text-fg ${className}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} />
      {copy.status[status]}
    </span>
  );
}

/** Monthly / Yearly switch: a radio group (arrow keys move between options). */
export function BillingToggle({
  billing,
  onChange,
  copy,
  locale,
  compact = false,
}: {
  billing: Billing;
  onChange: (b: Billing) => void;
  copy: PricingCopy;
  locale: Locale;
  /** Homepage variant: savings badge beside the switch, no hint line. */
  compact?: boolean;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const options: Billing[] = ["monthly", "yearly"];
  const vars = pricingVars(locale);

  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = billing === "monthly" ? "yearly" : "monthly";
    onChange(next);
    refs.current[options.indexOf(next)]?.focus();
  };

  return (
    <div className={compact ? "flex flex-wrap items-center justify-center gap-3" : "flex flex-col items-center gap-3"}>
      <div role="radiogroup" aria-label={copy.billing.label} onKeyDown={onKey} className="relative flex rounded-full bg-surface p-1 ring-1 ring-line">
        <span
          aria-hidden
          className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-secondary transition-transform duration-500 ease-out-expo motion-reduce:transition-none ${
            billing === "yearly" ? "translate-x-full" : ""
          }`}
        />
        {options.map((b, i) => (
          <button
            key={b}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={billing === b}
            tabIndex={billing === b ? 0 : -1}
            onClick={() => onChange(b)}
            className={`relative z-10 w-32 rounded-full py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              billing === b ? "text-on-secondary" : "text-fg-muted hover:text-fg"
            }`}
          >
            {b === "monthly" ? copy.billing.monthly : copy.billing.yearly}
          </button>
        ))}
      </div>
      {compact ? (
        <span className="badge bg-success-soft text-success">{fill(copy.preview.save, vars)}</span>
      ) : (
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-caption text-fg-muted">
          <span className="badge bg-success-soft text-success">{fill(copy.billing.save, vars)}</span>
          {copy.billing.hint}
        </p>
      )}
    </div>
  );
}

/** The four plan cards. Prices, CTAs and statuses all come from config/pricing.ts. */
export function PlanGrid({ billing, copy, locale, headingLevel = "h3" }: { billing: Billing; copy: PricingCopy; locale: Locale; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <PlanBackgroundAnimator>
      <ul className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {PLAN_IDS.map((id) => {
        const plan = PLANS[id];
        const c = copy.plans[id];
        const featured = id === RECOMMENDED_PLAN;
        const ultra = id === "ultra";
        const yearly = billing === "yearly";
        const free = plan.monthly === 0;
        const amount = yearly ? plan.annual : plan.monthly;
        const cta = planCta(plan, copy, locale);
        const vars = { equivalent: formatVnd(monthlyEquivalent(plan)), savings: formatVnd(annualSavings(plan)) };

        return (
          <li
            key={id}
            data-reveal
            style={{ background: PLAN_CARD_BACKGROUND[id], backgroundSize: "200% 200%" }}
            className={`plan-card-bg relative flex flex-col rounded-card p-7 ${
              featured ? "shadow-card-hover ring-2 ring-flame-500" : ultra ? "ring-1 ring-line-strong" : "ring-1 ring-line"
            }`}
          >
            {featured && (
              <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3.5 py-1 text-caption font-bold text-white">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-flame-400" />
                {copy.card.recommended}
              </span>
            )}

            <PlanStrip id={id} />
            <PlanMark id={id} />
            <H className="text-title text-fg">{c.name}</H>
            <p className="mt-0.5 text-caption font-semibold tracking-wide text-fg-muted uppercase">{c.motto}</p>
            <p className="mt-3 min-h-[3.2em] text-body text-fg-muted">{c.tagline}</p>

            {/* Fixed-height price block: switching billing never shifts the layout. */}
            <div className="mt-5 min-h-[128px]" aria-live="polite">
              <p className="flex flex-wrap items-baseline gap-x-1.5 whitespace-nowrap">
                {free ? (
                  <span key={`${id}-${billing}`} className="text-[30px] leading-none font-extrabold tracking-tight text-fg motion-safe:animate-fade-up">
                    {copy.card.freePrice}
                  </span>
                ) : (
                  <>
                    <span key={`${id}-${billing}`} className="text-[30px] leading-none font-extrabold tracking-tight text-fg tabular-nums motion-safe:animate-fade-up">
                      {formatNumber(amount)}
                    </span>
                    <span className="text-[15px] font-bold text-fg">{CURRENCY}</span>
                    <span className="text-body text-fg-muted">{yearly ? copy.card.perYear : copy.card.perMonth}</span>
                  </>
                )}
              </p>
              <p className="mt-2 text-caption text-fg-muted">
                {free ? copy.card.freeForever : yearly ? copy.card.billedYearly : copy.card.billedMonthly}
              </p>
              {yearly && !free && <p className="mt-0.5 text-caption font-semibold text-success">{fill(copy.card.equivalent, vars)}</p>}
            </div>

            {notOnSale && (
              <p className="mb-3">
                <span className="badge bg-surface-muted text-fg-muted">{copy.card.notOnSale}</span>
              </p>
            )}
            <SmartLink href={cta.href} className={`group w-full ${featured ? "btn-secondary" : "btn-ghost !bg-surface-muted"}`}>
              {cta.label}
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </SmartLink>

            <p className="mt-6 text-caption text-fg-muted">
              <span className="font-semibold text-fg">{copy.card.audience}: </span>
              {c.audience}
            </p>

            <ul aria-label={copy.card.benefitsTitle} className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
              {plan.benefits.map((b) => {
                const status = b.tool ? AVAILABILITY[b.tool] : undefined;
                return (
                  <li key={b.key} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-fg">
                    <span aria-hidden className={`mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-white ${featured ? "bg-flame-500" : "bg-navy-800"}`}>
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {copy.benefits[b.key as keyof PricingCopy["benefits"]]}
                      {status && status !== "available" && <StatusPill status={status} copy={copy} />}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
      </ul>
    </PlanBackgroundAnimator>
  );
}
