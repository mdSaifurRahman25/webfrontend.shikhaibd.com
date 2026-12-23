import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import BlogArticleRenderer from "@/components/blog/BlogArticleRenderer";
import {
  getStarterPostBySlug,
  getStarterPostsByLocale,
} from "@/data/blogPosts";

export function generateStaticParams() {
  return getStarterPostsByLocale("en").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getStarterPostBySlug(slug, "en");
  if (!post) return { title: "Article Not Found | ShikhaiBD" };

  return {
    title: `${post.title} | ShikhaiBD`,
    description: post.excerpt,
    alternates: { canonical: `https://shikhaibd.com/en/blog/${post.slug}` },
  };
}

export default async function EnglishBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getStarterPostBySlug(slug, "en");
  if (!post) notFound();

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />
      <main className="relative z-10 flex-1">
        <BlogArticleRenderer post={post} />
      </main>
      <Footer locale="en" />
    </div>
  );
}
