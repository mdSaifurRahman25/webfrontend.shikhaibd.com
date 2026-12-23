"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SupportedLocale } from "@/types/common.types";

const WEB_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api/v1";

export default function DemoBookingForm({
  locale = "bn",
}: {
  locale?: SupportedLocale;
}) {
  const isBn = locale === "bn";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [institutionType, setInstitutionType] = useState("coaching");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch(`${WEB_API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          institutionName: institutionName.trim() || undefined,
          institutionType,
          source: "demo_form",
          message: message.trim() || undefined,
        }),
      });
      const json = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !json.success) {
        throw new Error(json.message || "Could not submit demo request.");
      }
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isBn
            ? "সাবমিট করতে সমস্যা হয়েছে, আবার চেষ্টা করুন।"
            : "Could not submit request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h3 className="mt-3 text-lg font-semibold text-white">
          {isBn ? "আপনার ডেমো রিকোয়েস্ট সফলভাবে জমা হয়েছে!" : "Demo Request Received!"}
        </h3>
        <p className="mt-1 text-sm text-emerald-200">
          {isBn
            ? "আমাদের টিম শীঘ্রই আপনার সাথে ফোনে/হোয়াটসঅ্যাপে যোগাযোগ করবে।"
            : "Our team will reach out shortly via phone or WhatsApp."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
    >
      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            {isBn ? "আপনার নাম *" : "Your Name *"}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isBn ? "যেমন: জাহাঙ্গীর কবির" : "e.g. Jahangir Kabir"}
            className="h-10 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            {isBn ? "মোবাইল নাম্বার *" : "Phone / WhatsApp *"}
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="h-10 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            {isBn ? "প্রতিষ্ঠানের নাম" : "Institution / Academy Name"}
          </label>
          <input
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder={isBn ? "আপনার কোচিং বা একাডেমি" : "Your Coaching or Academy"}
            className="h-10 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            {isBn ? "প্রতিষ্ঠানের ধরন" : "Institution Type"}
          </label>
          <select
            value={institutionType}
            onChange={(e) => setInstitutionType(e.target.value)}
            className="h-10 w-full rounded-xl border border-white/15 bg-black/70 px-3 text-sm text-white outline-none focus:border-indigo-500"
          >
            <option value="coaching">{isBn ? "কোচিং সেন্টার" : "Coaching Center"}</option>
            <option value="online_teacher">{isBn ? "অনলাইন শিক্ষক / ক্রিয়েটর" : "Online Teacher / Creator"}</option>
            <option value="school">{isBn ? "স্কুল / কলেজ" : "School / College"}</option>
            <option value="madrasa">{isBn ? "মাদ্রাসা" : "Madrasa"}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
          {isBn ? "ইমেইল (অপশনাল)" : "Email (Optional)"}
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-10 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
          {isBn ? "আপনার প্রয়োজন (অপশনাল)" : "Message (Optional)"}
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isBn
              ? "আপনার স্টুডেন্ট সংখ্যা বা বিশেষ কোনো চাহিদা লিখুন..."
              : "Tell us your student count or requirements..."
          }
          className="w-full rounded-xl border border-white/15 bg-black/60 p-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
        />
      </div>

      <Button
        type="submit"
        variant="animated"
        size="lg"
        disabled={submitting}
        className="w-full"
      >
        {submitting
          ? isBn
            ? "পাঠানো হচ্ছে..."
            : "Submitting..."
          : isBn
            ? "ফ্রি ৩০-মিনিটের ডেমো বুক করুন"
            : "Book Free 30-Minute Demo"}
      </Button>
    </form>
  );
}
