"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function Navbar({ locale = "bn" }: { locale?: SupportedLocale }) {
  const [open, setOpen] = useState(false);
  const isBn = locale === "bn";

  const links = isBn
    ? [
        { href: "/features", label: "ফিচার" },
        { href: "/pricing", label: "প্রাইসিং" },
        { href: "/tools", label: "ফ্রি টুলস" },
        { href: "/blog", label: "ব্লগ" },
        { href: "/demo", label: "ফ্রি ডেমো" },
      ]
    : [
        { href: "/en/features", label: "Features" },
        { href: "/en/pricing", label: "Pricing" },
        { href: "/en/tools", label: "Free Tools" },
        { href: "/en/blog", label: "Blog" },
        { href: "/en/demo", label: "Free Demo" },
      ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={isBn ? "/" : "/en"} className="flex items-center">
          <Image
            src="/brand/logo-dark.svg"
            alt="ShikhaiBD"
            width={150}
            height={40}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {/* Biddaan-inspired Dual-Language Pill Switcher */}
          <Link
            href={isBn ? "/en" : "/"}
            className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-zinc-200 transition hover:border-indigo-400"
          >
            <span className={isBn ? "text-cyan-400" : "text-zinc-400"}>বাং</span>
            <span className="mx-1.5 text-zinc-600">|</span>
            <span className={!isBn ? "text-cyan-400" : "text-zinc-400"}>EN</span>
          </Link>

          <a
            href={`${APP_URL}/login`}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            {isBn ? "সাইন ইন" : "Sign In"}
          </a>

          <a
            href={`${APP_URL}/register`}
            className={cn(buttonVariants({ variant: "animated", size: "sm" }))}
          >
            {isBn ? "শুরু করুন" : "Get Started"}
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((p) => !p)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.06]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-2">
                <a
                  href={`${APP_URL}/login`}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}
                >
                  {isBn ? "সাইন ইন" : "Sign In"}
                </a>
                <a
                  href={`${APP_URL}/register`}
                  className={cn(buttonVariants({ variant: "animated", size: "sm" }), "flex-1")}
                >
                  {isBn ? "শুরু করুন" : "Get Started"}
                </a>
              </div>
              <Link
                href={isBn ? "/en" : "/"}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-full")}
              >
                {isBn ? "Switch to English (/en)" : "বাংলায় দেখুন (/)"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
