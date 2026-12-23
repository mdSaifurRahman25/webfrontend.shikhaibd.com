"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Globe,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import PricingSection from "@/components/pricing/PricingSection";
import DemoBookingForm from "@/components/homepage/DemoBookingForm";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function MarketingHomeContent({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";
  const [activeAudience, setActiveAudience] = useState(0);

  const audiences = isBn
    ? [
        {
          tab: "কোচিং সেন্টার",
          title: "ব্যাচ ম্যানেজমেন্ট, ডিজিটাল হাজিরা ও অনলাইন এক্সাম এক জায়গায়",
          points: [
            "ব্যাচ অনুযায়ী সিট লিমিট ও অটো এনরোলমেন্ট",
            "ডিজিটাল হাজিরা ও অভিভাবকের ফোনে SMS আপডেট",
            "SSLCommerz ও EPS দিয়ে অটোমেটিক ফি কালেকশন",
          ],
        },
        {
          tab: "অনলাইন শিক্ষক",
          title: "ফেসবুক গ্রুপ ছেড়ে নিজের ব্র্যান্ডেড কোর্স ওয়েবসাইট ও অ্যাপে আয় করুন",
          points: [
            "প্রথম দিনেই ফ্রি সাবডোমেইন, পরে নিজের কাস্টম ডোমেইন",
            "ভিডিও লেসন, নোটস, PDF ও প্রতি লেসনে স্টুডেন্ট Q&A কমেন্ট",
            "নেটিভ Android ও iOS মোবাইল অ্যাপ সাপোর্ট",
          ],
        },
        {
          tab: "স্কুল",
          title: "ভর্তি থেকে রেজাল্ট কার্ড, রুটিন ও আইডি কার্ড — সম্পূর্ণ ডিজিটাল",
          points: [
            "স্টুডেন্ট রেকর্ড, ফি ও বকেয়ার হিসাব ১ ক্লিকে",
            "টিচার, স্টুডেন্ট, সাপোর্ট ও অ্যাডমিন আলাদা ড্যাশবোর্ড",
            "নিজস্ব স্কুল ওয়েবসাইট ও নোটিশ বোর্ড",
          ],
        },
        {
          tab: "মাদ্রাসা",
          title: "হিফজ থেকে দাখিল — মাদ্রাসার সম্পূর্ণ একাডেমিক ও ফি ম্যানেজমেন্ট",
          points: [
            "সহজ বাংলা ইন্টারফেস ও অভিভাবক আপডেট",
            "মাসিক বেতন, বকেয়া ও ডিজিটাল রিসিট",
            "২ মাসের ১০০% মানি-ব্যাক গ্যারান্টি",
          ],
        },
      ]
    : [
        {
          tab: "Coaching Center",
          title: "Batch Management, Digital Attendance & Online Exams in One Place",
          points: [
            "Automated batch seat limits & double-enrollment prevention",
            "Digital attendance with instant guardian SMS alerts",
            "Automated SSLCommerz & EPS fee collection",
          ],
        },
        {
          tab: "Online Teacher",
          title: "Move Beyond Facebook Groups to Your Own Branded Website & App",
          points: [
            "Instant Day-1 subdomain + white-label custom domain ready",
            "Video lessons, reading notes, PDFs & per-lesson Q&A comments",
            "Dedicated Android & iOS companion mobile app",
          ],
        },
        {
          tab: "School",
          title: "Admission to Result Cards, Routines & ID Cards — Fully Digital",
          points: [
            "1-click student records, fees & dues tracking",
            "Separate portals for Admin, Teachers, Students & Support",
            "Own SEO-ready school website & notice board",
          ],
        },
        {
          tab: "Madrasa",
          title: "Complete Academic & Fee Management from Hifz to Dakhil",
          points: [
            "Clean Bangla + English experience & guardian alerts",
            "Monthly fees, dues & instant digital receipts",
            "Backed by our 2-month money-back guarantee",
          ],
        },
      ];

  const modules = [
    {
      icon: Globe,
      title: isBn ? "সাবডোমেইন + কাস্টম ডোমেইন" : "Subdomain + Custom Domain",
      desc: isBn
        ? "শুরুতে yourname.shikhaibd.com, পরে নিজের কাস্টম ডোমেইন যুক্ত করুন।"
        : "Start on yourname.shikhaibd.com and attach your custom domain anytime.",
    },
    {
      icon: ShieldCheck,
      title: isBn ? "SSLCommerz ও EPS পেমেন্ট" : "SSLCommerz & EPS Payments",
      desc: isBn
        ? "সার্ভার-ভেরিফায়েড বিকাশ, নগদ ও কার্ড পেমেন্টে অটো কোর্স অ্যাক্সেস।"
        : "Server-verified bKash, Nagad & card checkout with instant access.",
    },
    {
      icon: BookOpen,
      title: isBn ? "ভিডিও, নোটস, PDF ও কমেন্ট" : "Videos, Notes, PDFs & Q&A",
      desc: isBn
        ? "প্রতিটি লেসনে ভিডিও, পড়ার টেক্সট, ডাউনলোডেবল ফাইল এবং কমেন্ট বক্স।"
        : "Rich lesson player with video, notes, PDF attachments & comments.",
    },
    {
      icon: Users,
      title: isBn ? "৫টি রোল ও টিম সাপোর্ট" : "5 Roles & Team Support",
      desc: isBn
        ? "Student, Instructor, Moderator, Support ও Admin — এক লগইনে আলাদা ড্যাশবোর্ড।"
        : "Unified login routing Students, Instructors, Moderators, Support & Admins.",
    },
    {
      icon: Smartphone,
      title: isBn ? "নেটিভ মোবাইল অ্যাপ" : "Native Mobile App",
      desc: isBn
        ? "অন্যান্য ব্রাউজার-অনলি সফটওয়্যারের চেয়ে এগিয়ে — নিজস্ব Expo মোবাইল অ্যাপ।"
        : "Unlike browser-only competitors, includes an Android & iOS companion app.",
    },
    {
      icon: Sparkles,
      title: isBn ? "সুপার ফাস্ট ও মোবাইল-ফার্স্ট" : "Fast-Loading & Mobile-First",
      desc: isBn
        ? "বাংলাদেশের 4G মোবাইল নেটওয়ার্কে দ্রুত লোডের জন্য বিশেষভাবে অপ্টিমাইজড।"
        : "Optimized for instant loading on 4G mobile devices across Bangladesh.",
    },
  ];

  return (
    <main className="relative z-10 flex-1">
      {/* Top Announcement Bar */}
      <div className="border-b border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-center text-xs text-indigo-200">
        <span className="mr-2 rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-bold text-white">
          {isBn ? "নতুন" : "NEW"}
        </span>
        {isBn
          ? "এখন নিজের সাবডোমেইন ও কাস্টম ডোমেইনে চালু করুন পূর্ণাঙ্গ LMS + মোবাইল অ্যাপ — ২ মাসের মানি-ব্যাক গ্যারান্টিসহ!"
          : "Launch your own white-label LMS + Mobile App with SSLCommerz & EPS — backed by our 2-month money-back guarantee!"}
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-16 text-center sm:px-6 sm:pt-24 lg:px-8">
        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          {isBn
            ? "বাংলাদেশের ১ম মাল্টি-টেন্যান্ট LMS SaaS + মোবাইল অ্যাপ"
            : "Bangladesh's Multi-Tenant LMS SaaS + Native Mobile App"}
        </span>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {isBn ? (
            <>
              হিসাব সামলানো থেকে অনলাইন কোর্স বিক্রি —{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                সবকিছু এখন ShikhaiBD-তে
              </span>
            </>
          ) : (
            <>
              From Managing Batches to Selling Courses —{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Everything Runs on ShikhaiBD
              </span>
            </>
          )}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          {isBn
            ? "স্কুল, মাদ্রাসা, কোচিং সেন্টার বা অনলাইন শিক্ষক — ৫ মিনিটে নিজের নামে ওয়েবসাইট, কোর্স পোর্টাল ও মোবাইল অ্যাপ চালু করুন।"
            : "School, madrasa, coaching center, or online creator — launch your branded academy website, course portal, and mobile app in 5 minutes."}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`${APP_URL}/register?role=instructor`}
            className={cn(
              buttonVariants({ variant: "animated", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            {isBn ? "ফ্রি নিজের একাডেমি চালু করুন" : "Start Your Academy Free"}
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href={isBn ? "/demo" : "/en/demo"}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            <PlayCircle className="h-4 w-4 text-cyan-400" />
            {isBn ? "ফ্রি ডেমো বুক করুন" : "Book a Free Demo"}
          </Link>
        </div>

        {/* Stats Strip */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            {
              value: isBn ? "৫ মিনিট" : "5 Mins",
              label: isBn ? "সাবডোমেইন সেটআপ সময়" : "Instant Subdomain Setup",
            },
            {
              value: "SSLCommerz + EPS",
              label: isBn ? "অটো ভেরিফায়েড বিডি পেমেন্ট" : "Auto-Verified BD Payments",
            },
            {
              value: isBn ? "২ মাস" : "2 Months",
              label: isBn ? "১০০% মানি-ব্যাক গ্যারান্টি" : "100% Money-Back Guarantee",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="text-xl font-bold text-cyan-300">{stat.value}</div>
              <div className="mt-1 text-xs text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 4-Tab "Who It's For" (Biddaan-inspired) */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {isBn ? "আপনার প্রতিষ্ঠান কোন ধরনের?" : "What Kind of Institution Are You?"}
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {audiences.map((item, idx) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => setActiveAudience(idx)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
                  activeAudience === idx
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-white/15 bg-white/[0.03] text-zinc-300 hover:text-white"
                )}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/[0.08] via-black to-cyan-500/[0.06] p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white sm:text-xl">
            {audiences[activeAudience].title}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            {audiences[activeAudience].points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 Core Modules */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
          {isBn ? "এক সফটওয়্যারে আপনার পুরো এডটেক ইকোসিস্টেম" : "Your Complete EdTech Ecosystem in One Platform"}
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-500/40"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-white">{mod.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{mod.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Tier BDT Pricing Section */}
      <PricingSection locale={locale} />

      {/* Demo Booking Section */}
      <section id="demo" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              {isBn ? "২৪ ঘণ্টায় লাইভ সেটআপ" : "Go Live in 24 Hours"}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {isBn
                ? "৩০ মিনিটের ফ্রি লাইভ ডেমো দেখুন"
                : "Book a Free 30-Minute Live Demo"}
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              {isBn
                ? "আপনার কোচিং সেন্টার বা অনলাইন একাডেমির চাহিদা অনুযায়ী আমরা লাইভ দেখিয়ে দেবো কীভাবে আপনার নিজের ডোমেইন, পেমেন্ট ও মোবাইল অ্যাপ কাজ করবে।"
                : "We will walk you through your custom subdomain, SSLCommerz/EPS checkout, student dashboards, and mobile app tailored to your academy."}
            </p>
          </div>
          <DemoBookingForm locale={locale} />
        </div>
      </section>
    </main>
  );
}
