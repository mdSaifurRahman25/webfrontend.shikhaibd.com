"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { WEB_API_BASE } from "@/lib/adminApi";

export default function NewsletterSubscribeForm({
  locale = "bn",
  source = "footer",
}: {
  locale?: "bn" | "en";
  source?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`${WEB_API_BASE}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale, source }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (!res.ok || !json?.success) {
        throw new Error(json?.message || "Could not subscribe.");
      }
      toast.success(
        locale === "bn"
          ? "সাবস্ক্রাইব সম্পন্ন! ShikhaiBD-র আপডেট আপনার ইমেইলে যাবে।"
          : "Subscribed! You'll receive ShikhaiBD updates in your inbox."
      );
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Subscription failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
      <div className="relative flex-1">
        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={
            locale === "bn"
              ? "আপনার ইমেইল দিন (টিপস ও অফার পেতে)"
              : "Enter your email for tips & offers"
          }
          className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.05] pl-9 pr-3 text-xs text-white placeholder:text-zinc-400 outline-none focus:border-emerald-400"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {locale === "bn" ? "সাবস্ক্রাইব" : "Subscribe"}
      </button>
    </form>
  );
}
