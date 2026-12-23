import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import DemoPageContent from "@/components/pages/DemoPageContent";

export const metadata: Metadata = {
  title: "Book a Free Live Demo | ShikhaiBD LMS",
  description:
    "Schedule a free 15-minute live walkthrough of ShikhaiBD for your coaching center, school, madrasa, or online course academy.",
  alternates: {
    canonical: "https://shikhaibd.com/en/demo",
    languages: {
      "bn-BD": "https://shikhaibd.com/demo",
      en: "https://shikhaibd.com/en/demo",
    },
  },
};

export default function EnglishDemoPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />
      <DemoPageContent locale="en" />
      <Footer locale="en" />
    </div>
  );
}
