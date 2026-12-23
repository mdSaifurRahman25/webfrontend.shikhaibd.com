import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, ShieldCheck, Globe, Smartphone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import AuthorBioCard from "@/components/blog/AuthorBioCard";
import { getAllAuthors } from "@/data/authors";

export const metadata: Metadata = {
  title: "About ShikhaiBD | Bangladesh's Multi-Tenant LMS & Coaching SaaS",
  description:
    "Learn how ShikhaiBD (shikhaibd.com) empowers Bangladeshi schools, madrasas, coaching centers, and online teachers with instant branded academies, local SSLCommerz/EPS payments, and mobile apps.",
  alternates: { canonical: "https://shikhaibd.com/about" },
};

export default function AboutPage() {
  const team = getAllAuthors();

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          About ShikhaiBD (শিখাই)
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Built for Bangladesh&apos;s Educators, Coaching Centers &amp; Digital
          Academies
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          ShikhaiBD (<strong>shikhaibd.com</strong>) is a full-stack multi-tenant
          Learning Management System (LMS) and Education Management SaaS designed
          specifically for Bangladesh. Whether you run a coaching center in
          Dhaka, a Kamil madrasa in Cumilla, or an online skill academy reaching
          learners nationwide, ShikhaiBD gives you your own branded website,
          secure video &amp; PDF lessons, automated bKash/Nagad/Card fee
          collection (SSLCommerz &amp; EPS), and a mobile companion app in
          minutes.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe,
              title: "Instant Subdomain + Custom Domain",
              desc: "Start on yourname.shikhaibd.com on Day 1 and connect yourname.com anytime.",
            },
            {
              icon: ShieldCheck,
              title: "Local BDT Gateways",
              desc: "Server-verified SSLCommerz & EPS checkout with bKash, Nagad, Rocket & Cards.",
            },
            {
              icon: GraduationCap,
              title: "Complete LMS + Coaching Suite",
              desc: "Courses, batch seat limits, Q&A comments, student approvals & digital receipts.",
            },
            {
              icon: Smartphone,
              title: "100% Mobile-First",
              desc: "Fast-loading web apps + Expo companion mobile app for Android & iOS.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <item.icon className="h-5 w-5 text-cyan-400" />
              <h2 className="mt-3 text-sm font-semibold text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Leadership &amp; Editorial Team</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Meet the real people building and writing for ShikhaiBD.
          </p>
          <div className="mt-6 grid gap-6">
            {team.map((author) => (
              <AuthorBioCard key={author.slug} author={author} compact />
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold">
            Backed by our 2-Month Money-Back Guarantee
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            Try ShikhaiBD risk-free for your institution. Not satisfied within 60
            days? We refund 100% — no hidden conditions.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/pricing"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              View BDT Pricing
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Book a Free Demo
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
