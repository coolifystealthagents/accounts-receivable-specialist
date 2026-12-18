export type ArticleBanner = {
  eyebrow: string;
  heading: string;
  body: string;
  label: string;
  href: string;
};
export type ArticleTable = { headers: string[]; rows: string[][] };
export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  table?: ArticleTable;
  banners?: { afterParagraph: number; banner: ArticleBanner }[];
};
export type ServiceFAQ = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  short: string;
  audience: string;
  problem: string;
  problemHeading: string;
  outcomeHeading: string;
  outcome: string;
  scope: string[];
  inputs: string[];
  workflow: string[];
  workflowHeading: string;
  outputs: string[];
  boundaries: string[];
  quality: string[];
  qualityHeading: string;
  scenarios: { title: string; detail: string }[];
  faq: ServiceFAQ[];
  related: string[];
};
export type BlogPost = { slug: string; title: string; description: string; category: string; publishedAt: string; updatedAt?: string; readTime: string; thumbnail?: string; sections: ArticleSection[]; faq: ServiceFAQ[]; internalService: string; internalSibling: string; source: { label: string; url: string } };
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; updatedAt?: string; readTime?: string; finding: string; thumbnail?: string; sections?: ArticleSection[]; isProposedProtocol?: boolean; sources: { label: string; url: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
