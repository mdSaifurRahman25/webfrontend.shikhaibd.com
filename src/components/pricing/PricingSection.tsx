"use client";

import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function PricingSection({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");
  const isBn = locale === "bn";

  const plans = [
    {
      id: "essential",
      name: "Essential",
      monthly: 1590,
      yearlyMonthly: 1363,
      yearlyNote: isBn
        ? "২ মাস ফ্রি (৳১৯,০৮০ / ১৪ মাস)"
        : "2 months free (৳19,080 / 14 mo)",
      limits: isBn ? "১৫০ স্টুডেন্ট • ৫ স্টাফ" : "150 students • 5 staff",
      features: isBn
        ? [
            "নিজস্ব সাবডোমেইন (<name>.shikhaibd.com)",
            "ভর্তি, স্টুডেন্ট রেকর্ড ও ব্যাচ ম্যানেজমেন্ট",
            "ডিজিটাল হাজিরা ও অভিভাবক SMS",
            "ফ্রি স্টুডেন্ট ও অভিভাবক পোর্টাল",
          ]
        : [
            "Instant subdomain (<name>.shikhaibd.com)",
            "Admissions, records & batch management",
            "Digital attendance & guardian SMS",
            "Free student & guardian portal",
          ],
    },
    {
      id: "complete",
      name: "Complete",
      highlight: true,
      badge: isBn ? "সবচেয়ে জনপ্রিয়" : "Most Popular",
      monthly: 3890,
      yearlyMonthly: 2918,
      yearlyNote: isBn
        ? "৪ মাস ফ্রি (৳৪৬,৬৮০ / ১৬ মাস)"
        : "4 months free (৳46,680 / 16 mo)",
      limits: isBn ? "৩৫০ স্টুডেন্ট • ১৫ স্টাফ" : "350 students • 15 staff",
      features: isBn
        ? [
            "Essential-এর সব ফিচার",
            "নিজস্ব SEO ওয়েবসাইট ও ব্লগ",
            "SSLCommerz ও EPS অটোমেটিক ফি কালেকশন",
            "রুটিন, আইডি কার্ড, সার্টিফিকেট ও স্টাফ স্যালারি",
          ]
        : [
            "Everything in Essential",
            "Own branded SEO website & blog",
            "Automated SSLCommerz & EPS payments",
            "Routine, ID cards, certificates & staff payroll",
          ],
    },
    {
      id: "growth",
      name: "Growth",
      monthly: 7990,
      yearlyMonthly: 6392,
      yearlyNote: isBn
        ? "৩ মাস ফ্রি (৳৯৫,৮৮০ / ১৫ মাস)"
        : "3 months free (৳95,880 / 15 mo)",
      limits: isBn ? "ফুল LMS + EMS • অনলাইন ক্লাস" : "Full LMS + EMS • Live Classes",
      features: isBn
        ? [
            "Complete-এর সব ফিচার",
            "ভিডিও লেসন, নোটস, PDF ও কমেন্ট Q&A",
            "লাইভ ক্লাস, অনলাইন এক্সাম ও কোয়েশ্চেন ব্যাংক",
            "অ্যাটমিক সিট লিমিট ও রিয়েল-টাইম অ্যানালিটিক্স",
          ]
        : [
            "Everything in Complete",
            "Video lessons, notes, PDFs & Q&A comments",
            "Live classes, online exams & question bank",
            "Atomic seat limits & real-time analytics",
          ],
    },
    {
      id: "scale",
      name: "Scale",
      badge: isBn ? "আয়ের জন্য সেরা" : "Best for Earning",
      monthly: 11990,
      yearlyMonthly: 8993,
      yearlyNote: isBn
        ? "বাৎসরিক বিলে ৪ মাস ফ্রি"
        : "4 months free on yearly billing",
      limits: isBn ? "আনলিমিটেড স্কেল • কাস্টম ডোমেইন" : "Unlimited Scale • White-Label",
      features: isBn
        ? [
            "Growth-এর সব ফিচার",
            "নিজস্ব কাস্টম ডোমেইন (yourname.com)",
            "নেটিভ Android ও iOS মোবাইল অ্যাপ",
            "কুপন ক্যাম্পেইন ও প্রায়োরিটি সাপোর্ট",
          ]
        : [
            "Everything in Growth",
            "White-label custom domain (yourname.com)",
            "Native Android & iOS companion app",
            "Coupon campaigns & priority onboarding",
          ],
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {isBn
            ? "২ মাসের ১০০% মানি-ব্যাক গ্যারান্টি"
            : "2-Month 100% Money-Back Guarantee"}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {isBn ? "সহজ ও স্বচ্ছ BDT প্যাকেজ প্রাইসিং" : "Simple BDT Subscription Plans"}
        </h1>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1">
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition",
              billing === "yearly"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-white"
            )}
          >
            {isBn ? "বাৎসরিক (৪ মাস পর্যন্ত ফ্রি)" : "Yearly (Up to 4 Months Free)"}
          </button>
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition",
              billing === "monthly"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-white"
            )}
          >
            {isBn ? "মাসিক" : "Monthly"}
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const price = billing === "yearly" ? plan.yearlyMonthly : plan.monthly;
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6",
                plan.highlight &&
                  "border-indigo-500/60 bg-indigo-500/[0.06] shadow-xl shadow-indigo-500/15"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">{plan.name}</h2>
                  {plan.badge && (
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">
                    ৳{price.toLocaleString("en-BD")}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {isBn ? "/মাস" : "/mo"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cyan-300">
                  {billing === "yearly"
                    ? plan.yearlyNote
                    : isBn
                      ? "মাসিক বিলিং • কোনো দীর্ঘমেয়াদী চুক্তি নেই"
                      : "Monthly billing • Cancel anytime"}
                </p>
                <p className="mt-3 rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-xs text-zinc-200">
                  {plan.limits}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`${APP_URL}/register?role=instructor&plan=${plan.id}`}
                className={cn(
                  buttonVariants({
                    variant: plan.highlight ? "animated" : "outline",
                  }),
                  "mt-6 w-full"
                )}
              >
                {isBn ? "এখনই শুরু করুন" : `Start ${plan.name}`}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
