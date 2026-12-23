import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import DemoPageContent from "@/components/pages/DemoPageContent";

export const metadata: Metadata = {
  title: "ফ্রি লাইভ ডেমো বুক করুন | ShikhaiBD LMS",
  description:
    "আপনার কোচিং সেন্টার, স্কুল, মাদ্রাসা বা অনলাইন একাডেমির জন্য ShikhaiBD-এর ফ্রি ১৫ মিনিটের লাইভ ডেমো বুক করুন।",
  alternates: {
    canonical: "https://shikhaibd.com/demo",
    languages: {
      "bn-BD": "https://shikhaibd.com/demo",
      en: "https://shikhaibd.com/en/demo",
    },
  },
};

export default function BanglaDemoPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="bn" />
      <DemoPageContent locale="bn" />
      <Footer locale="bn" />
    </div>
  );
}
