"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useLenis } from "./SmoothScroll";
import type { Dictionary, Locale } from "@/content";

// Hi Daniel! official brand film (60s, 1920×1080), one cut per language,
// hosted on Google Drive with "anyone with the link" viewing. The player is
// only mounted while the dialog is open, so the video never loads until a
// visitor asks for it and playback stops as soon as the dialog closes.
const BRAND_FILM_EMBED_URL: Record<Locale, string> = {
  vi: "https://drive.google.com/file/d/12MPBWTItDxMxuqbKOKYkqE0RFXCfwsjA/preview?autoplay=1",
  en: "https://drive.google.com/file/d/13uXnMhkSSQaGMyf1nW0-MDDNJCrj7a7D/preview?autoplay=1",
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
      className="m-auto w-[calc(100%-32px)] max-w-[960px] overflow-hidden rounded-card bg-navy-950 p-0 shadow-float backdrop:bg-navy-950/60"
    >
      <h2 id={`${id}-title`} className="sr-only">
        {t.hero.videoTitle}
      </h2>
      <div className="relative">
        <button
          type="button"
          onClick={close}
          aria-label={t.hero.videoClose}
          className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-navy-950/60 text-white transition-colors hover:bg-navy-950/85 focus-visible:outline-2 focus-visible:outline-focus"
        >
          <X size={20} />
        </button>
        {open && (
          <iframe
            src={BRAND_FILM_EMBED_URL[locale]}
            title={t.hero.videoTitle}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="block aspect-video w-full border-0 bg-navy-950"
          />
        )}
      </div>
    </dialog>
  );
}
