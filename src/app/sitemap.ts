import type { MetadataRoute } from "next";
import { getAllAuthors } from "@/data/authors";
import { STARTER_BLOG_POSTS } from "@/data/blogPosts";

const SITE_URL = "https://shikhaibd.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/en",
    "/features",
    "/en/features",
    "/pricing",
    "/en/pricing",
    "/demo",
    "/en/demo",
    "/blog",
    "/en/blog",
    "/tools",
    "/en/tools",
    "/tools/fee-receipt-generator",
    "/tools/student-id-card-maker",
    "/tools/certificate-generator",
    "/tools/payment-charge-calculator",
    "/tools/coaching-loss-calculator",
    "/tools/course-income-calculator",
    "/tools/coaching-score",
    "/authors",
    "/about",
    "/contact",
    "/faqs",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly" as const,
    priority: path === "" || path === "/en" ? 1 : 0.8,
  }));

  const authorRoutes = getAllAuthors().map((author) => ({
    url: `${SITE_URL}/authors/${author.slug}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = STARTER_BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}${post.locale === "bn" ? "/blog" : "/en/blog"}/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...authorRoutes, ...blogRoutes];
}
