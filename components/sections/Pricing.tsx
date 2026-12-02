"use client";

import { useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import SplitReveal from "../anim/SplitReveal";
import SmartLink from "../SmartLink";
import { BillingToggle, PlanGrid } from "../pricing/PlanCards";
import { pricingCopy, pricingPath } from "@/lib/pricing";
import type { Billing } from "@/config/pricing";
import type { Locale } from "@/content";

/** Homepage preview of the pricing page: same cards and toggle, same config (config/pricing.ts). */
export default function Pricing({ locale }: { locale: Locale }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const copy = pricingCopy[locale];

  return (
    <section id="pricing" className="relative bg-paper py-28 sm:py-36">
      <div className="container-x">
        <div className="text-center">
          <span data-reveal className="eyebrow">
            {copy.hero.eyebrow}
          </span>
          <SplitReveal className="heading-lg mx-auto mt-5 max-w-[17ch] text-navy-900">{copy.hero.title}</SplitReveal>
          <p data-reveal role="note" className="mx-auto mt-6 flex max-w-[640px] items-start gap-2.5 rounded-control bg-surface px-4 py-3 text-left text-[14px] font-medium text-fg ring-1 ring-line">
            <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-info" />
            {copy.hero.notice}
          </p>
          <div data-reveal className="mt-10">
            <BillingToggle billing={billing} onChange={setBilling} copy={copy} locale={locale} />
          </div>
        </div>

        <div className="mt-12">
          <PlanGrid billing={billing} copy={copy} locale={locale} />
        </div>

        <div data-reveal className="mt-10 text-center">
          <SmartLink href={pricingPath[locale]} className="group inline-flex items-center gap-1.5 rounded-full text-[15px] font-semibold text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
            {copy.preview.link}
            <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
