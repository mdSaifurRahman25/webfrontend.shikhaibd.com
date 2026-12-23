import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "Refund Policy — 2-Month Money-Back Guarantee | ShikhaiBD",
  description:
    "ShikhaiBD offers a transparent 2-Month (60-Day) 100% Money-Back Guarantee on all SaaS subscription plans in Bangladesh.",
  alternates: { canonical: "https://shikhaibd.com/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          2-Month (60-Day) 100% Money-Back Guarantee
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Refund Policy
        </h1>
        <p className="mt-2 text-xs text-zinc-400">
          Effective Date: December 2026 • ShikhaiBD (shikhaibd.com)
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-300">
          <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
            <h2 className="text-base font-semibold text-emerald-300">
              Our 60-Day Promise to Bangladeshi Educators
            </h2>
            <p className="mt-2">
              Every new ShikhaiBD SaaS subscription (Essential, Complete, Growth,
              or Scale) is backed by our{" "}
              <strong className="text-white">
                2-Month (60-Day) 100% Money-Back Guarantee
              </strong>
              . If ShikhaiBD does not meet your institution&apos;s workflow within
              60 days of your first payment, request a refund and we will return
              100% of your subscription fee.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              1. How to Request a SaaS Subscription Refund
            </h2>
            <p className="mt-2">
              Open a Billing support ticket from your dashboard or email{" "}
              <strong className="text-white">support@shikhaibd.com</strong> with
              your registered email and SSLCommerz/EPS Transaction ID within 60
              days of purchase. Approved refunds are processed back to your
              original payment channel (bKash/Nagad/Bank/Card) within 7–10
              working days as per Bangladesh Bank &amp; gateway settlement
              rules.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. Student Course Enrollment Refunds
            </h2>
            <p className="mt-2">
              Individual courses hosted by independent instructors are governed
              by the respective academy&apos;s refund policy. If a payment fails
              or is cancelled before seat confirmation, any deducted amount is
              automatically reversed by SSLCommerz/EPS within 3–7 business days.
            </p>
          </section>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Contact Billing Support
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
