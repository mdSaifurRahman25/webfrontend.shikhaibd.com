import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "FAQs — Frequently Asked Questions | ShikhaiBD (shikhaibd.com)",
  description:
    "Answers to common questions about ShikhaiBD LMS pricing, custom domains, SSLCommerz & EPS bKash/Nagad payments, and our 2-month money-back guarantee.",
  alternates: { canonical: "https://shikhaibd.com/faqs" },
};

const FAQ_ITEMS = [
  {
    q: "শিখাই (ShikhaiBD) কী এবং কাদের জন্য তৈরি?",
    a: "ShikhaiBD হলো বাংলাদেশের স্কুল, মাদ্রাসা, কোচিং সেন্টার এবং অনলাইন শিক্ষকদের জন্য একটি মাল্টি-টেন্যান্ট LMS ও এডুকেশন ম্যানেজমেন্ট সফটওয়্যার। এখানে আপনি নিজের ব্র্যান্ডেড ওয়েবসাইট, ভিডিও/PDF কোর্স, স্টুডেন্ট এনরোলমেন্ট ও অটোমেটিক ফি কালেকশন সব এক জায়গায় চালাতে পারবেন।",
  },
  {
    q: "আমি কি শুরুতেই আমার নিজের সাবডোমেইন এবং পরে কাস্টম ডোমেইন পাব?",
    a: "হ্যাঁ! অ্যাকাউন্ট করার সাথে সাথেই আপনি ফ্রি সাবডোমেইন (যেমন: youracademy.shikhaibd.com) পাবেন। পরবর্তীতে যেকোনো সময় আপনার নিজস্ব ডোমেইন (যেমন: youracademy.com) কানেক্ট করলে ব্রাউজারে আপনার ডোমেইনেই পুরো একাডেমি চলবে।",
  },
  {
    q: "কোন কোন পেমেন্ট গেটওয়ে সাপোর্ট করে?",
    a: "বাংলাদেশের লোকাল মার্কেটের জন্য আমরা SSLCommerz এবং EPS (Easy Payment System) সরাসরি ইন্টিগ্রেট করেছি — যাতে স্টুডেন্টরা বিকাশ, নগদ, রকেট, উপায় এবং ভিসা/মাস্টারকার্ড দিয়ে নিরাপদে ফি দিতে পারে।",
  },
  {
    q: "২ মাসের মানি-ব্যাক গ্যারান্টি কীভাবে কাজ করে?",
    a: "আপনি যেকোনো পেইড প্ল্যান নেওয়ার ৬০ দিনের মধ্যে যদি মনে করেন ShikhaiBD আপনার প্রতিষ্ঠানের জন্য উপযুক্ত নয়, আমাদের সাপোর্টে জানালে আমরা ১০০% টাকা রিফান্ড করে দেব। বিস্তারিত জানতে Refund Policy পেজ দেখুন।",
  },
  {
    q: "স্টুডেন্টরা কি মোবাইল থেকেও ক্লাস করতে পারবে?",
    a: "হ্যাঁ, আমাদের ওয়েবসাইট ও ড্যাশবোর্ড ১০০% মোবাইল-ফার্স্ট, এবং আমাদের Scale প্ল্যানে Android ও iOS মোবাইল অ্যাপের সুবিধাও রয়েছে।",
  },
  {
    q: "পেইড কোর্সের ভিডিও কি কেউ টাকা না দিয়ে দেখতে পারবে?",
    a: "না। আমাদের সার্ভার-সাইড অ্যাক্সেস কন্ট্রোল নিশ্চিত করে যে পেমেন্ট সার্ভার-টু-সার্ভার ভেরিফাইড হয়ে এনরোলমেন্ট কনফার্ম না হওয়া পর্যন্ত পেইড ভিডিও, নোটস ও PDF লক থাকবে।",
  },
];

export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          সাধারণ জিজ্ঞাসা (FAQs)
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          ShikhaiBD LMS, প্রাইসিং, কাস্টম ডোমেইন এবং পেমেন্ট নিয়ে সাধারণ প্রশ্নের
          উত্তর।
        </p>

        <div className="mt-8 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <summary className="cursor-pointer list-none font-semibold text-white">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
          <p className="text-sm text-zinc-300">
            আরও কোনো প্রশ্ন আছে? সরাসরি আমাদের টিমের সাথে কথা বলুন।
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Contact Support
          </Link>
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
