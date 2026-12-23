import type { BlogPostItem } from "@/types/blog.types";
import type { SupportedLocale } from "@/types/common.types";

export const STARTER_BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "coaching-center-management-software-bangladesh-guide",
    title: "বাংলাদেশে কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার গাইড (২০২৬)",
    locale: "bn",
    category: "guides",
    excerpt:
      "কাগজের খাতা ও এক্সেল বাদ দিয়ে কীভাবে ডিজিটাল হাজিরা, বিকাশ/নগদ অটো ফি কালেকশন ও নিজস্ব ওয়েবসাইটে কোচিং সেন্টার পরিচালনা করবেন।",
    primaryKeyword: "কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার",
    authorSlug: "md-saifur-rahman",
    readingTimeMinutes: 7,
    publishedAt: "2026-12-20",
    sections: [
      {
        heading: "কেন বাংলাদেশের কোচিং সেন্টারগুলো এখন ডিজিটাল LMS-এ শিফট করছে?",
        blocks: [
          {
            type: "paragraph",
            text: "বাংলাদেশের অধিকাংশ কোচিং সেন্টার এখনো কাগজের হাজিরা খাতা এবং ম্যানুয়াল বিকাশ স্ক্রিনশট দেখে ফি হিসাব করে। এর ফলে প্রতি মাসে ১০–১৫% বকেয়া ফি হারিয়ে যায় এবং অভিভাবকদের আস্থা কমে যায়।",
          },
          {
            type: "stat_cards",
            items: [
              "৪০% সময় সাশ্রয়: অটোমেটিক ফি রিসিপ্ট ও ব্যাচ ম্যানেজমেন্টে",
              "১০০% স্বচ্ছতা: সার্ভার-ভেরিফাইড SSLCommerz ও EPS পেমেন্টে",
              "১৫ মিনিটে লাইভ: ফ্রি সাবডোমেইন + পরবর্তীতে কাস্টম ডোমেইন",
            ],
          },
        ],
      },
      {
        heading: "একটি ভালো কোচিং সফটওয়্যারে কী কী থাকা জরুরি?",
        blocks: [
          {
            type: "checklist",
            items: [
              "ব্যাচভিত্তিক সিট লিমিট ও ডাবল-এনরোলমেন্ট প্রটেকশন",
              "বিকাশ, নগদ, রকেট ও কার্ডের জন্য SSLCommerz ও EPS ইন্টিগ্রেশন",
              "ভিডিও লেসন, রিডিং নোটস, PDF ও Q&A কমেন্ট বক্স",
              "নিজস্ব সাবডোমেইন (yourcoaching.shikhaibd.com) ও কাস্টম ডোমেইন সাপোর্ট",
            ],
          },
        ],
      },
      {
        heading: "ম্যানুয়াল বনাম ShikhaiBD ডিজিটাল কোচিং তুলনা",
        blocks: [
          {
            type: "table",
            headers: ["বিষয়", "কাগজ ও ফেসবুক গ্রুপ", "ShikhaiBD LMS SaaS"],
            rows: [
              ["ফি কালেকশন", "ম্যানুয়াল বিকাশ স্ক্রিনশট চেক", "অটোমেটিক SSLCommerz ও EPS + ইনভয়েস"],
              ["ভিডিও সিকিউরিটি", "লিংক শেয়ার হলে সবাই দেখতে পায়", "সার্ভার-সাইড এনরোলমেন্ট লক"],
              ["নিজস্ব ব্র্যান্ড", "ফেসবুকের ওপর নির্ভরশীল", "নিজস্ব ডোমেইন + মোবাইল অ্যাপ"],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "ShikhaiBD শুরু করতে কি নিজস্ব ডোমেইন আগে থেকেই কিনতে হবে?",
        answer:
          "না। প্রথম দিনেই আপনি ফ্রি সাবডোমেইন (yourname.shikhaibd.com) দিয়ে পুরো কোচিং চালু করতে পারবেন এবং পরে যেকোনো সময় কাস্টম ডোমেইন কানেক্ট করতে পারবেন।",
      },
      {
        question: "প্যাকেজ পছন্দ না হলে রিফান্ড পাব কি?",
        answer:
          "হ্যাঁ, ShikhaiBD-এর সব পেইড প্ল্যানে ২ মাসের (৬০ দিন) ১০০% মানি-ব্যাক গ্যারান্টি রয়েছে।",
      },
    ],
  },
  {
    slug: "online-course-bikri-bkash-nagad-payment-guide",
    title: "অনলাইনে কোর্স বিক্রি ও বিকাশ/নগদ অটো পেমেন্ট সেটআপ গাইড",
    locale: "bn",
    category: "tutorials",
    excerpt:
      "একজন অনলাইন টিচার হিসেবে কোনো কোডিং ছাড়াই কীভাবে নিজের কোর্স ওয়েবসাইট বানাবেন এবং বিকাশ/নগদে অটোমেটিক এনরোলমেন্ট চালু করবেন।",
    primaryKeyword: "অনলাইনে কোর্স বিক্রি করার ওয়েবসাইট",
    authorSlug: "bonhishikha-majumder",
    readingTimeMinutes: 6,
    publishedAt: "2026-12-21",
    sections: [
      {
        heading: "অনলাইন টিচারদের সবচেয়ে বড় ৩টি চ্যালেঞ্জ",
        blocks: [
          {
            type: "paragraph",
            text: "অনেক দক্ষ শিক্ষক ভালো ক্লাস নেওয়ার পরও শুধু টেকনিক্যাল জটিলতা এবং ম্যানুয়াল পেমেন্ট ভেরিফিকেশনের কারণে স্কেল করতে পারেন না। রাত ১২টায় কোনো স্টুডেন্ট বিকাশ পাঠালে তাকে ম্যানুয়ালি গ্রুপে অ্যাড করতে সকাল হয়ে যায়।",
          },
          {
            type: "callout",
            text: "সঠিক LMS প্ল্যাটফর্মে স্টুডেন্ট পেমেন্ট করার ৫ সেকেন্ডের মধ্যেই সার্ভার-টু-সার্ভার ভেরিফিকেশন হয়ে কোর্সের ভিডিও ও PDF অটো আনলক হয়ে যায়।",
          },
        ],
      },
      {
        heading: "ধাপে ধাপে আপনার প্রথম কোর্স লঞ্চ করুন",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "ShikhaiBD-এ ইনস্ট্রাক্টর অ্যাকাউন্ট তৈরি করে আপনার একাডেমি সাবডোমেইন সেট করুন।",
              "কোর্সের টাইটেল, ফি (BDT), ব্যাচ সিট লিমিট এবং মডিউল/ভিডিও যুক্ত করুন।",
              "আপনার একাডেমি লিংক ফেসবুক বা ইউটিউবে শেয়ার করুন — SSLCommerz ও EPS অটো পেমেন্ট সংগ্রহ করবে।",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "স্টুডেন্টরা কি ফ্রি প্রিভিউ ক্লাস দেখতে পারবে?",
        answer:
          "হ্যাঁ, আপনি যেকোনো লেসনকে Free Preview হিসেবে মার্ক করতে পারবেন, আর বাকি পেইড লেসনগুলো লক থাকবে।",
      },
    ],
  },
  {
    slug: "best-lms-software-in-bangladesh-2026",
    title: "Best LMS Software in Bangladesh (2026): Complete Buyer's Guide",
    locale: "en",
    category: "comparisons",
    excerpt:
      "Compare multi-tenant LMS platforms for Bangladeshi schools, madrasas, coaching centers, and online teachers — pricing in BDT, local gateways, and custom domains.",
    primaryKeyword: "best LMS software in Bangladesh",
    authorSlug: "md-saifur-rahman",
    readingTimeMinutes: 8,
    publishedAt: "2026-12-22",
    sections: [
      {
        heading: "Why Global LMS Platforms Fall Short in Bangladesh",
        blocks: [
          {
            type: "paragraph",
            text: "International LMS tools like Teachable or Kajabi bill in USD and only support Stripe or PayPal. For Bangladeshi educators whose students pay via bKash, Nagad, Rocket, or local debit cards, USD billing creates massive checkout drop-off.",
          },
          {
            type: "table",
            headers: ["Criteria", "Foreign LMS (USD)", "ShikhaiBD (Local BDT)"],
            rows: [
              ["Monthly Cost", "$39–$199 USD (৳5,000–৳24,000+)", "Starts at ৳1,590 BDT/month"],
              ["Payment Gateways", "Stripe / PayPal only", "SSLCommerz & EPS (bKash, Nagad, Cards)"],
              ["Language Support", "English only", "Hybrid Bangla + English"],
              ["Refund Guarantee", "14–30 days", "2-Month (60-Day) Money-Back Guarantee"],
            ],
          },
        ],
      },
      {
        heading: "Key Technical Features to Look For",
        blocks: [
          {
            type: "checklist",
            items: [
              "Server-to-server payment validation (never trust client redirects)",
              "Atomic batch seat-limit enforcement to prevent overselling",
              "White-label custom domain routing (youracademy.com)",
              "Mobile-first student dashboard and Expo companion mobile app",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Does ShikhaiBD support both SSLCommerz and EPS?",
        answer:
          "Yes. Both SSLCommerz and EPS are natively integrated with server-to-server verification and printable official invoices.",
      },
    ],
  },
  {
    slug: "launch-white-label-coaching-academy-custom-domain",
    title: "How to Launch a White-Label Online Academy with Your Own Custom Domain",
    locale: "en",
    category: "tutorials",
    excerpt:
      "Step-by-step walkthrough on starting with a free ShikhaiBD subdomain on Day 1 and upgrading to your own custom domain without losing students or SEO.",
    primaryKeyword: "white-label LMS custom domain Bangladesh",
    authorSlug: "bonhishikha-majumder",
    readingTimeMinutes: 5,
    publishedAt: "2026-12-23",
    sections: [
      {
        heading: "Day 1 Free Subdomain vs. Day 15 Custom Domain",
        blocks: [
          {
            type: "paragraph",
            text: "You do not need to buy a domain or hire a developer to launch your online academy. On ShikhaiBD, every instructor immediately gets a branded subdomain like jahangirkabir.shikhaibd.com. Whenever you are ready to build long-term brand authority, simply connect jahangirkabir.com from your Instructor Studio.",
          },
          {
            type: "callout",
            text: "Because ShikhaiBD resolves tenants dynamically via Next.js proxy middleware, your students stay on yourname.com in the browser address bar with automatic HTTPS.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Will my existing courses break when I add a custom domain?",
        answer:
          "Not at all. Your courses, enrollments, and student accounts remain seamlessly linked to your academy.",
      },
    ],
  },
];

export function getStarterPostsByLocale(locale: SupportedLocale): BlogPostItem[] {
  return STARTER_BLOG_POSTS.filter((post) => post.locale === locale);
}

export function getStarterPostBySlug(
  slug: string,
  locale?: SupportedLocale
): BlogPostItem | undefined {
  return STARTER_BLOG_POSTS.find(
    (post) => post.slug === slug && (!locale || post.locale === locale)
  );
}
