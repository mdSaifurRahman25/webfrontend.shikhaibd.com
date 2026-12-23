import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "Privacy Policy | ShikhaiBD (shikhaibd.com)",
  description:
    "How ShikhaiBD (shikhaibd.com) collects, protects, and uses student, instructor, and academy data responsibly.",
  alternates: { canonical: "https://shikhaibd.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-xs text-zinc-400">
          Effective Date: December 2026 • ShikhaiBD (shikhaibd.com)
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              We collect account information (name, email, phone number, role),
              academy branding settings, course enrollment records, and
              server-verified payment references from SSLCommerz and EPS. We
              never store your raw bKash PIN, card CVV, or banking passwords.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. Authentication &amp; Security
            </h2>
            <p className="mt-2">
              User passwords are encrypted using strong one-way bcrypt hashing.
              Web sessions use HttpOnly, Secure cookies to mitigate XSS token
              theft, and all traffic is encrypted over HTTPS/TLS via Cloudflare.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              3. Multi-Tenant Data Isolation
            </h2>
            <p className="mt-2">
              Each academy&apos;s courses, enrolled student lists, and earnings
              are strictly isolated by server-side ownership checks. Instructors
              cannot access another academy&apos;s private student records.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              To request account deletion or data export, email{" "}
              <strong className="text-white">support@shikhaibd.com</strong>.
            </p>
          </section>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
