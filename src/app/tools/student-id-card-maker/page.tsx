"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, IdCard, Printer, Upload } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export default function StudentIdCardMakerPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";
  const [instituteName, setInstituteName] = useState("ShikhaiBD Model Coaching");
  const [studentName, setStudentName] = useState("Mahmudul Hasan");
  const [rollId, setRollId] = useState("STD-2026-108");
  const [className, setClassName] = useState("HSC Science — Batch A");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [phone, setPhone] = useState("+880 1711-000000");
  const [validity, setValidity] = useState("Dec 2026");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUrl(URL.createObjectURL(file));
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <div className="print:hidden">
        <Navbar locale={lang} />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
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

          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <IdCard className="h-3.5 w-3.5" />
            Free Student ID Card Maker
          </span>
          <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
            {isBn
              ? "ফ্রি স্টুডেন্ট আইডি কার্ড মেকার (কোচিং / স্কুল / মাদ্রাসা)"
              : "Free Student ID Card Maker (Coaching / School / Madrasa)"}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {isBn
              ? "ছবি ও তথ্য দিয়ে কয়েক সেকেন্ডেই প্রিন্ট-রেডি স্টুডেন্ট আইডি কার্ড তৈরি করুন — কোনো ডিজাইন সফটওয়্যার লাগবে না।"
              : "Upload a student photo and generate a print-ready student identity card in seconds — no design software needed."}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Controls */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 print:hidden">
            <div>
              <label className="text-xs text-zinc-400">প্রতিষ্ঠানের নাম</label>
              <input
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-zinc-400">স্টুডেন্টের নাম</label>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">আইডি / রোল</label>
                <input
                  value={rollId}
                  onChange={(e) => setRollId(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">ক্লাস / ব্যাচ</label>
                <input
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">ব্লাড গ্রুপ</label>
                <input
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">জরুরি মোবাইল</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">মেয়াদ (Valid Thru)</label>
                <input
                  value={validity}
                  onChange={(e) => setValidity(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-zinc-400">
                স্টুডেন্টের ছবি আপলোড (ঐচ্ছিক)
              </label>
              <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] py-3 text-xs text-zinc-300 hover:border-indigo-400">
                <Upload className="h-4 w-4 text-indigo-400" />
                <span>Choose Photo (JPG / PNG)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              <Printer className="h-4 w-4" />
              Print / Save ID Card PDF
            </button>
          </div>

          {/* Live ID Card Preview */}
          <div className="flex flex-col items-center justify-center gap-5">
            <div className="w-full max-w-[320px] overflow-hidden rounded-3xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
              <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-4 text-center text-white">
                <p className="text-[10px] font-semibold uppercase tracking-widest opacity-85">
                  Student Identity Card
                </p>
                <h2 className="mt-0.5 text-base font-bold">{instituteName}</h2>
              </div>

              <div className="px-6 py-5 text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-indigo-100 bg-zinc-100">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl}
                      alt={studentName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-indigo-500">
                      {studentName.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold text-zinc-900">
                  {studentName}
                </h3>
                <p className="text-xs font-semibold text-indigo-600">
                  {className}
                </p>

                <div className="mt-4 space-y-1.5 rounded-xl bg-zinc-50 p-3 text-left text-xs">
                  <p className="flex justify-between">
                    <span className="text-zinc-500">ID / Roll:</span>
                    <span className="font-mono font-semibold">{rollId}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-zinc-500">Blood Group:</span>
                    <span className="font-semibold text-rose-600">
                      {bloodGroup}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-zinc-500">Emergency:</span>
                    <span className="font-medium">{phone}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-zinc-500">Valid Thru:</span>
                    <span className="font-medium">{validity}</span>
                  </p>
                </div>
              </div>

              <div className="bg-zinc-900 py-2 text-center text-[10px] text-zinc-300">
                Powered by ShikhaiBD Digital Campus
              </div>
            </div>

            <p className="max-w-sm text-center text-xs text-zinc-400 print:hidden">
              শত শত স্টুডেন্টের আইডি কার্ড ও হাজিরা অটোমেট করতে{" "}
              <Link href="/pricing" className="text-cyan-300 underline">
                ShikhaiBD Complete প্ল্যান দেখুন
              </Link>
              ।
            </p>
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer locale="bn" />
      </div>
    </div>
  );
}
