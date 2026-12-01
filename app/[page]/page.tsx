import type { Metadata } from "next";
import { SitePage, pageMetadata } from "@/components/site/pages";
import { SIMPLE_PAGES, type SimplePage } from "@/lib/site";

// Content pages (about, contact, help, legal…). Only the listed pages exist; any other path is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => SIMPLE_PAGES.map((page) => ({ page }));

type Props = { params: Promise<{ page: SimplePage }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata((await params).page, "vi");
}

export default async function Page({ params }: Props) {
  return <SitePage pageKey={(await params).page} locale="vi" />;
}
