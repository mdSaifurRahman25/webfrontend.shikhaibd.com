"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

const PRESETS = [
  { id: "bkash_app", label: "bKash Cash-Out (App 1.85%)", rate: 1.85 },
  { id: "nagad_app", label: "Nagad Cash-Out (App 1.25%)", rate: 1.25 },
  { id: "sslcommerz", label: "SSLCommerz Standard (~2.5%)", rate: 2.5 },
  { id: "eps", label: "EPS Merchant Gateway (~2.0%)", rate: 2.0 },
];

export default function PaymentChargeCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";
  const [amount, setAmount] = useState(2500);
  const [rate, setRate] = useState(2.5);

  const fee = Math.round((amount * rate) / 100);
  const netReceived = Math.max(0, amount - fee);
  const chargeToReceiveFull = Math.ceil(amount / (1 - rate / 100));

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale={lang} />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            href={isBn ? "/tools" : "/en/tools"}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {isBn ? "সব টুলস দেখুন" : "All Free Tools"}
          </Link>
          <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-full px-3 py-1 font-semibold ${isBn ? "bg-indigo-600 text-white" : "text-zinc-400"}`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 font-semibold ${!isBn ? "bg-indigo-600 text-white" : "text-zinc-400"}`}
            >
              English
            </button>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <CreditCard className="h-3.5 w-3.5" />
          BD MFS &amp; Gateway Charge Calculator
        </span>
        <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
          {isBn
            ? "bKash, Nagad, SSLCommerz ও EPS চার্জ ক্যালকুলেটর"
            : "bKash, Nagad, SSLCommerz & EPS Charge Calculator"}
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          {isBn
            ? "কোর্স ফি বা টিউশন ফি থেকে পেমেন্ট গেটওয়ে / ক্যাশ-আউট চার্জ কত টাকা কাটবে এবং আপনি হাতে কত পাবেন তা এক ক্লিকে হিসাব করুন।"
            : "Instantly calculate MFS cash-out or payment gateway deductions and your net BDT payout per student."}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div>
              <label className="text-xs font-medium text-zinc-400">
                কোর্স বা টিউশন ফি (BDT)
              </label>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-base font-semibold text-white"
              />
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-zinc-400">
                পেমেন্ট মাধ্যম বেছে নিন
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setRate(p.rate)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition ${
                      rate === p.rate
                        ? "border-indigo-400 bg-indigo-500/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-400">
                <label htmlFor="customRate">কাস্টম চার্জ রেট (%)</label>
                <span className="font-bold text-cyan-300">{rate}%</span>
              </div>
              <input
                id="customRate"
                type="range"
                min={0.5}
                max={5}
                step={0.05}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2 w-full accent-cyan-500"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-black to-indigo-500/10 p-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs text-zinc-400">চার্জ কাটবে ({rate}%)</p>
                  <p className="mt-1 text-2xl font-bold text-rose-400">
                    ৳{fee.toLocaleString("en-BD")}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs text-zinc-400">আপনি হাতে পাবেন</p>
                  <p className="mt-1 text-2xl font-bold text-emerald-400">
                    ৳{netReceived.toLocaleString("en-BD")}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 text-sm text-indigo-100">
                আপনি যদি পুরো <strong>৳{amount.toLocaleString("en-BD")}</strong>{" "}
                হাতে পেতে চান, তাহলে কোর্স ফি সেট করুন:{" "}
                <strong className="text-lg text-white">
                  ৳{chargeToReceiveFull.toLocaleString("en-BD")}
                </strong>
              </div>
            </div>

            <Link
              href="/pricing"
              className="mt-6 block rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-500"
            >
              ShikhaiBD-তে SSLCommerz ও EPS অটো-পেমেন্ট চালু করুন
            </Link>
          </div>
        </div>
      </main>

      <Footer locale="bn" />
    </div>
  );
}
