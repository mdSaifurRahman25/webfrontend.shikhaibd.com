import type { SupportedLocale } from "./common.types";

export type BlogCategory = "guides" | "comparisons" | "case-studies" | "tutorials";

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogBlock {
  type: "paragraph" | "list" | "table" | "callout" | "checklist" | "stat_cards";
  text?: string;
  ordered?: boolean;
  items?: string[];
  caption?: string;
  headers?: string[];
  rows?: string[][];
}

export interface BlogSection {
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogPostItem {
  slug: string;
  title: string;
  locale: SupportedLocale;
  category: BlogCategory;
  excerpt: string;
  primaryKeyword: string;
  authorSlug: "md-saifur-rahman" | "bonhishikha-majumder";
  readingTimeMinutes: number;
  publishedAt: string;
  sections: BlogSection[];
  faqs: BlogFaqItem[];
}
