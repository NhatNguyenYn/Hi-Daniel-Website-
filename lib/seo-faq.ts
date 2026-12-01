import type { Page } from "@/content";

/** FAQPage JSON-LD for pages that carry a FAQ; [] otherwise. Uses only the page's own text. */
export function faqJsonLd(page: Page): Record<string, unknown>[] {
  const items = page.sections.flatMap((s) => s.faq ?? []);
  if (!items.length) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}
