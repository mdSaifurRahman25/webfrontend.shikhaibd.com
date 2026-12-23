"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Gauge } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

const QUESTIONS = [
  "আপনার প্রতিষ্ঠানের কি নিজস্ব ব্র্যান্ডেড ওয়েবসাইট ও ডোমেইন আছে?",
  "স্টুডেন্টরা কি বিকাশ/নগদে ফি দিয়ে অটোমেটিক ডিজিটাল ইনভয়েস পায়?",
  "আপনার পেইড ক্লাস ভিডিও কি আনঅথরাইজড শেয়ারিং থেকে সুরক্ষিত?",
  "ব্যাচভিত্তিক সিট লিমিট ও স্টুডেন্ট এনরোলমেন্ট কি অটোমেটিক ম্যানেজ হয়?",
  "স্টুডেন্টরা কি প্রতিটি লেসনের নিচে PDF নোটস ও Q&A কমেন্ট করতে পারে?",
  "স্টুডেন্ট ও টিচাররা কি মোবাইল থেকে সহজে পুরো ড্যাশবোর্ড ব্যবহার করতে পারে?",
];

export default function CoachingScorePage() {
  const [checked, setChecked] = useState<boolean[]>(
    QUESTIONS.map(() => false)
  );

  const toggle = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const yesCount = checked.filter(Boolean).length;
  const score = Math.round((yesCount / QUESTIONS.length) * 100);
  const recommendedPlan =
    score < 40 ? "Essential বা Complete" : score < 80 ? "Growth" : "Scale";

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/tools"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          সব টুলস দেখুন
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          <Gauge className="h-3.5 w-3.5" />
          Digital Coaching Score
        </span>
        <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
          আপনার কোচিং বা একাডেমি কতটা ডিজিটাল-রেডি?
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          নিচের যে সুবিধাগুলো আপনার প্রতিষ্ঠানে বর্তমানে চালু আছে সেগুলোতে টিক
          দিন।
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {QUESTIONS.map((q, idx) => (
              <button
                key={q}
                type="button"
                onClick={() => toggle(idx)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm transition ${
                  checked[idx]
                    ? "border-emerald-400/50 bg-emerald-500/10 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                }`}
              >
                <CheckCircle2
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    checked[idx] ? "text-emerald-400" : "text-zinc-600"
                  }`}
                />
                <span>{q}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-400">
                আপনার ডিজিটাল স্কোর
              </p>
              <p className="mt-3 text-5xl font-extrabold text-cyan-300">
                {score}
                <span className="text-xl text-zinc-500">/100</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                {score < 50
                  ? "আপনার প্রতিষ্ঠান এখনো ম্যানুয়াল প্রসেসে চলছে — অটোমেশনে শিফট করলে আয় ও সময় দুটোই বাড়বে।"
                  : score < 85
                    ? "ভালো অগ্রগতি! পূর্ণাঙ্গ LMS ও অটো পেমেন্ট যুক্ত করলে আরও দ্রুত স্কেল করতে পারবেন।"
                    : "অসাধারণ! White-Label Custom Domain ও Mobile App দিয়ে ব্র্যান্ডিং পরবর্তী লেভেলে নিন।"}
              </p>
              <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3 text-xs text-indigo-200">
                সাজেস্টেড প্ল্যান: <strong>ShikhaiBD {recommendedPlan}</strong>
              </div>
            </div>

            <Link
              href="/pricing"
              className="mt-6 block rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              প্ল্যান কম্পেয়ার করুন
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
