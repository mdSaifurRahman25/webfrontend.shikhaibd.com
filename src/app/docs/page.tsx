"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { WEB_API_BASE } from "@/lib/adminApi";

interface PublicDocItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  locale: "bn" | "en";
}

export default function DocsIndexPage() {
  const [docs, setDocs] = useState<PublicDocItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`${WEB_API_BASE}/docs`)
      .then((r) => r.json())
      .then((json: { data?: PublicDocItem[] }) => {
        if (active) setDocs(json.data || []);
      })
      .catch(() => {
        if (active) setDocs([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#16181D]">
      <Navbar locale="bn" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
            <BookMarked className="h-3.5 w-3.5" />
            ShikhaiBD Documentation &amp; Guides
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            একাডেমি সেটআপ গাইড ও ডকুমেন্টেশন
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            নিজের `.com` ডোমেইন কানেক্ট, কোর্স আপলোড, bKash/Nagad পেমেন্ট ও অনলাইন এক্সাম চালু করার ধাপে ধাপে গাইড।
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {loading ? (
            <>
              <div className="h-36 animate-pulse rounded-2xl bg-stone-200" />
              <div className="h-36 animate-pulse rounded-2xl bg-stone-200" />
            </>
          ) : docs.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-[#E5E0D6] bg-white p-10 text-center text-sm text-[#57534E]">
              ডকুমেন্টেশন গাইড শীঘ্রই আসছে!
            </div>
          ) : (
            docs.map((doc) => (
              <Link
                key={doc._id}
                href={`/docs/${doc.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D6] bg-white p-6 transition hover:border-[#1B6B44] hover:shadow-md"
              >
                <div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#166534]">
                    {doc.category}
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-[#16181D] group-hover:text-[#1B6B44]">
                    {doc.title}
                  </h2>
                  {doc.summary && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      {doc.summary}
                    </p>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1B6B44]">
                  গাইড পড়ুন <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))
          )}
        </div>
      </main>
      <Footer locale="bn" />
    </div>
  );
}
