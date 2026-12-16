"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useLenis } from "./SmoothScroll";
import type { Dictionary, Locale } from "@/content";

// Hi Daniel! official brand film (60s, 1920×1080), one cut per language.
// Compressed web copies ship in public/videos/ and play in a native
// <video> — no Drive player chrome. Each cut ships twice: AV1 (far
// smaller, same perceived quality) for browsers that decode it, H.264 as
// the universal fallback; the browser picks the first source it can play.
// Masters stay untouched on Google Drive.
// The player is only mounted while the dialog is open, so the video never
// loads until a visitor asks for it and playback stops on close.
const BRAND_FILM_SOURCES: Record<Locale, { src: string; type: string }[]> = {
  vi: [
    { src: "/videos/brand-film-vi-av1.mp4", type: 'video/mp4; codecs="av01.0.09M.08"' },
    { src: "/videos/brand-film-vi.mp4", type: "video/mp4" },
  ],
  en: [
    { src: "/videos/brand-film-en-av1.mp4", type: 'video/mp4; codecs="av01.0.09M.08"' },
    { src: "/videos/brand-film-en.mp4", type: "video/mp4" },
  ],
};

/**
 * Hero "Khám phá sản phẩm" → brand film in a native <dialog>
 * (focus trap, Esc to close), same pattern as BetaRequestDialog.
 */
export default function BrandFilmDialog({
  open,
  onClose,
  t,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  t: Dictionary;
  locale: Locale;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const id = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) d.close();
  }, [open, lenis]);

  const close = () => {
    onClose();
    lenis?.start();
  };

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby={`${id}-title`}
      data-lenis-prevent
      className="m-auto w-[calc(100%-32px)] max-w-[960px] overflow-hidden rounded-window bg-navy-950 p-0 shadow-float ring-1 ring-white/10 backdrop:bg-navy-950/70"
    >
      <h2 id={`${id}-title`} className="sr-only">
        {t.hero.videoTitle}
      </h2>
      <div className="relative">
        <button
          type="button"
          onClick={close}
          aria-label={t.hero.videoClose}
          className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-navy-950/55 text-white transition-colors hover:bg-navy-950/85 focus-visible:outline-2 focus-visible:outline-focus"
        >
          <X size={20} />
        </button>
        {open && (
          <video
            autoPlay
            controls
            playsInline
            preload="auto"
            aria-label={t.hero.videoTitle}
            className="block aspect-video w-full bg-navy-950"
            onError={(e) => {
              // AV1 picked but undecodable here: fall back to H.264 once.
              const v = e.currentTarget;
              const fallback = BRAND_FILM_SOURCES[locale][1].src;
              if (!v.src.endsWith(fallback)) {
                v.src = fallback;
                v.load();
                void v.play().catch(() => {});
              }
            }}
          >
            {BRAND_FILM_SOURCES[locale].map((s) => (
              <source key={s.src} src={s.src} type={s.type} />
            ))}
          </video>
        )}
      </div>
    </dialog>
  );
}
