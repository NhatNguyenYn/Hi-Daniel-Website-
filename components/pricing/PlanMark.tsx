import { asset } from "@/lib/asset";
import type { PlanId } from "@/config/pricing";

/**
 * Per-plan logo mark for the pricing cards, cut from the Owner's artwork:
 * Free keeps the default navy mark, Plus is pink, Pro is blue, Ultra is
 * purple/orange. The mark is decorative — the plan name next to it is the
 * accessible label — so it is hidden from assistive technology.
 * The white rounded chip keeps the mark legible on the tinted card
 * backgrounds below.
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

/**
 * Tinted card backgrounds, one per plan. Free stays white; the paid plans
 * use a soft tint of their own colour so the card itself identifies the
 * plan at a glance. Text stays dark navy on these light tints.
 */
export const PLAN_CARD_BACKGROUND: Record<PlanId, string> = {
  free: "linear-gradient(135deg, #ffffff, #ffffff)",
  plus: "linear-gradient(135deg, #fff1f2, #ffe4e6)",
  pro: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
  ultra: "linear-gradient(135deg, #f3e8ff, #ffedd5)",
};

/**
 * Animated gradient strip across the top of each card. The gradient is
 * wider than the strip (background-size 200%) and the `animate-plan-gradient`
 * keyframes in app/globals.css move it back and forth (alternate), so the
 * colours visibly shift in both directions. Free gets the full multi-colour
 * gradient on its white card; each paid plan gets its own two/three-colour
 * gradient.
 */
const PLAN_STRIP_GRADIENT: Record<PlanId, string> = {
  free: "linear-gradient(90deg, #ff5a7a, #3b82f6, #a855f7, #ff8a00, #ff5a7a)",
  plus: "linear-gradient(90deg, #ff5a7a, #fb7185, #f97316, #ff5a7a)",
  pro: "linear-gradient(90deg, #2563eb, #38bdf8, #2563eb)",
  ultra: "linear-gradient(90deg, #7c3aed, #d946ef, #ff8a00, #7c3aed)",
};

export function PlanStrip({ id }: { id: PlanId }) {
  return (
    <span
      aria-hidden
      className="animate-plan-gradient relative mb-5 block h-1.5 w-full rounded-full"
      style={{ background: PLAN_STRIP_GRADIENT[id], backgroundSize: "200% 100%" }}
    />
  );
}
