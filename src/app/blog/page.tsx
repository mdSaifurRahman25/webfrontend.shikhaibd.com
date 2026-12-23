import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import { getStarterPostsByLocale } from "@/data/blogPosts";
import { getAuthorBySlug } from "@/data/authors";

export const metadata: Metadata = {
  title: "শিখাই ব্লগ — কোচিং, LMS ও অনলাইন কোর্স গাইড | ShikhaiBD",
  description:
    "বাংলাদেশের স্কুল, মাদ্রাসা, কোচিং সেন্টার ও অনলাইন শিক্ষকদের জন্য প্র্যাকটিক্যাল বাংলা LMS, বিকাশ/নগদ পেমেন্ট ও ডিজিটাল একাডেমি গাইড।",
  alternates: {
    canonical: "https://shikhaibd.com/blog",
    languages: {
      "bn-BD": "https://shikhaibd.com/blog",
      en: "https://shikhaibd.com/en/blog",
    },
  },
};

export default function BanglaBlogPage() {
  const posts = getStarterPostsByLocale("bn");

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
              শিখাই বাংলা ব্লগ
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              কোচিং ও অনলাইন একাডেমি গ্রোথ গাইড
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              বাংলাদেশের শিক্ষাপ্রতিষ্ঠান ও অনলাইন টিচারদের জন্য বাস্তবসম্মত
              সফটওয়্যার, পেমেন্ট ও কোর্স মার্কেটিং টিউটোরিয়াল।
            </p>
          </div>
          <Link
            href="/en/blog"
            className="text-xs font-semibold text-cyan-300 hover:underline"
          >
            Read English Articles (/en/blog) →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((post) => {
            const author = getAuthorBySlug(post.authorSlug);
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/40"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-semibold uppercase text-indigo-300">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTimeMinutes} min
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-white group-hover:text-indigo-300">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-zinc-400">
                    {author?.banglaName || author?.name} • {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">
                    পড়ুন <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
