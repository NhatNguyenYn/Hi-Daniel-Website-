import type { Metadata } from "next";
import Landing from "@/components/Landing";
import vi from "@/content/vi";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

// Home VI previously had NO metadata export and inherited the root
// layout's title/description. It now declares its own canonical +
// hreflang + OG/Twitter explicitly (same strings, no copy change).
export const metadata: Metadata = buildPageMetadata({
  title: vi.meta.title,
  description: vi.meta.description,
  locale: "vi",
  canonicalPath: "/",
  viPath: "/",
  enPath: "/en/",
});

export default function HomeVi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/"),
              name: vi.meta.title,
              description: vi.meta.description,
              inLanguage: "vi",
            }),
          ),
        }}
      />
      <Landing locale="vi" />
    </>
  );
}
