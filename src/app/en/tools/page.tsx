import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calculator,
  CreditCard,
  Gauge,
  IdCard,
  Receipt,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export const metadata: Metadata = {
  title: "Free EdTech & Coaching Tools (BDT) | ShikhaiBD",
  description:
    "Free interactive tools for Bangladeshi coaching centers, schools, and online teachers: Fee Receipt Generator, Student ID Card Maker, Certificate Generator, and bKash/SSLCommerz Charge Calculator.",
  alternates: {
    canonical: "https://shikhaibd.com/en/tools",
    languages: {
      "bn-BD": "https://shikhaibd.com/tools",
      en: "https://shikhaibd.com/en/tools",
    },
  },
};

const TOOLS_EN = [
  {
    href: "/tools/fee-receipt-generator",
    icon: Receipt,
    badge: "Most Popular",
    title: "Free Student Fee / Money Receipt Generator (PDF)",
    desc: "Generate and print branded tuition fee receipts for your coaching center, school, or madrasa in seconds.",
  },
  {
    href: "/tools/student-id-card-maker",
    icon: IdCard,
    badge: "Coaching / School",
    title: "Free Student ID Card Maker",
    desc: "Upload a student photo and generate a print-ready ID card with roll, batch, blood group, and emergency phone.",
  },
  {
    href: "/tools/certificate-generator",
    icon: Award,
    badge: "Online Courses",
    title: "Free Course Completion Certificate Generator",
    desc: "Design and export clean PDF completion certificates for your online course and coaching batch graduates.",
  },
  {
    href: "/tools/payment-charge-calculator",
    icon: CreditCard,
    badge: "bKash / SSLCommerz",
    title: "bKash, Nagad, SSLCommerz & EPS Charge Calculator",
    desc: "Calculate exact MFS cash-out or payment gateway deductions and net BDT earnings per enrollment.",
  },
  {
    href: "/tools/coaching-loss-calculator",
    icon: Calculator,
    badge: "Coaching Audit",
    title: "Coaching Fee Leakage & Loss Calculator",
    desc: "Estimate how much revenue and staff time your institution loses each year to manual registers and unpaid fees.",
  },
  {
    href: "/tools/course-income-calculator",
    icon: TrendingUp,
    badge: "Online Teachers",
    title: "Online Course Income Calculator (BDT)",
    desc: "Project your monthly and annual net profit in BDT after gateway fees and marketing spend.",
  },
  {
    href: "/tools/coaching-score",
    icon: Gauge,
    badge: "Digital Audit",
    title: "Digital Coaching Readiness Score (0–100)",
    desc: "Answer 6 quick questions to benchmark how digitally ready your school, madrasa, or coaching center is.",
  },
];

export default function EnglishToolsHubPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              Free EdTech Tools Suite
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Free Tools for Coaching Centers &amp; Online Teachers
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              100% free interactive generators and BDT calculators built for
              Bangladeshi educators — no login required.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-semibold text-indigo-300 hover:underline"
          >
            বাংলায় দেখুন (/tools) →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TOOLS_EN.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-400/40"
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
                Open Tool <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
