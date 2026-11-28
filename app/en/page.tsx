import type { Metadata } from "next";
import Landing from "@/components/Landing";
import en from "@/content/en";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.title,
  description: en.meta.description,
  locale: "en",
  canonicalPath: "/en/",
  viPath: "/",
  enPath: "/en/",
});

export default function HomeEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/en/"),
              name: en.meta.title,
              description: en.meta.description,
              inLanguage: "en",
            }),
          ),
        }}
      />
      <Landing locale="en" />
    </>
  );
}
