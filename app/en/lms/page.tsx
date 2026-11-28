import type { Metadata } from "next";
import LmsPage from "@/components/LmsPage";
import en from "@/content/en";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: en.lmsPage.meta.title,
  description: en.lmsPage.meta.description,
  locale: "en",
  canonicalPath: "/en/lms/",
  viPath: "/lms/",
  enPath: "/en/lms/",
});

export default function LmsEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/en/lms/"),
              name: en.lmsPage.meta.title,
              description: en.lmsPage.meta.description,
              inLanguage: "en",
            }),
          ),
        }}
      />
      <LmsPage locale="en" />
    </>
  );
}
