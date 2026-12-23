import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import PricingSection from "@/components/pricing/PricingSection";

export const metadata: Metadata = {
  title: "BDT Subscription Plans & Pricing | Shikhai LMS",
  description:
    "Transparent BDT pricing plans for Bangladeshi coaching centers, schools, madrasas, and online course creators with a 2-month money-back guarantee.",
  alternates: {
    canonical: "/en/pricing",
    languages: {
      "bn-BD": "/pricing",
      en: "/en/pricing",
      "x-default": "/pricing",
    },
  },
};

export default function EnglishPricingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />
      <main className="relative z-10 flex-1">
        <PricingSection locale="en" />
      </main>
    </div>
  );
}
