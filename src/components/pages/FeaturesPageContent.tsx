import Link from "next/link";
import {
  BookOpen,
  CreditCard,
  Globe,
  GraduationCap,
  Lock,
  Smartphone,
  Users,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function FeaturesPageContent({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";

  const features = isBn
    ? [
        {
          icon: Globe,
          title: "নিজস্ব সাবডোমেইন ও হোয়াইট-লেবেল কাস্টম ডোমেইন",
          desc: "অ্যাকাউন্ট করামাত্রই ফ্রি youracademy.shikhaibd.com সাবডোমেইন পাবেন এবং যেকোনো সময় আপনার নিজস্ব ডোমেইন (youracademy.com) কানেক্ট করতে পারবেন।",
        },
        {
          icon: CreditCard,
          title: "অটোমেটিক SSLCommerz ও EPS (বিকাশ/নগদ/কার্ড)",
          desc: "ম্যানুয়াল বিকাশ স্ক্রিনশট চেকিংয়ের দিন শেষ। সার্ভার-টু-সার্ভার পেমেন্ট ভেরিফিকেশনের মাধ্যমে অটো সিট কনফার্মেশন ও প্রিন্টেবল ইনভয়েস।",
        },
        {
          icon: Lock,
          title: "সিকিউরড ভিডিও লেসন, নোটস, PDF ও Q&A কমেন্ট",
          desc: "পেইড কোর্সের ভিডিও এবং পিডিএফ সার্ভার-সাইড অ্যাক্সেস কন্ট্রোলে লক থাকে — পেমেন্ট কনফার্ম না হলে কেউ দেখতে পারবে না।",
        },
        {
          icon: Users,
          title: "অ্যাটমিক ব্যাচ সিট লিমিট ও ডাবল-এনরোলমেন্ট গার্ড",
          desc: "ব্যাচের আসন পূর্ণ হয়ে গেলে অটোমেটিক নতুন এনরোলমেন্ট বন্ধ হবে এবং একই স্টুডেন্ট ভুল করে দুইবার এনরোল করতে পারবে না।",
        },
        {
          icon: GraduationCap,
          title: "৫-রোল RBAC ড্যাশবোর্ড (Student, Instructor, Moderator, Support, Admin)",
          desc: "একই লগইন পেজ থেকে প্রতিটি ইউজার তার রোল অনুযায়ী আলাদা ড্যাশবোর্ড পাবে — একাডেমি পরিচালনার জন্য মডারেটর ও সাপোর্ট স্টাফও রাখা যাবে।",
        },
        {
          icon: BarChart3,
          title: "রিয়েল-টাইম আয় ও এনরোলমেন্ট অ্যানালিটিক্স",
          desc: "মাসিক ভেরিফাইড আয়, মোট স্টুডেন্ট, পেন্ডিং অ্যাপ্রুভাল এবং ব্যাচ ক্যাপাসিটি এক নজরে লাইভ ড্যাশবোর্ডে দেখুন।",
        },
        {
          icon: BookOpen,
          title: "SEO-ফ্রেন্ডলি একাডেমি ল্যান্ডিং পেজ ও ব্লগ",
          desc: "প্রতিটি একাডেমি এবং মূল প্ল্যাটফর্ম বাংলা ও ইংরেজি দুই ভাষায় গুগল সার্চ অপ্টিমাইজড।",
        },
        {
          icon: Smartphone,
          title: "১০০% মোবাইল-ফার্স্ট ওয়েব + Android/iOS অ্যাপ",
          desc: "স্টুডেন্টরা মোবাইল ব্রাউজার বা ShikhaiBD Expo মোবাইল অ্যাপ থেকে যেকোনো সময় ক্লাস ও পেমেন্ট করতে পারবে।",
        },
      ]
    : [
        {
          icon: Globe,
          title: "Instant Subdomain + White-Label Custom Domain",
          desc: "Launch on youracademy.shikhaibd.com on Day 1 and connect your own custom domain (youracademy.com) anytime with zero downtime.",
        },
        {
          icon: CreditCard,
          title: "Automated SSLCommerz & EPS (bKash / Nagad / Cards)",
          desc: "Eliminate manual bKash screenshot checks with server-to-server payment validation, atomic seat booking, and printable receipts.",
        },
        {
          icon: Lock,
          title: "Gated Video Lessons, Reading Notes, PDFs & Q&A",
          desc: "Paid course videos and study documents stay locked server-side until verified enrollment — preventing link leaks.",
        },
        {
          icon: Users,
          title: "Atomic Batch Seat Limits & Double-Enrollment Guard",
          desc: "Database-level atomic updates prevent race-condition overselling and block duplicate enrollments for the same batch.",
        },
        {
          icon: GraduationCap,
          title: "5-Role RBAC (Student, Instructor, Moderator, Support, Admin)",
          desc: "One unified login routes every user to their dedicated workspace, including tenant-scoped academy moderators.",
        },
        {
          icon: BarChart3,
          title: "Real-Time Revenue & Enrollment Analytics",
          desc: "Monitor monthly verified BDT revenue, active enrollments, seat utilization, and support tickets live from MongoDB.",
        },
        {
          icon: BookOpen,
          title: "SEO-Ready Storefront & Bilingual Blog Engine",
          desc: "Built-in structured JSON-LD, dual-language routing (/ Bangla + /en English), and fast Core Web Vitals.",
        },
        {
          icon: Smartphone,
          title: "100% Mobile-First Web + Expo Mobile App",
          desc: "Students learn seamlessly on mobile web or the dedicated Android & iOS companion app.",
        },
      ];

  return (
    <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          {isBn ? "ShikhaiBD ফিচারসমূহ" : "ShikhaiBD Platform Features"}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          {isBn
            ? "স্কুল, মাদ্রাসা, কোচিং ও অনলাইন টিচারদের জন্য সম্পূর্ণ LMS স্যুট"
            : "Everything You Need to Run a Modern Digital Academy in Bangladesh"}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {isBn
            ? "কোর্স তৈরি থেকে শুরু করে বিকাশ/নগদ পেমেন্ট, স্টুডেন্ট ম্যানেজমেন্ট ও হোয়াইট-লেবেল কাস্টম ডোমেইন — সবকিছু এক প্ল্যাটফর্মে।"
            : "From course publishing and automated BDT payments to white-label custom domains and role-based dashboards — built specifically for Bangladesh."}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feat) => (
          <div
            key={feat.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/35"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-cyan-300">
              <feat.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-base font-bold text-white">{feat.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-500/15 via-black to-cyan-500/15 p-8 text-center">
        <h2 className="text-2xl font-bold">
          {isBn
            ? "আপনার একাডেমি আজই ডিজিটাল করুন"
            : "Ready to Launch Your Branded Academy?"}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-300">
          {isBn
            ? "২ মাসের (৬০ দিন) ১০০% মানি-ব্যাক গ্যারান্টিসহ রিস্ক-ফ্রি শুরু করুন অথবা ফ্রি লাইভ ডেমো বুক করুন।"
            : "Start risk-free with our 2-Month Money-Back Guarantee or book a live personalized demo."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={isBn ? "/pricing" : "/en/pricing"}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            {isBn ? "প্যাকেজ ও প্রাইসিং দেখুন" : "View BDT Pricing"}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={isBn ? "/demo" : "/en/demo"}
            className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            {isBn ? "ফ্রি লাইভ ডেমো বুক করুন" : "Book a Free Demo"}
          </Link>
          <a
            href={`${APP_URL}/courses`}
            className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20"
          >
            {isBn ? "লাইভ কোর্স মার্কেটপ্লেস" : "Explore Live Courses"}
          </a>
        </div>
      </div>
    </main>
  );
}
