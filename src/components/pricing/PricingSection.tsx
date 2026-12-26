"use client";

import { useState } from "react";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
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
  const [billing, setBilling] = useState<"yearly" | "monthly">("monthly");
  const isBn = locale === "bn";

  const plans = [
    {
      id: "free",
      name: "Free Forever",
      badge: isBn ? "ঝুঁকি ছাড়াই শুরু" : "Start Free",
      monthly: 0,
      introMonthly: 0,
      yearlyMonthly: 0,
      yearlyNote: isBn ? "সারা জীবন ফ্রি • কোনো কার্ড লাগবে না" : "Free forever • No card required",
      introNote: isBn ? "সারা জীবন ফ্রি • কোনো কার্ড লাগবে না" : "Free forever • No card required",
      limits: isBn ? "১টি কোর্স • ৩০ স্টুডেন্ট • ৩০ AI মেসেজ" : "1 course • 30 students • 30 AI msgs/mo",
      ctaBn: "ফ্রিতে একাডেমি খুলুন",
      ctaEn: "Start Free Academy",
      features: isBn
        ? [
            "নিজস্ব সাবডোমেইন (xyz.shikhaibd.com)",
            "১টি রেডিমেড প্রিমিয়াম টেমপ্লেট",
            "YouTube / Vimeo ভিডিও এমবেড",
            "বিকাশ, নগদ ও কার্ড অটো পেমেন্ট",
            "স্টুডেন্ট পোর্টাল ও ৩০টি AI Tutor মেসেজ/মাস",
            "ফুটারে “Powered by ShikhaiBD” ব্যাজ",
          ]
        : [
            "Instant subdomain (xyz.shikhaibd.com)",
            "1 ready-made storefront template",
            "YouTube / Vimeo video embed",
            "Automated bKash, Nagad & card payments",
            "Student portal + 30 AI Tutor msgs/mo",
            "“Powered by ShikhaiBD” footer badge",
          ],
    },
    {
      id: "starter",
      name: "Starter",
      badge: isBn ? "প্রথম ৩ মাস ৳৭৯০/মাস!" : "৳790/mo first 3 mos!",
      monthly: 1990,
      introMonthly: 790,
      yearlyMonthly: 1658,
      yearlyNote: isBn
        ? "২ মাস ফ্রি (৳১৯,৯০০ / বছর)"
        : "2 months free (৳19,900 / yr)",
      introNote: isBn
        ? "প্রথম ৩ মাস ৳৭৯০/মাস (৬০% ছাড়!), এরপর ৳১,৯৯০/মাস"
        : "৳790/mo for first 3 months (60% OFF), then ৳1,990/mo",
      limits: isBn ? "৫টি কোর্স • ২৫০ স্টুডেন্ট • ৩০০ AI মেসেজ" : "5 courses • 250 students • 300 AI msgs/mo",
      ctaBn: "Starter শুরু করুন",
      ctaEn: "Start Starter Plan",
      features: isBn
        ? [
            "নিজস্ব .com ডোমেইন ও ১০০% হোয়াইট-লেবেল",
            "অ্যান্টি-পাইরেসি সরাসরি ভিডিও আপলোড (২০ GB + ১০০ GB/মাস)",
            "ভিডিওতে ডাইনামিক ঘোস্ট ওয়াটারমার্ক (ফোন + ইমেইল)",
            "সব ৫টি প্রিমিয়াম SEO টেমপ্লেট",
            "SEO ব্লগ, ডকুমেন্টেশন ও Lead CRM",
            "নিজস্ব পেমেন্ট গেটওয়েতে ০% সেলস কমিশন",
          ]
        : [
            "Own .com custom domain & 100% white-label",
            "Anti-piracy direct video hosting (20 GB + 100 GB/mo)",
            "Dynamic ghost watermark (phone + email)",
            "All 5 SEO storefront templates",
            "SEO Blog, Docs & Contact Lead CRM",
            "0% sales commission on your own gateway",
          ],
    },
    {
      id: "growth",
      name: "Growth",
      highlight: true,
      badge: isBn ? "সবচেয়ে জনপ্রিয়" : "Most Popular",
      monthly: 3990,
      introMonthly: 1290,
      yearlyMonthly: 3325,
      yearlyNote: isBn
        ? "২ মাস ফ্রি (৳৩৯,৯০০ / বছর)"
        : "2 months free (৳39,900 / yr)",
      introNote: isBn
        ? "প্রথম ৩ মাস ৳১,২৯০/মাস (৬৮% ছাড়!), এরপর ৳৩,৯৯০/মাস"
        : "৳1,290/mo for first 3 months (68% OFF), then ৳3,990/mo",
      limits: isBn ? "২৫টি কোর্স • ৮০০ স্টুডেন্ট • ৩ স্টাফ" : "25 courses • 800 students • 3 staff",
      ctaBn: "Growth প্ল্যান নিন",
      ctaEn: "Start Growth Plan",
      features: isBn
        ? [
            "Starter-এর সব ফিচার + হোমপেজ বিল্ডার",
            "বড় অ্যান্টি-পাইরেসি ভিডিও কোটা (৬০ GB + ৪০০ GB/মাস)",
            "১,৫০০টি ২৪/৭ AI Study Tutor মেসেজ/মাস (ছবিসহ)",
            "নিজস্ব ইমেইল সার্ভার (Custom SMTP) সাপোর্ট",
            "টিচার ও সাপোর্ট টিমের জন্য ৩টি স্টাফ অ্যাকাউন্ট",
            "কোর্স অ্যানাউন্সমেন্ট ও ভেরিফায়েড PDF সার্টিফিকেট",
          ]
        : [
            "Everything in Starter + Visual Homepage Builder",
            "Expanded anti-piracy video (60 GB + 400 GB/mo)",
            "1,500 AI Study Tutor msgs/mo (text + photo)",
            "Custom SMTP branded academy emails",
            "3 team & staff accounts with role permissions",
            "Course announcements & verified PDF certificates",
          ],
    },
    {
      id: "scale",
      name: "Scale",
      badge: isBn ? "বড় প্রতিষ্ঠান" : "Institution",
      monthly: 6990,
      introMonthly: 2490,
      yearlyMonthly: 5825,
      yearlyNote: isBn
        ? "২ মাস ফ্রি (৳৬৯,৯০০ / বছর)"
        : "2 months free (৳69,900 / yr)",
      introNote: isBn
        ? "প্রথম ৩ মাস ৳২,৪৯০/মাস (৬৪% ছাড়!), এরপর ৳৬,৯৯০/মাস"
        : "৳2,490/mo for first 3 months (64% OFF), then ৳6,990/mo",
      limits: isBn ? "আনলিমিটেড কোর্স • ২,৫০০ স্টুডেন্ট • ১০ স্টাফ" : "Unlimited courses • 2,500 students • 10 staff",
      ctaBn: "Scale প্ল্যান নিন",
      ctaEn: "Start Scale Plan",
      features: isBn
        ? [
            "Growth-এর সব ফিচার + আনলিমিটেড কোর্স",
            "বৃহৎ অ্যান্টি-পাইরেসি ভিডিও (২০০ GB + ১.৫ TB/মাস)",
            "৫,০০০টি AI Study Tutor মেসেজ/মাস",
            "১০ জন টিচার, মডারেটর ও মার্কেটিং স্টাফ",
            "প্রায়োরিটি সাপোর্ট ও ডেডিকেটেড অনবোর্ডিং",
            "Enterprise কাস্টম কোটা ও Multi-DRM অ্যাড-অন",
          ]
        : [
            "Everything in Growth + Unlimited courses",
            "High-volume anti-piracy video (200 GB + 1.5 TB/mo)",
            "5,000 AI Study Tutor msgs/mo",
            "10 teachers, moderators & support staff",
            "Priority support & dedicated onboarding",
            "Optional Enterprise custom quotas & Multi-DRM",
          ],
    },
  ];

  return (
    <section
      id="pricing"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          {isBn
            ? "ফ্রিতে শুরু করুন • প্রথম ৩ মাস স্পেশাল লঞ্চ অফার!"
            : "Start Free Forever • Special 3-Month Launch Offer!"}
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {isBn
            ? "সহজ ও স্বচ্ছ বাংলাদেশি টাকায় (BDT) প্রাইসিং"
            : "Simple, Transparent Pricing in BDT"}
        </h2>
        <p className="mt-3 text-sm text-zinc-400 sm:text-base">
          {isBn
            ? "কোনো ঝুঁকি ছাড়াই ফ্রি প্ল্যানে আপনার একাডেমি চালু করুন — স্টুডেন্ট বাড়লে ১ ক্লিকে আপগ্রেড করুন। নিজস্ব পেমেন্ট গেটওয়েতে ০% কমিশন।"
            : "Launch your online academy risk-free on Free Forever and upgrade in 1 click as your students grow. 0% sales commission on your own gateway."}
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition",
              billing === "monthly"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-white"
            )}
          >
            {isBn ? "মাসিক (৩ মাস স্পেশাল অফার)" : "Monthly (3-Mo Intro Offer)"}
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={cn(
              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition",
              billing === "yearly"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-white"
            )}
          >
            {isBn ? "বাৎসরিক (২ মাস ফ্রি)" : "Yearly (2 Months Free)"}
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const displayPrice =
            billing === "yearly" ? plan.yearlyMonthly : plan.monthly;
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1",
                plan.highlight &&
                  "border-indigo-500/60 bg-indigo-500/[0.07] shadow-xl shadow-indigo-500/15"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  {plan.badge && (
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                        plan.highlight
                          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                          : "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                      )}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">
                    ৳{displayPrice.toLocaleString("en-BD")}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {isBn ? "/মাস" : "/mo"}
                  </span>
                </div>

                <p className="mt-1.5 text-xs font-medium text-emerald-300">
                  {billing === "yearly" ? plan.yearlyNote : plan.introNote}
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
                href={
                  plan.id === "free"
                    ? `${APP_URL}/register?role=instructor&plan=free`
                    : `${APP_URL}/register?role=instructor&plan=${plan.id}`
                }
                className={cn(
                  buttonVariants({
                    variant: plan.highlight ? "animated" : "outline",
                  }),
                  "mt-6 w-full"
                )}
              >
                {isBn ? plan.ctaBn : plan.ctaEn}
              </a>
            </div>
          );
        })}
      </div>

      {/* Transparent Setup & Domain Asset Note */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-3.5 text-center text-xs text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          {isBn
            ? "নিজে সেটআপ (বাংলা টিউটোরিয়াল দেখে): ৳০"
            : "Self-Serve Setup (with Video Guides): ৳0"}
        </span>
        <span className="text-zinc-600">•</span>
        <span>
          {isBn
            ? "VIP Done-For-You সেটআপ: ৳৭,৯৯০ (এককালীন)"
            : "VIP Done-For-You Setup: ৳7,990 (one-time)"}
        </span>
        <span className="text-zinc-600">•</span>
        <span className="text-zinc-400">
          {isBn
            ? "নিজস্ব .com ডোমেইন (~৳১,২০০/বছর) আপনার নিজের স্থায়ী ডিজিটাল অ্যাসেট"
            : "Your own .com domain (~৳1,200/yr) is your permanent personal digital asset"}
        </span>
      </div>
    </section>
  );
}
