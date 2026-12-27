import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import NewsletterSubscribeForm from "@/components/marketing/NewsletterSubscribeForm";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function Footer({ locale = "bn" }: { locale?: SupportedLocale }) {
  const isBn = locale === "bn";

  return (
    <footer className="dark-surface relative z-10 border-t border-white/[0.08] bg-[#16181D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href={isBn ? "/" : "/en"} className="inline-flex items-center">
              <Image
                src="/brand/logo-dark.svg"
                alt="ShikhaiBD"
                width={136}
                height={36}
                className="h-8 w-auto"
              />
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
                <Link href="/docs" className="hover:text-white">
                  {isBn ? "ডকুমেন্টেশন ও গাইড (Docs)" : "Docs & Setup Guides"}
                </Link>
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
              {isBn ? "কোম্পানি ও লিগ্যাল" : "Company & Legal"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  {isBn ? "আমাদের সম্পর্কে" : "About ShikhaiBD"}
                </Link>
              </li>
              <li>
                <Link href="/authors" className="hover:text-white">
                  {isBn ? "এডিটোরিয়াল টিম (Authors)" : "Editorial Team & Authors"}
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white">
                  {isBn ? "সাধারণ জিজ্ঞাসা (FAQs)" : "FAQs"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  {isBn ? "যোগাযোগ ও ফ্রি ডেমো" : "Contact & Demo"}
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white">
                  {isBn ? "রিফান্ড পলিসি (৬০ দিন)" : "2-Month Refund Policy"}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
                {" • "}
                <Link href="/terms-and-conditions" className="hover:text-white">
                  Terms
                </Link>
              </li>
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

            <div className="mt-5 space-y-2">
              <p className="text-xs font-semibold text-white">
                {isBn ? "নিউজলেটার সাবস্ক্রাইব করুন" : "Subscribe to Newsletter"}
              </p>
              <NewsletterSubscribeForm locale={locale} source="footer" />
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
