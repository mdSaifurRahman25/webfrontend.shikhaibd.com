import Link from "next/link";
import { Check, ShieldCheck, Sparkles, X } from "lucide-react";
import type { SupportedLocale } from "@/types/common.types";

const COMPARISON_ROWS: Array<{
  featureBn: string;
  featureEn: string;
  values: Array<boolean | string>;
}> = [
  {
    featureBn: "ফ্রি সাবডোমেইন (xyz.shikhaibd.com)",
    featureEn: "Free Subdomain (xyz.shikhaibd.com)",
    values: [true, true, true, true],
  },
  {
    featureBn: "নিজস্ব .com কাস্টম ডোমেইন ও ১০০% হোয়াইট-লেবেল",
    featureEn: "Own .com Custom Domain & 100% White-Label",
    values: [false, true, true, true],
  },
  {
    featureBn: "অ্যান্টি-পাইরেসি সরাসরি ভিডিও আপলোড ও ঘোস্ট ওয়াটারমার্ক",
    featureEn: "Anti-Piracy Direct Video Hosting & Ghost Watermark",
    values: [false, true, true, true],
  },
  {
    featureBn: "সব ৫টি প্রিমিয়াম SEO ওয়েবসাইট টেমপ্লেট",
    featureEn: "All 5 SEO Storefront Templates",
    values: ["1 Default", true, true, true],
  },
  {
    featureBn: "সর্বোচ্চ কোর্স সংখ্যা",
    featureEn: "Maximum Courses",
    values: ["1", "5", "25", "Unlimited"],
  },
  {
    featureBn: "সর্বোচ্চ অ্যাক্টিভ স্টুডেন্ট",
    featureEn: "Active Enrolled Students",
    values: ["30", "250", "800", "2,500"],
  },
  {
    featureBn: "২৪/৭ AI Study Tutor (টেক্সট + ছবি সলভ)",
    featureEn: "24/7 AI Study Tutor (Text + Photo)",
    values: ["30 / mo", "300 / mo", "1,500 / mo", "5,000 / mo"],
  },
  {
    featureBn: "SEO ব্লগ, ডক্স, Lead CRM ও Custom SMTP",
    featureEn: "SEO Blog, Docs, Lead CRM & Custom SMTP",
    values: [false, "Blog + CRM", true, true],
  },
  {
    featureBn: "টিম ও স্টাফ অ্যাকাউন্ট (RBAC)",
    featureEn: "Team & Staff Accounts (RBAC)",
    values: ["1", "1", "3", "10"],
  },
  {
    featureBn: "বিকাশ, নগদ, SSLCommerz ও EPS অটো পেমেন্ট (০% কমিশন)",
    featureEn: "Automated SSLCommerz & EPS (0% Commission on Own Gateway)",
    values: [true, true, true, true],
  },
];

export default function PricingDetailsExtra({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";

  const addons = isBn
    ? [
        {
          name: "নিজস্ব Branded Android App (Play Store)",
          price: "৳১৯,৯৯০ (এককালীন)",
          note: "পাবলিশ করার জন্য Google Play Console এককালীন $25 (~৳৩,৩৫০) ক্লায়েন্টের নিজস্ব অ্যাকাউন্টে",
        },
        { name: "+১০০ GB অ্যান্টি-পাইরেসি ভিডিও ব্যান্ডউইথ", price: "৳৬০০", note: "" },
        { name: "+৫০ GB অতিরিক্ত ভিডিও স্টোরেজ / মাস", price: "৳৩৫০ / মাস", note: "" },
        { name: "+১,০০০ অতিরিক্ত AI Study Tutor মেসেজ", price: "৳৪০০", note: "" },
      ]
    : [
        {
          name: "Own Branded Android App (Play Store)",
          price: "৳19,990 (One-Time)",
          note: "Requires one-time $25 Google Play Console developer account fee (owned by client)",
        },
        { name: "+100 GB Anti-Piracy Video Bandwidth", price: "৳600", note: "" },
        { name: "+50 GB Extra Video Storage / mo", price: "৳350 / mo", note: "" },
        { name: "+1,000 Extra AI Study Tutor Messages", price: "৳400", note: "" },
      ];

  const faqs = isBn
    ? [
        {
          q: "ফ্রি প্ল্যানে শুরু করলে পরে কি ডেটা না হারিয়ে আপগ্রেড করা যাবে?",
          a: "হ্যাঁ! আপনার কোর্স, স্টুডেন্ট অ্যাকাউন্ট ও ওয়েবসাইট সব অক্ষত রেখেই ১ ক্লিকে Starter, Growth বা Scale প্ল্যানে আপগ্রেড করতে পারবেন।",
        },
        {
          q: "নিজে সেটআপ করলে কি কোনো সেটআপ ফি লাগবে?",
          a: "না! আমাদের সহজ বাংলা ভিডিও টিউটোরিয়াল দেখে নিজে সেটআপ করলে সেটআপ ফি ৳০। আর আপনি চাইলে আমাদের টিমকে দিয়ে পুরোটা রেডি করিয়ে নিতে পারেন (VIP Done-For-You সেটআপ: ৳৭,৯৯০ এককালীন)।",
        },
        {
          q: "নিজস্ব .com ডোমেইনের খরচ কি আলাদা?",
          a: "একটি .com ডোমেইন কিনতে বছরে ~৳১,২০০ লাগে, যা আপনার নিজের নামেই রেজিস্টার্ড থাকবে — এটি কোনো খরচ নয়, বরং আপনার একাডেমির স্থায়ী ডিজিটাল অ্যাসেট।",
        },
      ]
    : [
        {
          q: "Can I start on Free Forever and upgrade without losing data?",
          a: "Yes! All your courses, student records, and pages stay intact when you upgrade to Starter, Growth, or Scale in 1 click.",
        },
        {
          q: "Is there any mandatory setup fee?",
          a: "No! Self-serve setup with our step-by-step video tutorials is ৳0. If you want our team to configure your domain, branding, courses, and payments for you, choose VIP Done-For-You Setup at ৳7,990 (one-time).",
        },
        {
          q: "What about my own .com domain?",
          a: "A personal .com domain (~৳1,200/year) is registered directly in your name — it is your own permanent digital asset, not a ShikhaiBD platform fee.",
        },
      ];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Self-Serve vs VIP Done-For-You Setup Card */}
      <div className="mb-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-300">
            {isBn ? "সেলফ-সার্ভ" : "Self-Serve"}
          </span>
          <h3 className="mt-3 text-xl font-bold text-white">
            {isBn ? "নিজে সেটআপ করুন — ৳০" : "Self-Serve Setup — ৳0"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {isBn
              ? "আমাদের ধাপে ধাপে বাংলা ভিডিও টিউটোরিয়াল এবং অটো স্টার্টার কিট ব্যবহার করে ১০ মিনিটেই নিজের একাডেমি লাইভ করুন।"
              : "Use our step-by-step video guides and Instant Starter Kit to launch your academy yourself in 10 minutes at zero setup cost."}
          </p>
        </div>

        <div className="rounded-3xl border border-indigo-500/40 bg-indigo-500/[0.07] p-6">
          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-0.5 text-xs font-semibold text-cyan-200">
            <Sparkles className="h-3 w-3" />
            {isBn ? "সবচেয়ে ঝামেলামুক্ত" : "Done-For-You"}
          </span>
          <h3 className="mt-3 text-xl font-bold text-white">
            {isBn
              ? "VIP Done-For-You সেটআপ — ৳৭,৯৯০ (এককালীন)"
              : "VIP Done-For-You Setup — ৳7,990 (One-Time)"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {isBn
              ? "সময় নেই? আপনার লোগো, ডোমেইন, পছন্দের টেমপ্লেট, প্রথম কোর্স, bKash/Nagad গেটওয়ে এবং ১-অন-১ ট্রেনিং — সব আমাদের টিম রেডি করে দেবে!"
              : "Short on time? Our team sets up your custom domain, logo, template, first course, SSLCommerz/EPS payments, and gives 1-on-1 training."}
          </p>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          {isBn
            ? "বিস্তারিত প্যাকেজ তুলনা (Plan Comparison)"
            : "Detailed Plan Comparison"}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          {isBn
            ? "Free Forever, Starter, Growth এবং Scale প্ল্যানের সব ফিচার এক নজরে দেখুন।"
            : "Compare what is included across Free Forever, Starter, Growth, and Scale."}
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-zinc-400">
              <tr>
                <th className="py-3 pr-4">{isBn ? "ফিচার" : "Feature"}</th>
                <th className="px-3 py-3 text-center">Free</th>
                <th className="px-3 py-3 text-center">Starter</th>
                <th className="px-3 py-3 text-center text-emerald-300">
                  Growth
                </th>
                <th className="px-3 py-3 text-center text-cyan-300">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.featureEn}>
                  <td className="py-3.5 pr-4 text-zinc-200">
                    {isBn ? row.featureBn : row.featureEn}
                  </td>
                  {row.values.map((val, idx) => (
                    <td key={idx} className="px-3 py-3.5 text-center">
                      {typeof val === "string" ? (
                        <span className="text-xs font-semibold text-zinc-200">
                          {val}
                        </span>
                      ) : val ? (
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

      {/* Optional Pay-As-You-Go Add-ons */}
      <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-white sm:text-xl">
          {isBn
            ? "প্রয়োজন অনুযায়ী অ্যাড-অন প্যাক (Pay-As-You-Go)"
            : "Optional Pay-As-You-Go Add-On Packs"}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {addons.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="text-xs text-zinc-300">{item.name}</p>
              <p className="mt-2 text-lg font-bold text-emerald-300">
                {item.price}
              </p>
              {item.note && (
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pricing FAQs */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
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

      {/* Live Demo Footer CTA */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 sm:flex-row">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
          <div>
            <h3 className="text-sm font-bold text-white">
              {isBn
                ? "কোনো ঝুঁকি নেই — আজই ফ্রি প্ল্যানে শুরু করুন বা লাইভ ডেমো দেখুন"
                : "Zero Risk — Start on Free Forever or Book a Live Demo"}
            </h3>
            <p className="mt-0.5 text-xs text-emerald-100">
              {isBn
                ? "আপনার প্রতিষ্ঠানের জন্য কোন প্ল্যানটি সেরা হবে বুঝতে না পারলে আমাদের সাথে কথা বলুন।"
                : "Not sure which plan fits your academy best? Book a free 15-minute live walkthrough."}
            </p>
          </div>
        </div>
        <Link
          href={isBn ? "/demo" : "/en/demo"}
          className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          {isBn ? "ফ্রি ডেমো বুক করুন" : "Book Free Demo"}
        </Link>
      </div>
    </section>
  );
}
