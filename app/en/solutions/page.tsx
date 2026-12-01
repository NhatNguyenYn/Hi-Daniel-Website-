import type { Metadata } from "next";
import { SitePage, pageMetadata } from "@/components/site/pages";

export const metadata: Metadata = pageMetadata("solutions", "en");

export default function Solutions() {
  return <SitePage pageKey="solutions" locale="en" />;
}
