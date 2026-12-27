import type { Metadata } from "next";
import { Hind_Siliguri, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import CookieConsentBanner from "@/components/analytics/CookieConsentBanner";
import AskAiWidget from "@/components/ai/AskAiWidget";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shikhaibd.com"),
  title: "ShikhaiBD — বাংলাদেশের সেরা অনলাইন কোর্স ও কোচিং LMS সফটওয়্যার",
  description:
    "নিজের সাবডোমেইন বা কাস্টম ডোমেইনে অনলাইন কোর্স বিক্রি, স্টুডেন্ট ম্যানেজমেন্ট ও SSLCommerz/EPS পেমেন্ট এক জায়গায়।",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "ShikhaiBD — Multi-Tenant LMS & Coaching SaaS",
    description:
      "Launch your branded academy website, courses, and mobile app with SSLCommerz & EPS.",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "ShikhaiBD" }],
  },
  alternates: {
    canonical: "/",
    languages: {
      "bn-BD": "/",
      en: "/en",
      "x-default": "/",
    },
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${plusJakartaSans.variable} ${newsreader.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="editorial-site min-h-full flex flex-col bg-[#F7F5F0] text-[#16181D]">
        {children}
        <CookieConsentBanner />
        <AskAiWidget />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
