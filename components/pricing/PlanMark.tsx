"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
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
 * Card backgrounds, one per plan — deliberately stronger than a pale tint
 * so the plan is identifiable at a glance. Free stays white; the paid
 * plans use saturated tints of their own colour. Text stays dark navy on
 * these tints.
 */
export const PLAN_CARD_BACKGROUND: Record<PlanId, string> = {
  free: "linear-gradient(135deg, #ffffff, #ffffff)",
  plus: "linear-gradient(135deg, #ffd6e0, #ffb3c6)",
  pro: "linear-gradient(135deg, #bcd8ff, #7fb8ff)",
  ultra: "linear-gradient(135deg, #dcc6ff, #ffc78f)",
};

/**
 * Animated gradient strip across the top of each card, driven by GSAP
 * (the repo's animation library, see lib/gsap.ts) — not by CSS
 * background-position, which was too subtle on a thin strip.
 *
 * The strip is a clipped window (overflow-hidden) over a gradient layer
 * twice as wide as the card. GSAP slides that layer from xPercent 0 to
 * -50 and back (yoyo, repeat -1, sine.inOut), so the colours visibly
 * travel back and forth continuously. Free gets the full multi-colour
 * gradient on its white card; each paid plan gets its own saturated
 * gradient. The animation is skipped when the user prefers reduced
 * motion (MOTION_OK from lib/gsap.ts).
 */
const PLAN_STRIP_GRADIENT: Record<PlanId, string> = {
  free: "linear-gradient(90deg, #ff2d55, #0a84ff, #bf5af2, #ff9f0a, #ff2d55, #0a84ff, #bf5af2, #ff9f0a)",
  plus: "linear-gradient(90deg, #ff2d55, #ff375f, #ff9500, #ff2d55, #ff375f, #ff9500)",
  pro: "linear-gradient(90deg, #0057ff, #00c6ff, #0057ff, #00c6ff)",
  ultra: "linear-gradient(90deg, #7b2ff7, #e935c1, #ff8a00, #7b2ff7, #e935c1, #ff8a00)",
};

export function PlanStrip({ id }: { id: PlanId }) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) return;
      gsap.fromTo(
        ".plan-strip-inner",
        { xPercent: 0 },
        { xPercent: -50, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, overwrite: "auto" },
      );
    },
    { scope: rootRef },
  );

  return (
    <span ref={rootRef} aria-hidden className="relative mb-5 block h-2.5 w-full overflow-hidden rounded-full ring-1 ring-black/10">
      <span
        className="plan-strip-inner absolute inset-y-0 left-0 block h-full w-[200%]"
        style={{ background: PLAN_STRIP_GRADIENT[id] }}
      />
    </span>
  );
}
