import type { Metadata } from "next";
import PricingPage from "@/components/PricingPage";
import { pricingEn } from "@/content/pricing.en";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

// No Offer/Product structured data: plans are not on sale yet (PRICING-V1.0 is a proposal).
export const metadata: Metadata = buildPageMetadata({
  title: pricingEn.meta.title,
  description: pricingEn.meta.description,
  locale: "en",
  canonicalPath: "/en/pricing/",
  viPath: "/pricing/",
  enPath: "/en/pricing/",
});

export default function PricingEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/en/pricing/"),
              name: pricingEn.meta.title,
              description: pricingEn.meta.description,
              inLanguage: "en",
            }),
          ),
        }}
      />
      <PricingPage locale="en" />
    </>
  );
}
