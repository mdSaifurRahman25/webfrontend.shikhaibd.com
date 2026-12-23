"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, Printer } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";

export default function CertificateGeneratorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";
  const [academyName, setAcademyName] = useState("Jahangir Kabir Academy");
  const [studentName, setStudentName] = useState("Sadia Afrin");
  const [courseTitle, setCourseTitle] = useState(
    "Full-Stack MERN & Next.js Career Bootcamp"
  );
  const [completionDate, setCompletionDate] = useState("23 December 2026");
  const [instructorName, setInstructorName] = useState("Jahangir Kabir");
  const [certificateId, setCertificateId] = useState("SHK-CERT-2026-881");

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

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <Award className="h-3.5 w-3.5" />
            Free Certificate Generator
          </span>
          <h1 className="mt-3 text-2xl font-bold sm:text-4xl">
            {isBn
              ? "ফ্রি কোর্স কমপ্লিশন সার্টিফিকেট জেনারেটর"
              : "Free Course Completion Certificate Generator"}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {isBn
              ? "আপনার অনলাইন কোর্স বা কোচিং ব্যাচের স্টুডেন্টদের জন্য প্রিমিয়াম সার্টিফিকেট তৈরি করে PDF সেভ করুন।"
              : "Design and export print-ready completion certificates for your online courses and coaching batches."}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-2 print:hidden">
            <div>
              <label className="text-xs text-zinc-400">একাডেমি / প্রতিষ্ঠানের নাম</label>
              <input
                value={academyName}
                onChange={(e) => setAcademyName(e.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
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
              <label className="text-xs text-zinc-400">কোর্সের নাম</label>
              <input
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-zinc-400">তারিখ</label>
                <input
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">সার্টিফিকেট আইডি</label>
                <input
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-zinc-400">ইনস্ট্রাক্টর / ডিরেক্টরের নাম</label>
              <input
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm text-white"
              />
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              <Printer className="h-4 w-4" />
              Print / Save Certificate PDF
            </button>
          </div>

          {/* Printable Certificate Preview */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border-[8px] border-double border-indigo-700 bg-white p-8 text-center text-zinc-900 shadow-2xl sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600">
                {academyName}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-zinc-900 sm:text-4xl">
                Certificate of Completion
              </h2>
              <p className="mt-4 text-xs uppercase tracking-widest text-zinc-500">
                This is proudly presented to
              </p>

              <p className="mt-3 font-serif text-3xl font-bold text-indigo-800 sm:text-4xl">
                {studentName}
              </p>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-600">
                for successfully completing all coursework and assessments in{" "}
                <strong className="text-zinc-900">{courseTitle}</strong>.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6 text-xs">
                <div>
                  <p className="font-semibold text-zinc-800">{completionDate}</p>
                  <p className="mt-1 text-zinc-500">Date Issued</p>
                </div>
                <div>
                  <p className="font-serif text-sm font-bold italic text-zinc-800">
                    {instructorName}
                  </p>
                  <p className="mt-1 text-zinc-500">Lead Instructor / Director</p>
                </div>
              </div>

              <p className="mt-6 font-mono text-[10px] text-zinc-400">
                Certificate ID: {certificateId} • Verified by ShikhaiBD
              </p>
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
