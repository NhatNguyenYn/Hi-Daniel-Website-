import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { PAGE_SLUGS, pagePath, pages, type PageSlug } from "@/content";
import { absoluteUrl, buildPageMetadata, webPageJsonLd } from "@/lib/seo";
import { faqJsonLd } from "@/lib/seo-faq";

export const dynamicParams = false;
export const generateStaticParams = () => PAGE_SLUGS.map((slug) => ({ slug }));

const asSlug = (s: string): PageSlug => ((PAGE_SLUGS as readonly string[]).includes(s) ? (s as PageSlug) : notFound());

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = asSlug((await params).slug);
  const m = pages.vi[slug].meta;
  return buildPageMetadata({ ...m, locale: "vi", canonicalPath: pagePath(slug, "vi"), viPath: pagePath(slug, "vi"), enPath: pagePath(slug, "en") });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = asSlug((await params).slug);
  const page = pages.vi[slug];
  const ld = [webPageJsonLd({ url: absoluteUrl(pagePath(slug, "vi")), name: page.meta.title, description: page.meta.description, inLanguage: "vi" }), ...faqJsonLd(page)];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <InfoPage locale="vi" slug={slug} />
    </>
  );
}
