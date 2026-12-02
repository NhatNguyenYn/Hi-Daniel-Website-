import type { Metadata } from "next";
import PricingPage from "@/components/PricingPage";
import { pricingVi } from "@/content/pricing.vi";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

// No Offer/Product structured data: plans are not on sale yet (PRICING-V1.0 is a proposal).
export const metadata: Metadata = buildPageMetadata({
  title: pricingVi.meta.title,
  description: pricingVi.meta.description,
  locale: "vi",
  canonicalPath: "/pricing/",
  viPath: "/pricing/",
  enPath: "/en/pricing/",
});

export default function PricingVi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/pricing/"),
              name: pricingVi.meta.title,
              description: pricingVi.meta.description,
              inLanguage: "vi",
            }),
          ),
        }}
      />
      <PricingPage locale="vi" />
    </>
  );
}
