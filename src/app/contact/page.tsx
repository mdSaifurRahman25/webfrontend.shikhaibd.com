import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import DemoBookingForm from "@/components/homepage/DemoBookingForm";

export const metadata: Metadata = {
  title: "Contact & Free Demo | ShikhaiBD (shikhaibd.com)",
  description:
    "Contact the ShikhaiBD team for a live coaching/LMS demo, custom domain setup, or institutional onboarding across Bangladesh.",
  alternates: { canonical: "https://shikhaibd.com/contact" },
};

export default function ContactPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              Contact &amp; Onboarding
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Talk to Our Bangladesh Onboarding Team
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Want a live walkthrough for your school, madrasa, coaching center,
              or online academy? Fill out the form or reach us directly.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email Support",
                  value: "support@shikhaibd.com",
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp Onboarding",
                  value: "+880 1700-000000 (Sat–Thu, 10 AM – 8 PM BST)",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Cumilla & Dhaka, Bangladesh",
                },
                {
                  icon: Clock,
                  label: "Response SLA",
                  value: "Within 4 business hours for active academies",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="text-lg font-bold">Request a Free Live Demo</h2>
            <p className="mt-1 mb-5 text-xs text-zinc-400">
              Submit your institute details and we will call you back with a
              live personalized demo.
            </p>
            <DemoBookingForm locale="en" />
          </div>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
