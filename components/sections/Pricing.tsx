"use client";

import { ArrowRight } from "lucide-react";
import SplitReveal from "../anim/SplitReveal";
import SmartLink from "../SmartLink";
import { pagePath, type Dictionary, type Locale } from "@/content";

/**
 * Homepage pricing preview (Pricing V1.0, confirmed by the Owner): plan names and prices only.
 * Plan benefits are not specified yet, so none are shown or invented; "See more details" opens /pricing/.
 */
export default function Pricing({ t, locale }: { t: Dictionary; locale: Locale }) {
  const p = t.pricing;
  return (
    <section id="pricing" className="relative bg-paper py-28 sm:py-36">
      <div className="container-x">
        <div className="text-center">
          <span data-reveal className="eyebrow">
            {p.eyebrow}
          </span>
          <SplitReveal className="heading-lg mx-auto mt-5 max-w-[17ch] text-navy-900">{p.title}</SplitReveal>
          <p data-reveal role="note" className="mx-auto mt-5 max-w-[560px] rounded-control bg-surface-muted px-4 py-2.5 text-[14px] font-medium text-fg">
            {p.note}
          </p>
        </div>

        <ul className="mx-auto mt-14 grid max-w-[1100px] gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {p.plans.map((plan) => {
            const numeric = /\d/.test(plan.price);
            return (
              <li key={plan.name} data-reveal className="flex flex-col rounded-card bg-surface p-6 text-center ring-1 ring-line">
                <h3 className="text-title text-fg">{plan.name}</h3>
                <p className="mt-5 flex items-baseline justify-center gap-1">
                  <span className="text-[32px] leading-none font-extrabold tracking-tight text-navy-900">{plan.price}</span>
                  {numeric && plan.price !== "0đ" && <span className="text-caption text-fg-muted">{p.perMonth}</span>}
                </p>
              </li>
            );
          })}
        </ul>

        <div data-reveal className="mt-10 flex justify-center">
          <SmartLink href={pagePath("pricing", locale)} className="btn-secondary group">
            {p.more}
            <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
