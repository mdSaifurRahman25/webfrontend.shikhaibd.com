"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, ShieldAlert } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export default function CoachingLossCalculatorPage() {
  const [students, setStudents] = useState(200);
  const [monthlyFee, setMonthlyFee] = useState(1500);
  const [leakagePercent, setLeakagePercent] = useState(10);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(12);

  const monthlyRevenue = students * monthlyFee;
  const monthlyFeeLoss = Math.round((monthlyRevenue * leakagePercent) / 100);
  const yearlyFeeLoss = monthlyFeeLoss * 12;
  const yearlyAdminHours = manualHoursPerWeek * 52;
  const shikhaiYearlyCost = 3890 * 12;
  const netAnnualSavings = Math.max(0, yearlyFeeLoss - shikhaiYearlyCost);

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/tools"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          সব টুলস দেখুন
        </Link>

        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
            <Calculator className="h-3.5 w-3.5" />
            Coaching Loss Calculator
          </span>
          <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
            কোচিং ফি লিকেজ ও সময় অপচয় ক্যালকুলেটর
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            স্লাইডার ঘুরিয়ে দেখুন ম্যানুয়াল খাতা ও বিকাশ স্ক্রিনশট চেকিংয়ের ফলে
            বছরে আপনার কত টাকা হারিয়ে যাচ্ছে।
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="studentsRange">মোট স্টুডেন্ট সংখ্যা</label>
                <span className="font-bold text-indigo-300">{students} জন</span>
              </div>
              <input
                id="studentsRange"
                type="range"
                min={20}
                max={2000}
                step={10}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="feeRange">মাসিক ফি (BDT)</label>
                <span className="font-bold text-indigo-300">
                  ৳{monthlyFee.toLocaleString("en-BD")}
                </span>
              </div>
              <input
                id="feeRange"
                type="range"
                min={300}
                max={10000}
                step={100}
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="leakRange">বকেয়া / অনাদায়ী ফি (%)</label>
                <span className="font-bold text-rose-400">{leakagePercent}%</span>
              </div>
              <input
                id="leakRange"
                type="range"
                min={2}
                max={30}
                step={1}
                value={leakagePercent}
                onChange={(e) => setLeakagePercent(Number(e.target.value))}
                className="mt-2 w-full accent-rose-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="hoursRange">সাপ্তাহিক ম্যানুয়াল হিসাব (ঘণ্টা)</label>
                <span className="font-bold text-cyan-300">
                  {manualHoursPerWeek} ঘণ্টা/সপ্তাহ
                </span>
              </div>
              <input
                id="hoursRange"
                type="range"
                min={2}
                max={40}
                step={1}
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                className="mt-2 w-full accent-cyan-500"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/10 via-black to-indigo-500/10 p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-rose-300">
                <ShieldAlert className="h-4 w-4" />
                আপনার আনুমানিক ক্ষতি
              </div>

              <div>
                <p className="text-xs text-zinc-400">প্রতি মাসে ফি লিকেজ</p>
                <p className="text-3xl font-bold text-rose-400">
                  ৳{monthlyFeeLoss.toLocaleString("en-BD")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="text-xs text-zinc-400">বাৎসরিক ক্ষতি</p>
                  <p className="text-xl font-bold text-white">
                    ৳{yearlyFeeLoss.toLocaleString("en-BD")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">বছরে নষ্ট সময়</p>
                  <p className="text-xl font-bold text-cyan-300">
                    {yearlyAdminHours} ঘণ্টা
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                ShikhaiBD Complete প্ল্যান ব্যবহার করলে বছরে আনুমানিক{" "}
                <strong>৳{netAnnualSavings.toLocaleString("en-BD")}</strong>{" "}
                পর্যন্ত নিট সাশ্রয় সম্ভব!
              </div>
            </div>

            <Link
              href="/pricing"
              className="mt-6 block rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-500"
            >
              ShikhaiBD প্ল্যান দেখুন (৬০ দিন মানি-ব্যাক)
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
