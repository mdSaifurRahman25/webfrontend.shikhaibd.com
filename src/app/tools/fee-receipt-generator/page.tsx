"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Receipt } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export default function FeeReceiptGeneratorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";
  const [instituteName, setInstituteName] = useState("Jahangir Kabir Academy");
  const [instituteAddress, setInstituteAddress] = useState(
    "Farmgate, Dhaka • +880 1700-000000"
  );
  const [receiptNo, setReceiptNo] = useState("SHK-2026-1042");
  const [date, setDate] = useState("2026-12-23");
  const [studentName, setStudentName] = useState("Tanvir Ahmed");
  const [studentId, setStudentId] = useState("HSC-26-045");
  const [batchName, setBatchName] = useState("HSC Physics 2026 Batch");
  const [feeMonth, setFeeMonth] = useState("December 2026");
  const [amount, setAmount] = useState("2000");
  const [paymentMethod, setPaymentMethod] = useState("bKash");
  const [receivedBy, setReceivedBy] = useState("Office Admin");

  const numericAmount = Number(amount) || 0;

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <div className="print:hidden">
        <Navbar locale={lang} />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="print:hidden">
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

          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
            <Receipt className="h-3.5 w-3.5" />
            Free Money Receipt Generator
          </span>
          <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
            {isBn
              ? "ফ্রি স্টুডেন্ট ফি ও মানি রিসিপ্ট জেনারেটর (PDF)"
              : "Free Student Fee & Money Receipt Generator (PDF)"}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {isBn
              ? "আপনার কোচিং, স্কুল বা মাদ্রাসার নাম বসিয়ে প্রফেশনাল ফি রিসিপ্ট তৈরি করে এক ক্লিকে প্রিন্ট বা PDF সেভ করুন।"
              : "Create branded tuition fee receipts for your coaching center, school, or madrasa and print or save as PDF in one click."}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Form Controls */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 print:hidden">
            <h2 className="text-base font-semibold">রিসিপ্টের তথ্য দিন</h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs text-zinc-400">প্রতিষ্ঠানের নাম</label>
                <input
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-zinc-400">ঠিকানা ও মোবাইল</label>
                <input
                  value={instituteAddress}
                  onChange={(e) => setInstituteAddress(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">রিসিপ্ট নং</label>
                <input
                  value={receiptNo}
                  onChange={(e) => setReceiptNo(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">তারিখ</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-zinc-950 px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">স্টুডেন্টের নাম</label>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">রোল / আইডি</label>
                <input
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">ব্যাচ / ক্লাস</label>
                <input
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">মাস / ফি বিবরণ</label>
                <input
                  value={feeMonth}
                  onChange={(e) => setFeeMonth(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">টাকার পরিমাণ (BDT)</label>
                <input
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">পেমেন্ট মাধ্যম</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-zinc-950 px-3 text-sm text-white"
                >
                  <option value="bKash">bKash</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Cash">Cash</option>
                  <option value="SSLCommerz / Card">SSLCommerz / Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-zinc-400">রিসিভড বাই (স্বাক্ষরকারীর নাম)</label>
                <input
                  value={receivedBy}
                  onChange={(e) => setReceivedBy(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>
          </div>

          {/* Printable Live Preview */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:p-8">
              <div className="border-b-2 border-indigo-600 pb-4 text-center">
                <h2 className="text-xl font-bold text-indigo-950">
                  {instituteName || "Institute Name"}
                </h2>
                <p className="mt-1 text-xs text-zinc-600">{instituteAddress}</p>
                <span className="mt-2 inline-block rounded-full bg-indigo-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  Official Money Receipt
                </span>
              </div>

              <div className="mt-4 flex justify-between text-xs text-zinc-600">
                <span>
                  <strong>Receipt No:</strong> {receiptNo}
                </span>
                <span>
                  <strong>Date:</strong> {date}
                </span>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-dashed border-zinc-300 pb-1.5">
                  <span className="text-zinc-500">Student Name</span>
                  <span className="font-semibold">{studentName}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-zinc-300 pb-1.5">
                  <span className="text-zinc-500">Student ID / Roll</span>
                  <span className="font-mono text-xs">{studentId}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-zinc-300 pb-1.5">
                  <span className="text-zinc-500">Course / Batch</span>
                  <span className="font-medium">{batchName}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-zinc-300 pb-1.5">
                  <span className="text-zinc-500">Fee Period</span>
                  <span>{feeMonth}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-zinc-300 pb-1.5">
                  <span className="text-zinc-500">Payment Method</span>
                  <span>{paymentMethod}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3">
                <span className="text-sm font-semibold text-indigo-950">
                  Total Paid (BDT)
                </span>
                <span className="text-xl font-extrabold text-indigo-700">
                  ৳{numericAmount.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between text-xs text-zinc-500">
                <div>
                  <p className="border-t border-zinc-400 pt-1">
                    Student / Guardian Signature
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-zinc-800">{receivedBy}</p>
                  <p className="border-t border-zinc-400 pt-1">
                    Authorized Signature
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4 text-xs text-indigo-100 print:hidden">
              প্রতি মাসে হাতে রিসিপ্ট না বানিয়ে <strong>ShikhaiBD</strong> দিয়ে
              স্টুডেন্টদের অটোমেটিক bKash/Nagad/SSLCommerz ইনভয়েস পাঠান।{" "}
              <Link href="/pricing" className="font-bold text-cyan-300 underline">
                প্ল্যান দেখুন →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer locale="bn" />
      </div>
    </div>
  );
}
