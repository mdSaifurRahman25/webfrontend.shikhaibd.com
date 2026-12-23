import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import FeaturesPageContent from "@/components/pages/FeaturesPageContent";

export const metadata: Metadata = {
  title: "ফিচারসমূহ — কোচিং, স্কুল, মাদ্রাসা ও অনলাইন LMS | ShikhaiBD",
  description:
    "ShikhaiBD-এর সব ফিচার দেখুন: ফ্রি সাবডোমেইন, কাস্টম ডোমেইন, SSLCommerz ও EPS পেমেন্ট, সিকিউরড ভিডিও লেসন, ব্যাচ সিট লিমিট এবং ৫-রোল ড্যাশবোর্ড।",
  alternates: {
    canonical: "https://shikhaibd.com/features",
    languages: {
      "bn-BD": "https://shikhaibd.com/features",
      en: "https://shikhaibd.com/en/features",
    },
  },
};

export default function BanglaFeaturesPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />
      <FeaturesPageContent locale="bn" />
      <Footer locale="bn" />
    </div>
  );
}
