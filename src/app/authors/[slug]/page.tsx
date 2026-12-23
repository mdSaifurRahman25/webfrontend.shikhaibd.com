import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SoftBackdrop from "@/components/ui/SoftBackdrop";
import {
  getAllAuthors,
  getAuthorBySlug,
  getAuthorSameAsUrls,
} from "@/data/authors";

export function generateStaticParams() {
  return getAllAuthors().map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return { title: "Author Not Found | ShikhaiBD" };

  return {
    title: `${author.name} (${author.banglaName}) — Author | ShikhaiBD`,
    description: author.shortBio,
    alternates: { canonical: `https://shikhaibd.com/authors/${author.slug}` },
  };
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    alternateName: author.banglaName,
    jobTitle: author.role,
    description: author.shortBio,
    url: `https://shikhaibd.com/authors/${author.slug}`,
    image: `https://shikhaibd.com${author.image}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: author.location,
    },
    worksFor: {
      "@type": "Organization",
      name: "ShikhaiBD (shikhaibd.com)",
      url: "https://shikhaibd.com",
    },
    knowsAbout: author.expertise,
    sameAs: getAuthorSameAsUrls(author),
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SoftBackdrop />
      <Navbar locale="en" />

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/authors"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All Authors
        </Link>

        {/* Hero Card */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15">
              <Image
                src={author.image}
                alt={author.name}
                fill
                sizes="112px"
                priority
                className="object-cover"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">{author.name}</h1>
              <p className="text-sm text-zinc-400">{author.banglaName}</p>
              <p className="mt-1 text-sm font-medium text-indigo-300">
                {author.role}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {author.location}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {Object.entries(author.socials).map(
                  ([network, url]) =>
                    url && (
                      <a
                        key={network}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium capitalize text-zinc-200 hover:border-indigo-400/50 hover:text-white"
                      >
                        {network}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Bio */}
        <section className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="text-xl font-bold">Biography &amp; Experience</h2>
          {author.fullBio.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-zinc-300">
              {paragraph}
            </p>
          ))}
        </section>

        {/* Expertise & Credentials */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Areas of Expertise
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {author.expertise.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Award className="h-4 w-4 text-indigo-400" />
              Verified Credentials
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {author.credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer locale="en" />
    </div>
  );
}
