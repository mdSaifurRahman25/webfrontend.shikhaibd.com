import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import PricingSection from "@/components/pricing/PricingSection";
import PricingDetailsExtra from "@/components/pricing/PricingDetailsExtra";

export const metadata: Metadata = {
  title: "প্যাকেজ ও প্রাইসিং (BDT) | ShikhaiBD LMS",
  description:
    "বাংলাদেশের স্কুল, মাদ্রাসা, কোচিং সেন্টার ও অনলাইন টিচারদের জন্য ShikhaiBD LMS-এর ৪টি সাশ্রয়ী BDT প্যাকেজ এবং ২ মাসের মানি-ব্যাক গ্যারান্টি।",
  alternates: {
    canonical: "/pricing",
    languages: {
      "bn-BD": "/pricing",
      en: "/en/pricing",
      "x-default": "/pricing",
    },
  },
};

export default function BanglaPricingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />
      <main className="relative z-10 flex-1">
        <PricingSection locale="bn" />
        <PricingDetailsExtra locale="bn" />
      </main>
      <Footer locale="bn" />
    </div>
  );
}
