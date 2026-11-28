import type { Metadata } from "next";
import LmsPage from "@/components/LmsPage";
import vi from "@/content/vi";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: vi.lmsPage.meta.title,
  description: vi.lmsPage.meta.description,
  locale: "vi",
  canonicalPath: "/lms/",
  viPath: "/lms/",
  enPath: "/en/lms/",
});

export default function LmsVi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: absoluteUrl("/lms/"),
              name: vi.lmsPage.meta.title,
              description: vi.lmsPage.meta.description,
              inLanguage: "vi",
            }),
          ),
        }}
      />
      <LmsPage locale="vi" />
    </>
  );
}
