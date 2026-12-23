import Link from "next/link";
import { GraduationCap, ShieldCheck } from "lucide-react";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function Footer({ locale = "bn" }: { locale?: SupportedLocale }) {
  const isBn = locale === "bn";

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href={isBn ? "/" : "/en"} className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span className="text-base font-bold text-white">
                Shikhai<span className="text-indigo-400">BD</span>
              </span>
            </Link>
            <p className="text-sm leading-6 text-zinc-400">
              {isBn
                ? "বাংলাদেশের স্কুল, মাদ্রাসা, কোচিং সেন্টার ও অনলাইন টিচারদের জন্য আধুনিক মাল্টি-টেন্যান্ট LMS SaaS।"
                : "Modern multi-tenant LMS SaaS built for Bangladeshi schools, madrasas, coaching centers, and online teachers."}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {isBn ? "২ মাসের মানি-ব্যাক গ্যারান্টি" : "2-Month Money-Back Guarantee"}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">
              {isBn ? "প্রোডাক্ট" : "Product"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href={isBn ? "/pricing" : "/en/pricing"} className="hover:text-white">
                  {isBn ? "প্যাকেজ ও প্রাইসিং" : "Pricing Plans"}
                </Link>
              </li>
              <li>
                <a href={`${APP_URL}/courses`} className="hover:text-white">
                  {isBn ? "কোর্স মার্কেটপ্লেস" : "Course Marketplace"}
                </a>
              </li>
              <li>
                <a href={`${APP_URL}/register`} className="hover:text-white">
                  {isBn ? "নিজের একাডেমি খুলুন" : "Launch Your Academy"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">
              {isBn ? "কাদের জন্য" : "Who It's For"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>{isBn ? "কোচিং সেন্টার" : "Coaching Centers"}</li>
              <li>{isBn ? "স্কুল ও মাদ্রাসা" : "Schools & Madrasas"}</li>
              <li>{isBn ? "অনলাইন কোর্স ক্রিয়েটর" : "Online Course Creators"}</li>
              <li>{isBn ? "হোয়াইট-লেবেল কাস্টম ডোমেইন" : "White-Label Custom Domains"}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">
              {isBn ? "পেমেন্ট পার্টনার" : "Payment Partners"}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300">
                SSLCommerz
              </span>
              <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                EPS Payment
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">
                bKash / Nagad / Cards
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; 2026 ShikhaiBD. All rights reserved.</p>
          <p>
            <Link href={isBn ? "/en" : "/"} className="text-cyan-400 hover:underline">
              {isBn ? "Switch to English (/en)" : "বাংলায় দেখুন (/)"}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
