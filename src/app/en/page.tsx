import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import MarketingHomeContent from "@/components/homepage/MarketingHomeContent";

export const metadata: Metadata = {
  title: "ShikhaiBD — Multi-Tenant LMS & Coaching Center Software in Bangladesh",
  description:
    "Launch your own branded online academy with custom domains, video lessons, automated SSLCommerz & EPS payments, and a native mobile app.",
  alternates: {
    canonical: "/en",
    languages: {
      "bn-BD": "/",
      en: "/en",
      "x-default": "/",
    },
  },
};

export default function EnglishMarketingHome() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />
      <MarketingHomeContent locale="en" />
      <Footer locale="en" />
    </div>
  );
}
