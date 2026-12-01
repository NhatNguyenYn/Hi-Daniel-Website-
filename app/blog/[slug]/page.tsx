import type { Metadata } from "next";
import { PostPage, postMetadata, postSlugs } from "@/components/blog/pages";

export const dynamicParams = false;
export const generateStaticParams = () => postSlugs("vi");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return postMetadata("vi", (await params).slug);
}

export default async function Post({ params }: Props) {
  return <PostPage locale="vi" slug={(await params).slug} />;
}
