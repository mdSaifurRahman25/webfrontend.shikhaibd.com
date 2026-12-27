"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookMarked } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { WEB_API_BASE } from "@/lib/adminApi";

interface PublicDocDetail {
  _id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  updatedAt: string;
}

export default function DocDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const [doc, setDoc] = useState<PublicDocDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetch(`${WEB_API_BASE}/docs/${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((json: { data?: PublicDocDetail }) => {
        if (active) setDoc(json.data || null);
      })
      .catch(() => {
        if (active) setDoc(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#16181D]">
      <Navbar locale="bn" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/docs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1B6B44]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          সব ডকুমেন্টেশনে ফিরে যান
        </Link>

        {loading ? (
          <div className="mt-6 space-y-4">
            <div className="h-10 w-3/4 animate-pulse rounded-xl bg-stone-200" />
            <div className="h-64 w-full animate-pulse rounded-2xl bg-stone-200" />
          </div>
        ) : !doc ? (
          <div className="mt-8 rounded-2xl border border-[#E5E0D6] bg-white p-10 text-center">
            <h1 className="text-xl font-bold">গাইডটি পাওয়া যায়নি</h1>
            <Link
              href="/docs"
              className="mt-4 inline-flex rounded-xl bg-[#1B6B44] px-4 py-2 text-xs font-bold text-white"
            >
              ডকুমেন্টেশন দেখুন
            </Link>
          </div>
        ) : (
          <article className="mt-6 rounded-3xl border border-[#E5E0D6] bg-white p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-[#166534]">
              <BookMarked className="h-3.5 w-3.5" />
              {doc.category}
            </span>
            <h1 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
              {doc.title}
            </h1>
            {doc.summary && (
              <p className="mt-2 text-sm text-[#57534E]">{doc.summary}</p>
            )}
            <div className="mt-6 whitespace-pre-wrap border-t border-[#EFECE6] pt-6 text-sm leading-7 text-[#292524]">
              {doc.content}
            </div>
          </article>
        )}
      </main>
      <Footer locale="bn" />
    </div>
  );
}
