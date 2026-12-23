import { CheckCircle2, ShieldCheck } from "lucide-react";
import DemoBookingForm from "@/components/homepage/DemoBookingForm";
import type { SupportedLocale } from "@/types/common.types";

export default function DemoPageContent({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";

  const bullets = isBn
    ? [
        "১৫ মিনিটের লাইভ ওয়ান-টু-ওয়ান ওয়াকথ্রু (বাংলায়)",
        "কীভাবে আপনার কোচিং বা মাদ্রাসার জন্য ফ্রি সাবডোমেইন ও কাস্টম ডোমেইন সেটআপ করবেন",
        "বিকাশ, নগদ, SSLCommerz ও EPS অটো-পেমেন্ট ও ইনভয়েস লাইভ ডেমো",
        "কোন প্যাকেজ আপনার স্টুডেন্ট সংখ্যার জন্য সবচেয়ে সাশ্রয়ী হবে তার গাইডলাইন",
      ]
    : [
        "15-minute live 1-on-1 walkthrough tailored to your institution",
        "See instant subdomain & white-label custom domain setup live",
        "Watch automated SSLCommerz & EPS checkout + printable receipts",
        "Get a custom BDT onboarding plan with our 60-day money-back guarantee",
      ];

  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            {isBn ? "ফ্রি লাইভ ডেমো" : "Free Live Demo"}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {isBn
              ? "আপনার প্রতিষ্ঠানের জন্য ফ্রি লাইভ ডেমো বুক করুন"
              : "Book a Free Personalized Demo for Your Academy"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {isBn
              ? "কোনো কমিটমেন্ট ছাড়াই দেখুন ShikhaiBD কীভাবে আপনার কোচিং সেন্টার, স্কুল, মাদ্রাসা বা অনলাইন কোর্স বিজনেসকে সম্পূর্ণ অটোমেট করে।"
              : "See how ShikhaiBD automates enrollments, local BDT payments, and branded academy storefronts — with zero obligation."}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-zinc-200">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs text-emerald-200">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <span>
              {isBn
                ? "প্রতিটি পেইড প্ল্যানে ২ মাসের (৬০ দিন) ১০০% মানি-ব্যাক গ্যারান্টি।"
                : "Every paid plan includes our 2-Month (60-Day) 100% Money-Back Guarantee."}
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="mb-4 text-lg font-bold">
            {isBn ? "আপনার তথ্য দিন" : "Schedule Your Demo"}
          </h2>
          <DemoBookingForm locale={locale} />
        </div>
      </div>
    </main>
  );
}
