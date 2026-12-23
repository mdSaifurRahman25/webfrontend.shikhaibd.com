import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import PricingSection from "@/components/pricing/PricingSection";
import PricingDetailsExtra from "@/components/pricing/PricingDetailsExtra";

export const metadata: Metadata = {
  title: "Pricing Plans in BDT | ShikhaiBD Multi-Tenant LMS",
  description:
    "Transparent BDT SaaS pricing for Bangladeshi schools, madrasas, coaching centers, and online teachers — backed by a 2-Month Money-Back Guarantee.",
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
        <PricingDetailsExtra locale="en" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
