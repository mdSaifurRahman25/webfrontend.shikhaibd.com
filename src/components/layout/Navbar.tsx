"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SupportedLocale } from "@/types/common.types";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.shikhaibd.com";

export default function Navbar({ locale = "bn" }: { locale?: SupportedLocale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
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
    <header className="sticky top-0 z-40 border-b border-[#E8E4DC] bg-white/95 text-[#16181D] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={isBn ? "/" : "/en"}
          className="inline-flex items-center rounded-xl bg-[#16181D] px-3 py-1.5"
        >
          <Image
            src="/brand/logo-dark.svg"
            alt="ShikhaiBD"
            width={136}
            height={36}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-1.5 md:flex">
          {links.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" &&
                item.href !== "/en" &&
                pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#E7F3EC] font-semibold text-[#166534]"
                    : "text-[#57534E] hover:bg-[#EFECE6] hover:text-[#16181D]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {/* Biddaan-inspired Dual-Language Pill Switcher */}
          <Link
            href={isBn ? "/en" : "/"}
            className="rounded-full border border-[#DDD8CE] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#57534E] transition hover:border-[#1B6B44]/50"
          >
            <span className={isBn ? "text-[#1B6B44]" : "text-[#78716C]"}>বাং</span>
            <span className="mx-1.5 text-[#D6D3D1]">|</span>
            <span className={!isBn ? "text-[#1B6B44]" : "text-[#78716C]"}>EN</span>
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
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDD8CE] bg-white text-[#16181D] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E8E4DC] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#292524] hover:bg-[#F7F5F0]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#EFECE6] pt-3">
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
