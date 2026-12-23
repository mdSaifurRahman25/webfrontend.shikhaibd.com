import type { AuthorProfile } from "@/types/author.types";

export const authors: AuthorProfile[] = [
  {
    slug: "md-saifur-rahman",
    name: "Md Saifur Rahman",
    banglaName: "মোঃ সাইফুর রহমান",
    role: "Founder, Full-Stack MERN Developer & SEO Strategist",
    location: "Cumilla, Bangladesh",
    initials: "SR",
    image: "/assets/authors/md-saifur-rahman-profile.jpg",
    avatarGradient: "from-indigo-500 to-cyan-500",
    shortBio:
      "Full-stack MERN developer and 10+ year SEO specialist from Cumilla, Bangladesh. Founder of ShikhaiBD (shikhaibd.com), TubersPlanet, and SERP Thinkers — building multi-tenant LMS & EdTech software for Bangladeshi educators, coaching centers, schools, and madrasas.",
    fullBio: [
      "Md Saifur Rahman is a full-stack MERN developer and SEO specialist from Cumilla, Bangladesh, bringing over ten years of search marketing experience together with more than four years of production web software engineering. Seeing how Bangladeshi coaching centers, schools, madrasas, and independent online teachers struggled with scattered Facebook groups, manual bKash fee tracking, and overpriced custom websites, he founded ShikhaiBD (shikhaibd.com) to give every educator an instant, branded multi-tenant LMS.",
      "Before ShikhaiBD, Saifur built SERP Thinkers and created TubersPlanet — an AI thumbnail SaaS platform — alongside full-stack web applications including BharaDei.com, Kindred, BazarDor, and Wanderlust. His engineering stack centers on TypeScript, Next.js App Router, React, Tailwind CSS, and shadcn/ui on the frontend, paired with Node.js, Express.js MVC, MongoDB, Mongoose, Zod, Better Auth, JWT session security, SSLCommerz, EPS local payments, and server-side Google Tag Manager tracking deployed on Coolify.",
      "Saifur earned his BSS (Hons.) and MSS in Political Science at the University of Chittagong, after completing his Fazil and Kamil degrees at Jamea Ahmadia Sunnia Kamil Madrasah. That unique blend of Madrasah education, university research, and a decade of hands-on SEO informs ShikhaiBD's dual-language (Bangla + English) product design — making complex coaching management and course selling effortless for both traditional institutions and modern online educators.",
      "Beyond building software, Saifur mentors aspiring web developers, designs AI workflow automations, and writes practical technical and EdTech growth guides on ShikhaiBD. Every guide he publishes is grounded in real production architecture, local payment reliability, and measurable organic growth.",
    ],
    expertise: [
      "Multi-Tenant LMS & SaaS Architecture",
      "Full-Stack MERN (Next.js, React, Node.js, MongoDB)",
      "TypeScript, Express MVC & Zod Validation",
      "Technical SEO, E-E-A-T & Digital Growth (10+ Years)",
      "Bangladesh Payment Systems (SSLCommerz & EPS)",
    ],
    credentials: [
      "Founder & Lead Engineer of ShikhaiBD (shikhaibd.com)",
      "Builder of SERP Thinkers & TubersPlanet",
      "Full-Stack MERN Developer (4+ Years Coding, 10+ Years SEO & Growth)",
      "MSS & BSS (Hons.) in Political Science, University of Chittagong",
      "Kamil (Hadith) & Fazil (Islamic Studies), Jamea Ahmadia Sunnia Kamil Madrasah",
    ],
    socials: {
      github: "https://github.com/mdSaifurRahman25",
      linkedin: "https://www.linkedin.com/in/md-saifur-rahman25",
    },
  },
  {
    slug: "bonhishikha-majumder",
    name: "Bonhishikha Majumder",
    banglaName: "বনহিশিখা মজুমদার",
    role: "Media & Communication Specialist & Lead Content Strategist",
    location: "Rajshahi, Bangladesh",
    initials: "BM",
    image: "/assets/authors/bonhishikha-majumder.jpg",
    avatarGradient: "from-violet-500 to-cyan-500",
    shortBio:
      "Media and Communication postgraduate (IUB), former educator, and SERPThinker content strategist writing clear, step-by-step Bangla and English EdTech guides for teachers, coaching founders, and online course creators.",
    fullBio: [
      "Bonhishikha Majumder is a Bangladeshi content writer, media researcher, and communication specialist whose work combines classroom teaching empathy, newsroom discipline, and practical digital publishing. Raised in Rajshahi, she completed her A-Level studies at Paramount School & College Rajshahi before returning there to teach from late 2016 to early 2017. That early classroom chapter shapes how she structures every ShikhaiBD guide: start from what a busy teacher or student actually struggles with, strip away jargon, and walk step by step toward a working result.",
      "Her formal academic background reflects a deep commitment to journalism, cross-cultural storytelling, and expressive arts. She studied Journalism and Mass Communication at Chandigarh University, pursued her MSS in Media and Communication at Independent University, Bangladesh (IUB), and trained in Manipuri Dance at Visva-Bharati University. She also gained real-world editorial experience at the Bangladeshi English-language newspaper New Age and volunteered internationally with AIESEC in Cairo, Egypt.",
      "Since June 2021, Bonhishikha has served as a Content Writer at SERPThinker.com, building on earlier editorial work at Owlprime and Learnifii. Working closely with search strategists and SaaS engineers gave her firsthand insight into how Bangladeshi educators and learners read online guides on mobile screens, compare coaching management software, and trust advice only when every claim is backed by clear steps and real local examples.",
      "At ShikhaiBD, Bonhishikha translates LMS workflows, student retention strategies, online exam design, and digital academy marketing into actionable Bangla and English resources. Her goal is to help Bangladeshi teachers, coaching owners, and madrasa administrators transition smoothly from paper registers to profitable, modern digital academies.",
    ],
    expertise: [
      "EdTech & Online Course Content Strategy",
      "Editorial Research & Bilingual Copywriting",
      "Media & Visual Communication",
      "Classroom Pedagogy & Student Engagement",
      "SEO Content Framing & Reader Clarity",
    ],
    credentials: [
      "Lead Content Strategist at ShikhaiBD (shikhaibd.com)",
      "Content Writer at SERPThinker.com (2021–Present)",
      "MSS in Media and Communication, Independent University, Bangladesh (IUB)",
      "Journalism & Mass Communication, Chandigarh University",
      "Former Teacher at Paramount School & College Rajshahi; Former AIESEC Volunteer",
    ],
    socials: {
      instagram: "https://www.instagram.com/cover_by_bonhi/",
      linkedin: "https://www.linkedin.com/in/bonhishikha-majumder-b5360b1a9/",
      facebook: "https://www.facebook.com/bonhishikha.majumder/",
    },
  },
];

export function getAllAuthors(): AuthorProfile[] {
  return authors;
}

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return authors.find((author) => author.slug === slug);
}

export function getAuthorSameAsUrls(author: AuthorProfile): string[] {
  return Object.values(author.socials).filter(
    (url): url is string => typeof url === "string" && url.length > 0
  );
}
