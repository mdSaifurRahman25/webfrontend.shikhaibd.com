import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Info, Calendar } from "lucide-react";
import AuthorBioCard from "@/components/blog/AuthorBioCard";
import { getAuthorBySlug } from "@/data/authors";
import type { BlogPostItem } from "@/types/blog.types";

interface BlogArticleRendererProps {
  post: BlogPostItem;
}

export default function BlogArticleRenderer({ post }: BlogArticleRendererProps) {
  const author = getAuthorBySlug(post.authorSlug);
  const isBn = post.locale === "bn";
  const blogRoot = isBn ? "/blog" : "/en/blog";
  const canonicalUrl = `https://shikhaibd.com${blogRoot}/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    inLanguage: isBn ? "bn-BD" : "en",
    mainEntityOfPage: canonicalUrl,
    author: author
      ? {
          "@type": "Person",
          name: author.name,
          url: `https://shikhaibd.com/authors/${author.slug}`,
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: "ShikhaiBD (shikhaibd.com)",
      url: "https://shikhaibd.com",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isBn ? "হোম" : "Home",
        item: isBn ? "https://shikhaibd.com/" : "https://shikhaibd.com/en",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isBn ? "ব্লগ" : "Blog",
        item: `https://shikhaibd.com${blogRoot}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <Link
        href={blogRoot}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {isBn ? "সব ব্লগ আর্টিকেল" : "Back to Blog"}
      </Link>

      {/* Header */}
      <header className="border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-semibold uppercase text-indigo-300">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-400">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTimeMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-400">
            <Calendar className="h-3.5 w-3.5" />
            {post.publishedAt}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">
          {post.excerpt}
        </p>

        {author && (
          <p className="mt-4 text-xs text-zinc-400">
            {isBn ? "লিখেছেন:" : "Written by"}{" "}
            <Link
              href={`/authors/${author.slug}`}
              className="font-semibold text-cyan-300 hover:underline"
            >
              {author.name}
            </Link>{" "}
            — {author.role}
          </p>
        )}
      </header>

      {/* Table of Contents */}
      {post.sections.length > 1 && (
        <nav className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {isBn ? "এই আর্টিকেলে যা থাকছে" : "In This Guide"}
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-indigo-300">
            {post.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a href={`#sec-${idx}`} className="hover:underline">
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Rich Structured Sections */}
      <div className="mt-10 space-y-10">
        {post.sections.map((section, sIdx) => (
          <section key={section.heading} id={`sec-${sIdx}`} className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              {section.heading}
            </h2>

            {section.blocks.map((block, bIdx) => {
              if (block.type === "paragraph" && block.text) {
                return (
                  <p
                    key={bIdx}
                    className="text-sm leading-7 text-zinc-300 sm:text-base"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "callout" && block.text) {
                return (
                  <div
                    key={bIdx}
                    className="flex items-start gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-cyan-100"
                  >
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                    <p>{block.text}</p>
                  </div>
                );
              }

              if (block.type === "stat_cards" && block.items) {
                return (
                  <div key={bIdx} className="grid gap-3 sm:grid-cols-3">
                    {block.items.map((stat) => (
                      <div
                        key={stat}
                        className="rounded-2xl border border-indigo-500/25 bg-indigo-500/10 p-4 text-sm font-medium text-indigo-100"
                      >
                        {stat}
                      </div>
                    ))}
                  </div>
                );
              }

              if (block.type === "checklist" && block.items) {
                return (
                  <ul key={bIdx} className="space-y-2.5">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === "list" && block.items) {
                const Tag = block.ordered ? "ol" : "ul";
                return (
                  <Tag
                    key={bIdx}
                    className={`space-y-2 pl-5 text-sm text-zinc-300 ${
                      block.ordered ? "list-decimal" : "list-disc"
                    }`}
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </Tag>
                );
              }

              if (block.type === "table" && block.headers && block.rows) {
                return (
                  <div
                    key={bIdx}
                    className="overflow-x-auto rounded-2xl border border-white/10"
                  >
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 bg-white/[0.04] text-xs uppercase text-zinc-300">
                        <tr>
                          {block.headers.map((h) => (
                            <th key={h} className="px-4 py-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-zinc-300">
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-4 py-3">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              return null;
            })}
          </section>
        ))}
      </div>

      {/* Article FAQs */}
      {post.faqs.length > 0 && (
        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-xl font-bold text-white">
            {isBn ? "সাধারণ প্রশ্নোত্তর (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <div className="mt-4 space-y-3">
            {post.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <summary className="cursor-pointer font-semibold text-white">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-zinc-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* E-E-A-T Author Bio Box */}
      {author && (
        <section className="mt-12 border-t border-white/10 pt-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {isBn ? "লেখক পরিচিতি (E-E-A-T)" : "About the Author"}
          </p>
          <AuthorBioCard author={author} compact />
        </section>
      )}
    </article>
  );
}
