// Glue between config/pricing.ts (numbers) and content/pricing.{vi,en}.ts (words).
import {
  ENTERPRISE,
  PLANS,
  PROMOTIONS,
  SALES,
  annualSavings,
  annualSavingsPercent,
  formatPercent,
  formatVnd,
  monthlyEquivalent,
  type CtaRoute,
  type Plan,
} from "@/config/pricing";
import { pagePath, type Locale } from "@/content";
import { pricingVi, type PricingCopy } from "@/content/pricing.vi";
import { pricingEn } from "@/content/pricing.en";

export const pricingCopy: Record<Locale, PricingCopy> = { vi: pricingVi, en: pricingEn };

/** Values that copy can reference as {name}. Computed from the config so text never drifts from prices. */
export function pricingVars(locale: Locale): Record<string, string> {
  const vars: Record<string, string> = {
    percent: formatPercent(annualSavingsPercent(), locale),
    seats: String(PROMOTIONS.foundingMembers.seats),
    months: String(PROMOTIONS.foundingMembers.durationMonths),
  };
  for (const p of Object.values(PLANS)) {
    vars[`${p.id}.monthly`] = formatVnd(p.monthly);
    vars[`${p.id}.annual`] = formatVnd(p.annual);
    vars[`${p.id}.twelve`] = formatVnd(p.monthly * 12);
    vars[`${p.id}.savings`] = formatVnd(annualSavings(p));
    vars[`${p.id}.equivalent`] = formatVnd(monthlyEquivalent(p));
  }
  return vars;
}

export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{([\w.]+)\}/g, (m, k: string) => vars[k] ?? m);
}

const routeHref = (route: CtaRoute, locale: Locale) => pagePath(route, locale);

/**
 * CTA for a plan. While nothing is on sale (SALES flags false) every plan points to an existing,
 * honest page (Beta or Contact) instead of a checkout or sign-up that does not exist.
 */
export function planCta(plan: Plan, copy: PricingCopy, locale: Locale): { label: string; href: string } {
  const url = plan.id === "free" ? SALES.registrationEnabled && SALES.registrationUrl : SALES.checkoutEnabled && SALES.checkoutUrl;
  if (url) return { label: copy.cta[plan.cta.launch], href: url };
  return { label: copy.cta[plan.cta.fallback], href: routeHref(plan.cta.fallback, locale) };
}

export function enterpriseCta(copy: PricingCopy, locale: Locale): { label: string; href: string } {
  const url = SALES.salesContactUrl;
  if (url) return { label: copy.cta[ENTERPRISE.cta.launch], href: url };
  return { label: copy.cta[ENTERPRISE.cta.fallback], href: routeHref(ENTERPRISE.cta.fallback, locale) };
}

/** True while no plan can actually be bought: cards then carry a "not on sale" label. */
export const notOnSale = !(SALES.checkoutEnabled && SALES.checkoutUrl);

/** Path of the pricing page in each language. */
export const pricingPath: Record<Locale, string> = { vi: "/pricing/", en: "/en/pricing/" };

/** Anchor of the plan cards on the pricing page. */
export const PLANS_ANCHOR = "plans";

/** Link from the homepage preview to the pricing page: same language, same billing choice, lands on the cards. */
export function pricingDetailsHref(locale: Locale, billing: "monthly" | "yearly"): string {
  return `${pricingPath[locale]}${billing === "yearly" ? "?billing=yearly" : ""}#${PLANS_ANCHOR}`;
}

/** Billing choice passed in the URL (?billing=yearly), or null. */
export function billingFromSearch(search: string): "monthly" | "yearly" | null {
  const v = new URLSearchParams(search).get("billing");
  return v === "yearly" || v === "monthly" ? v : null;
}
