import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Gauge, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "Free EdTech & Coaching Calculators (BDT) | ShikhaiBD Tools",
  description:
    "Free interactive tools for Bangladeshi coaching centers and online teachers: Coaching Fee Loss Calculator, Course Income Calculator, and Digital Readiness Score.",
  alternates: { canonical: "https://shikhaibd.com/tools" },
};

const TOOLS = [
  {
    href: "/tools/coaching-loss-calculator",
    icon: Calculator,
    badge: "কোচিং সেন্টার",
    title: "Coaching Fee Leakage & Loss Calculator",
    desc: "ম্যানুয়াল হাজিরা ও বকেয়া ফি ট্র্যাক না করার কারণে প্রতি বছর আপনার কোচিংয়ের কত টাকা ক্ষতি হচ্ছে তা হিসাব করুন।",
  },
  {
    href: "/tools/course-income-calculator",
    icon: TrendingUp,
    badge: "অনলাইন টিচার",
    title: "Online Course Income Calculator (BDT)",
    desc: "কোর্সের দাম, মাসিক স্টুডেন্ট ও গেটওয়ে চার্জ বাদ দিয়ে আপনার নিট মাসিক ও বাৎসরিক আয় (BDT) হিসাব করুন।",
  },
  {
    href: "/tools/coaching-score",
    icon: Gauge,
    badge: "ডিজিটাল অডিট",
    title: "Digital Coaching Readiness Score (0–100)",
    desc: "মাত্র ৬টি প্রশ্নের উত্তর দিয়ে জেনে নিন আপনার স্কুল, মাদ্রাসা বা কোচিং সেন্টার কতটা ডিজিটাল-রেডি।",
  },
];

export default function ToolsHubPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          ফ্রি এডটেক টুলস (Free Tools)
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          কোচিং ও অনলাইন একাডেমি ক্যালকুলেটর স্যুট
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          বাংলাদেশের শিক্ষাপ্রতিষ্ঠান ও কোর্স ক্রিয়েটরদের জন্য ১০০% ফ্রি
          ইন্টারেক্টিভ টুলস — কোনো লগইন ছাড়াই এখনই ব্যবহার করুন।
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                    <tool.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-300">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-white group-hover:text-cyan-300">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {tool.desc}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                টুলস চালু করুন <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
