"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export default function CourseIncomeCalculatorPage() {
  const [coursePrice, setCoursePrice] = useState(2500);
  const [monthlyStudents, setMonthlyStudents] = useState(60);
  const [gatewayFeePercent, setGatewayFeePercent] = useState(2.5);
  const [monthlyMarketing, setMonthlyMarketing] = useState(15000);

  const grossMonthly = coursePrice * monthlyStudents;
  const gatewayCost = Math.round((grossMonthly * gatewayFeePercent) / 100);
  const netMonthly = Math.max(0, grossMonthly - gatewayCost - monthlyMarketing);
  const netYearly = netMonthly * 12;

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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
            Course Income Calculator
          </span>
          <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
            অনলাইন কোর্স ইনকাম ক্যালকুলেটর (BDT)
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            আপনার কোর্সের প্রাইস, মাসিক এনরোলমেন্ট ও SSLCommerz/EPS চার্জ বাদ
            দিয়ে নিট প্রফিট হিসাব করুন।
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="priceSlider">কোর্স ফি (BDT)</label>
                <span className="font-bold text-indigo-300">
                  ৳{coursePrice.toLocaleString("en-BD")}
                </span>
              </div>
              <input
                id="priceSlider"
                type="range"
                min={500}
                max={25000}
                step={250}
                value={coursePrice}
                onChange={(e) => setCoursePrice(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="enrollSlider">প্রতি মাসে নতুন স্টুডেন্ট</label>
                <span className="font-bold text-indigo-300">
                  {monthlyStudents} জন/মাস
                </span>
              </div>
              <input
                id="enrollSlider"
                type="range"
                min={5}
                max={500}
                step={5}
                value={monthlyStudents}
                onChange={(e) => setMonthlyStudents(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="gwSlider">পেমেন্ট গেটওয়ে চার্জ (%)</label>
                <span className="font-bold text-cyan-300">
                  {gatewayFeePercent}%
                </span>
              </div>
              <input
                id="gwSlider"
                type="range"
                min={1}
                max={4}
                step={0.5}
                value={gatewayFeePercent}
                onChange={(e) => setGatewayFeePercent(Number(e.target.value))}
                className="mt-2 w-full accent-cyan-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="mktSlider">মাসিক অ্যাড / মার্কেটিং বাজেট</label>
                <span className="font-bold text-amber-300">
                  ৳{monthlyMarketing.toLocaleString("en-BD")}
                </span>
              </div>
              <input
                id="mktSlider"
                type="range"
                min={0}
                max={200000}
                step={2500}
                value={monthlyMarketing}
                onChange={(e) => setMonthlyMarketing(Number(e.target.value))}
                className="mt-2 w-full accent-amber-500"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-black to-cyan-500/10 p-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase text-emerald-300">
                প্রজেক্টেড কোর্স ইনকাম
              </p>
              <div>
                <p className="text-xs text-zinc-400">মাসিক নিট প্রফিট</p>
                <p className="text-3xl font-bold text-emerald-400">
                  ৳{netMonthly.toLocaleString("en-BD")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-sm">
                <div>
                  <p className="text-xs text-zinc-400">মাসিক গ্রস সেলস</p>
                  <p className="font-bold text-white">
                    ৳{grossMonthly.toLocaleString("en-BD")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">গেটওয়ে চার্জ</p>
                  <p className="font-bold text-zinc-300">
                    ৳{gatewayCost.toLocaleString("en-BD")}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-4 text-sm text-indigo-100">
                বাৎসরিক নিট ইনকাম:{" "}
                <strong className="text-lg text-white">
                  ৳{netYearly.toLocaleString("en-BD")}
                </strong>
              </div>
            </div>

            <Link
              href="/pricing"
              className="mt-6 block rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-500"
            >
              আপনার অনলাইন একাডেমি শুরু করুন
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
