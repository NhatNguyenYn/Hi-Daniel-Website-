"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { dictionaries, type Locale } from "@/content";
import Navbar from "../Navbar";
import Footer from "../sections/Footer";

/**
 * Header + footer + subtle reveal animation for every content page.
 * `alternates` is this page's URL in each language, so the language switch keeps the visitor on the same page.
 * Children are server-rendered: page copy is not shipped in the client bundle.
 */
export default function PageShell({
  locale,
  alternates,
  children,
}: {
  locale: Locale;
  alternates: Record<Locale, string>;
  children: React.ReactNode;
}) {
  const t = dictionaries[locale];
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Same reveal as the landing page, shorter travel: content pages are for reading.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.06, duration: 1, overwrite: true }),
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-reveal]", { opacity: 1, y: 0 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {locale === "vi" ? "Bỏ qua đến nội dung" : "Skip to content"}
      </a>
      <Navbar t={t} locale={locale} onLanding={false} alternates={alternates} />
      <main id="main">{children}</main>
      <Footer t={t} locale={locale} alternate={alternates[locale === "vi" ? "en" : "vi"]} />
    </div>
  );
}
