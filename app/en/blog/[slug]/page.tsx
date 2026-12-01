import type { Metadata } from "next";
import { PostPage, postMetadata, postSlugs } from "@/components/blog/pages";

export const dynamicParams = false;
export const generateStaticParams = () => postSlugs("en");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return postMetadata("en", (await params).slug);
}

export default async function Post({ params }: Props) {
  return <PostPage locale="en" slug={(await params).slug} />;
}
