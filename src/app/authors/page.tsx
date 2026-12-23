import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import AuthorBioCard from "@/components/blog/AuthorBioCard";
import { getAllAuthors } from "@/data/authors";

export const metadata: Metadata = {
  title: "Editorial Team & Authors | ShikhaiBD (shikhaibd.com)",
  description:
    "Meet the founder and editorial team behind ShikhaiBD — Md Saifur Rahman and Bonhishikha Majumder — sharing practical LMS, EdTech, and coaching growth guides for Bangladesh.",
  alternates: { canonical: "https://shikhaibd.com/authors" },
};

export default function AuthorsPage() {
  const allAuthors = getAllAuthors();

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
            E-E-A-T Editorial Standards
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Meet the ShikhaiBD Editorial Team
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every technical guide, coaching management playbook, and Bangla/English
            EdTech tutorial on ShikhaiBD is authored and fact-checked by real
            practitioners in Bangladesh.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {allAuthors.map((author) => (
            <AuthorBioCard key={author.slug} author={author} />
          ))}
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
