"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Cookie } from "lucide-react";

const CONSENT_KEY = "shikhai_cookie_consent_v1";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

export default function CookieConsentBanner() {
  const [consent, setConsent] = useState<"accepted" | "rejected" | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "rejected") {
        setConsent(saved);
      }
    } catch {
      // Ignore storage errors in restricted browsers
    }
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    setConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore
    }
  };

  return (
    <>
      {consent === "accepted" && GTM_ID && (
        <Script
          id="shikhai-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      )}

      {mounted && consent === null && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="dark-surface fixed right-4 bottom-20 z-40 w-[calc(100vw-2rem)] max-w-[340px] rounded-2xl border border-white/12 bg-[#16181D]/95 p-4 text-white shadow-2xl shadow-black/25 backdrop-blur-md"
        >
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1B6B44]/30 text-[#4ADE80]">
              <Cookie className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white">Cookie Preferences</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-zinc-300">
                We use essential cookies for secure login and optional analytics
                to improve ShikhaiBD.{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#4ADE80] underline hover:text-[#86EFAC]"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="cursor-pointer rounded-xl border border-white/15 px-3 py-1.5 text-[11.5px] font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="cursor-pointer rounded-xl bg-[#1B6B44] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#14532D]"
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </>
  );
}
