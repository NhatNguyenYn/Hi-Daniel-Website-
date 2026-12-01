import type { Metadata } from "next";
import { SitePage, pageMetadata } from "@/components/site/pages";
import { SOLUTION_SEGMENTS, type SolutionSegment } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => SOLUTION_SEGMENTS.map((segment) => ({ segment }));

type Props = { params: Promise<{ segment: SolutionSegment }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(`solutions/${(await params).segment}`, "vi");
}

export default async function SolutionPage({ params }: Props) {
  return <SitePage pageKey={`solutions/${(await params).segment}`} locale="vi" />;
}
