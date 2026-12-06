import { asset } from "@/lib/asset";
import type { PlanId } from "@/config/pricing";

/**
 * Per-plan logo mark for the pricing cards, cut from the Owner's artwork:
 * Free keeps the default navy mark, Plus is pink, Pro is blue, Ultra is
 * purple/orange. The mark is decorative — the plan name next to it is the
 * accessible label — so it is hidden from assistive technology.
 * The white rounded chip keeps the mark legible on light cards and on the
 * dark-navy featured Pro card on the homepage.
 */
const PLAN_MARK_SRC: Record<PlanId, string> = {
  free: "/brand/plan-mark-free.png",
  plus: "/brand/plan-mark-plus.png",
  pro: "/brand/plan-mark-pro.png",
  ultra: "/brand/plan-mark-ultra.png",
};

export function PlanMark({ id }: { id: PlanId }) {
  return (
    <span className="relative mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 ring-1 ring-line shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(PLAN_MARK_SRC[id])} alt="" aria-hidden className="h-full w-full object-contain" />
    </span>
  );
}
