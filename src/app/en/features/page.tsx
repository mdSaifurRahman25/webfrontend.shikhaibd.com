import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import FeaturesPageContent from "@/components/pages/FeaturesPageContent";

export const metadata: Metadata = {
  title: "Platform Features — Multi-Tenant LMS & Coaching SaaS | ShikhaiBD",
  description:
    "Explore ShikhaiBD features: custom white-label domains, automated SSLCommerz & EPS payments, gated video/PDF lessons, atomic seat limits, and 5-role RBAC.",
  alternates: {
    canonical: "https://shikhaibd.com/en/features",
    languages: {
      "bn-BD": "https://shikhaibd.com/features",
      en: "https://shikhaibd.com/en/features",
    },
  },
};

export default function EnglishFeaturesPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />
      <FeaturesPageContent locale="en" />
      <Footer locale="en" />
    </div>
  );
}
