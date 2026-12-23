import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function BanglaMarketingHome() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto flex max-w-7xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          স্কুল, মাদ্রাসা, কোচিং সেন্টার ও অনলাইন টিচারদের LMS SaaS
        </span>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          নিজের নামে{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            অনলাইন কোর্স ওয়েবসাইট ও মোবাইল অ্যাপ
          </span>{" "}
          চালু করুন ৫ মিনিটে
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          প্রথম দিন থেকেই পান নিজের সাবডোমেইন (
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-300">
            yourname.shikhaibd.com
          </code>
          ), আর যখন খুশি যুক্ত করুন নিজের কাস্টম ডোমেইন। সাথে থাকছে অটোমেটিক
          SSLCommerz ও EPS পেমেন্ট এবং ২ মাসের মানি-ব্যাক গ্যারান্টি।
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`${APP_URL}/register`}
            className={cn(buttonVariants({ variant: "animated", size: "lg" }))}
          >
            নিজের একাডেমি চালু করুন
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/en"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            View in English (/en)
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />২ মাসের
            মানি-ব্যাক গ্যারান্টি
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            SSLCommerz ও EPS পেমেন্ট
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            নেটিভ Android ও iOS মোবাইল অ্যাপ
          </span>
        </div>
      </main>
    </div>
  );
}
