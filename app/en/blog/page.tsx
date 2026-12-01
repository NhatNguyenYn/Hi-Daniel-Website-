import type { Metadata } from "next";
import { BlogIndex, blogIndexMetadata } from "@/components/blog/pages";

export const metadata: Metadata = blogIndexMetadata("en");

export default function Blog() {
  return <BlogIndex locale="en" />;
}
