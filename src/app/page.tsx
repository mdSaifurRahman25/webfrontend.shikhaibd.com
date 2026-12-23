import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import MarketingHomeContent from "@/components/homepage/MarketingHomeContent";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ShikhaiBD",
    url: "https://shikhaibd.com",
    logo: "https://shikhaibd.com/favicon.ico",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ShikhaiBD Multi-Tenant LMS SaaS",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, Android, iOS",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BDT",
      lowPrice: "1363",
      highPrice: "11990",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ShikhaiBD",
    url: "https://shikhaibd.com",
    inLanguage: ["bn-BD", "en"],
  },
];

export default function BanglaMarketingHome() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SoftBackdrop />
      <Navbar locale="bn" />
      <MarketingHomeContent locale="bn" />
      <Footer locale="bn" />
    </div>
  );
}
