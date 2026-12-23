import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import { getStarterPostsByLocale } from "@/data/blogPosts";
import { getAuthorBySlug } from "@/data/authors";

export const metadata: Metadata = {
  title: "ShikhaiBD Blog — LMS, Coaching SaaS & EdTech Guides (EN)",
  description:
    "In-depth English guides on choosing the best LMS in Bangladesh, SSLCommerz & EPS local payments, and launching white-label online academies.",
  alternates: {
    canonical: "https://shikhaibd.com/en/blog",
    languages: {
      "bn-BD": "https://shikhaibd.com/blog",
      en: "https://shikhaibd.com/en/blog",
    },
  },
};

export default function EnglishBlogPage() {
  const posts = getStarterPostsByLocale("en");

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              ShikhaiBD English Blog
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              EdTech &amp; Multi-Tenant LMS Playbooks
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Practical tutorials, buyer&apos;s guides, and architecture deep
              dives for Bangladeshi institutions and online course creators.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-xs font-semibold text-indigo-300 hover:underline"
          >
            বাংলা আর্টিকেল পড়ুন (/blog) →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((post) => {
            const author = getAuthorBySlug(post.authorSlug);
            return (
              <Link
                key={post.slug}
                href={`/en/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-semibold uppercase text-cyan-300">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-white group-hover:text-cyan-300">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-zinc-400">
                    {author?.name} • {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
