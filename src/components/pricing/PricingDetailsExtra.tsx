import Link from "next/link";
import { Check, ShieldCheck, X } from "lucide-react";
import type { SupportedLocale } from "@/types/common.types";

const COMPARISON_ROWS = [
  {
    featureBn: "ফ্রি সাবডোমেইন (yourname.shikhaibd.com)",
    featureEn: "Free Subdomain (yourname.shikhaibd.com)",
    values: [true, true, true, true],
  },
  {
    featureBn: "বিকাশ, নগদ, SSLCommerz ও EPS অটো পেমেন্ট",
    featureEn: "Automated SSLCommerz & EPS (bKash/Nagad/Cards)",
    values: [false, true, true, true],
  },
  {
    featureBn: "নিজস্ব SEO ওয়েবসাইট ও ব্লগ",
    featureEn: "Own Branded SEO Website & Blog",
    values: [false, true, true, true],
  },
  {
    featureBn: "ভিডিও লেসন, রিডিং নোটস, PDF ও Q&A কমেন্ট",
    featureEn: "Gated Video Lessons, Notes, PDFs & Q&A",
    values: [false, false, true, true],
  },
  {
    featureBn: "হোয়াইট-লেবেল কাস্টম ডোমেইন (yourname.com)",
    featureEn: "White-Label Custom Domain (yourname.com)",
    values: [false, false, false, true],
  },
  {
    featureBn: "Android ও iOS মোবাইল অ্যাপ (Expo)",
    featureEn: "Android & iOS Companion Mobile App",
    values: [false, false, false, true],
  },
];

export default function PricingDetailsExtra({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";

  const faqs = isBn
    ? [
        {
          q: "কোনো হিডেন চার্জ বা সেটআপ ফি আছে কি?",
          a: "না। প্যাকেজের নির্ধারিত BDT মূল্যের বাইরে কোনো হিডেন সেটআপ ফি নেই। পেমেন্ট করার সাথে সাথেই আপনার একাডেমি অ্যাক্টিভ হয়ে যাবে।",
        },
        {
          q: "পরে কি ছোট প্ল্যান থেকে বড় প্ল্যানে আপগ্রেড করা যাবে?",
          a: "অবশ্যই! আপনি Essential দিয়ে শুরু করে স্টুডেন্ট বাড়লে যেকোনো সময় Complete, Growth বা Scale প্ল্যানে আপগ্রেড করতে পারবেন।",
        },
        {
          q: "২ মাসের মানি-ব্যাক গ্যারান্টি কীভাবে পাব?",
          a: "প্রথম পেমেন্টের ৬০ দিনের মধ্যে সন্তুষ্ট না হলে সাপোর্ট টিকেট বা ইমেইল করলেই ১০০% টাকা রিফান্ড করা হবে।",
        },
      ]
    : [
        {
          q: "Are there any hidden setup fees?",
          a: "No. All pricing is transparently listed in BDT with instant activation upon server-verified SSLCommerz or EPS payment.",
        },
        {
          q: "Can I upgrade my plan as my academy grows?",
          a: "Yes. Start on Essential or Complete and upgrade to Growth or Scale anytime without losing courses or student records.",
        },
        {
          q: "How does the 2-Month Money-Back Guarantee work?",
          a: "If ShikhaiBD does not fit your institution within 60 days of your first payment, request a refund via support and receive 100% back.",
        },
      ];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Comparison Matrix */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">
          {isBn
            ? "বিস্তারিত প্যাকেজ তুলনা (Plan Comparison)"
            : "Detailed Plan Comparison"}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          {isBn
            ? "আপনার প্রতিষ্ঠান বা অনলাইন একাডেমির প্রয়োজন অনুযায়ী সঠিক প্ল্যান বেছে নিন।"
            : "Compare what is included across Essential, Complete, Growth, and Scale."}
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-zinc-400">
              <tr>
                <th className="py-3 pr-4">
                  {isBn ? "ফিচার" : "Feature"}
                </th>
                <th className="px-3 py-3 text-center">Essential</th>
                <th className="px-3 py-3 text-center text-indigo-300">
                  Complete
                </th>
                <th className="px-3 py-3 text-center">Growth</th>
                <th className="px-3 py-3 text-center text-cyan-300">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.featureEn}>
                  <td className="py-3.5 pr-4 text-zinc-200">
                    {isBn ? row.featureBn : row.featureEn}
                  </td>
                  {row.values.map((included, idx) => (
                    <td key={idx} className="px-3 py-3.5 text-center">
                      {included ? (
                        <Check className="mx-auto h-4 w-4 text-emerald-400" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-zinc-600" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing FAQs */}
      <div className="mt-12">
        <h2 className="text-xl font-bold sm:text-2xl">
          {isBn ? "প্রাইসিং সংক্রান্ত প্রশ্নোত্তর" : "Pricing FAQs"}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <h3 className="text-sm font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Money-back Guarantee Footer CTA */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 sm:flex-row">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
          <div>
            <h3 className="text-sm font-bold text-white">
              {isBn
                ? "২ মাসের (৬০ দিন) ১০০% মানি-ব্যাক গ্যারান্টি"
                : "2-Month (60-Day) 100% Money-Back Guarantee"}
            </h3>
            <p className="mt-0.5 text-xs text-emerald-100">
              {isBn
                ? "কনফিউজড থাকলে আগে ফ্রি লাইভ ডেমো দেখে তারপর সিদ্ধান্ত নিন।"
                : "Not sure which plan fits? Book a free 15-minute live demo first."}
            </p>
          </div>
        </div>
        <Link
          href={isBn ? "/demo" : "/en/demo"}
          className="shrink-0 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          {isBn ? "ফ্রি ডেমো বুক করুন" : "Book Free Demo"}
        </Link>
      </div>
    </section>
  );
}
