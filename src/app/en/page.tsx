import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function EnglishMarketingHome() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto flex max-w-7xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          Multi-Tenant LMS SaaS for Schools, Coaching Centers &amp; Creators
        </span>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Launch Your Own{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Online Course Website &amp; Mobile App
          </span>{" "}
          in 5 Minutes
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          Start with an instant branded subdomain (
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-300">
            yourname.shikhaibd.com
          </code>
          ) and attach your own custom domain anytime — with automated
          SSLCommerz &amp; EPS payments and a 2-month money-back guarantee.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`${APP_URL}/register`}
            className={cn(buttonVariants({ variant: "animated", size: "lg" }))}
          >
            Launch Your Academy
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            বাংলায় দেখুন (/)
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            2-Month Money-Back Guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            SSLCommerz &amp; EPS Verified
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Android &amp; iOS Companion App
          </span>
        </div>
      </main>
    </div>
  );
}
