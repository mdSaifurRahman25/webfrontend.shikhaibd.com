import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "Terms and Conditions | ShikhaiBD (shikhaibd.com)",
  description:
    "Terms of service governing the use of ShikhaiBD LMS SaaS for instructors, institutions, and students.",
  alternates: { canonical: "https://shikhaibd.com/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xs text-zinc-400">
          Effective Date: December 2026 • ShikhaiBD (shikhaibd.com)
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-white">
              1. Platform Usage
            </h2>
            <p className="mt-2">
              ShikhaiBD provides multi-tenant LMS infrastructure for educational
              institutions and independent instructors. Account holders are
              responsible for maintaining the confidentiality of their login
              credentials and ensuring uploaded course materials do not infringe
              copyrights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. Payments &amp; Seat Capacity
            </h2>
            <p className="mt-2">
              Course enrollments and SaaS subscriptions are processed in BDT via
              SSLCommerz or EPS. Access is granted only after server-to-server
              gateway validation. Batch seat limits are enforced atomically to
              prevent overselling.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              3. Custom Domains &amp; Subdomains
            </h2>
            <p className="mt-2">
              Reserved system subdomains cannot be claimed. Custom domains
              require proper DNS verification and must comply with Bangladesh
              digital laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              4. Account Suspension
            </h2>
            <p className="mt-2">
              ShikhaiBD reserves the right to block accounts engaged in payment
              fraud, piracy, or platform abuse.
            </p>
          </section>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
