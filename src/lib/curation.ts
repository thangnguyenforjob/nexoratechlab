// Editorial choices for the design: what the home page features and how photos are cropped.
// Everything here refers to articles by slug. New articles need no change in this file.
import type { Article, ArticleImage } from "@/lib/types";
import { getAllArticles, getArticleBySlug } from "@/data/articles";

export const EMAIL = "admin@nexoratechlab.online";

export const HOME = {
  hero: "dyson-pencilvac-review",
  features: ["tomtoc-review", "samsung-galaxy-s26-ultra-review", "sony-wf-1000xm6-review"],
  guide: "best-laptops-2026",
  banner: "insta360-x6-review",
  brands: [
    ["Apple", "iphone-duo-review"],
    ["Samsung", "samsung-galaxy-s26-ultra-review"],
    ["Sony", "sony-wf-1000xm6-review"],
    ["Dyson", "dyson-pencilvac-review"],
    ["Bose", "bose-quietcomfort-2nd-gen-launch"],
    ["Insta360", "insta360-x6-review"],
    ["Roborock", "roborock-saros-20-sonic-review"],
    ["Leatherman", "leatherman-arc-review"],
  ],
};

export const CATEGORIES = [
  {
    slug: "reviews",
    name: "Reviews",
    title: "Tech Reviews",
    heading: ["Reviews with", "a number on them."],
    intro:
      "Hands-on reviews of the laptops, phones, and audio gear we actually tested — with honest pros, cons, and scores.",
  },
  {
    slug: "best-picks",
    name: "Best Picks",
    title: "Best Picks & Buying Guides",
    heading: ["Best picks", "for every budget."],
    intro: "Our curated buying guides for every budget, built from testing, not press releases.",
  },
  {
    slug: "news",
    name: "News",
    title: "Tech News",
    heading: ["News,", "minus the hype."],
    intro: "The tech announcements and industry news worth knowing about, explained without the hype.",
  },
];

// `photo` picks a picture from inside the article instead of its cover.
export const TOPICS: { slug: string; name: string; cover: string; position: string; photo?: number }[] = [
  { slug: "laptops", name: "Laptops", cover: "macbook-pro-m5-pro-max-review", position: "50% 50%" },
  { slug: "phones", name: "Phones", cover: "iphone-17-pro-max-review", position: "38% 50%" },
  { slug: "audio", name: "Audio", cover: "bose-quietcomfort-2nd-gen-launch", position: "50% 50%", photo: 1 },
  { slug: "ai-software", name: "AI Software", cover: "anthropic-model-hardware-standard-news", position: "45% 50%", photo: 1 },
  { slug: "lifestyle", name: "Lifestyle", cover: "roborock-saros-20-sonic-review", position: "50% 50%" },
  { slug: "gaming", name: "Gaming", cover: "mannco-store-review", position: "53% 50%" },
];

// Which part of a cover stays visible when it is cropped.
export const FOCUS: Record<string, string> = {
  "insta360-x6-review": "68% 14%",
  "tomtoc-review": "72% 50%",
  "larq-bottle-purevis-review": "76% 50%",
  "dyson-pencilvac-review": "58% 50%",
  "samsung-galaxy-book6-launch": "22% 50%",
  "ninja-crispi-pro-review": "50% 60%",
};

// Product shots on plain white, shown whole instead of cropped.
export const CONTAIN = ["leatherman-arc-review"];

// The source blocks hot-linking for this cover, so the first photo in the article is used.
const COVER_FROM_BODY = ["ninja-crispi-pro-review"];

export function getInlineImages(article: Article): ArticleImage[] {
  return article.content.flatMap((s) => (s.image ? [s.image] : []));
}

export function getCover(article: Article): ArticleImage | undefined {
  if (COVER_FROM_BODY.includes(article.slug)) return getInlineImages(article)[0] ?? article.images?.[0];
  return article.images?.[0];
}

// Shopify's image server can resize; other hosts are used as they are.
export function sizedSrc(src: string, width: number): string {
  return src.includes("/cdn/shop/") ? `${src}${src.includes("?") ? "&" : "?"}width=${width}` : src;
}

// Returns the article, or nothing if it was renamed or removed, so the page still builds.
export function pick(slugs: string[]): Article[] {
  return slugs.flatMap((slug) => getArticleBySlug(slug) ?? []);
}

export function getTopRated(count = 3): Article[] {
  return getAllArticles()
    .filter((a) => a.rating !== undefined && a.pros?.length)
    .sort((a, b) => b.rating! - a.rating!)
    .slice(0, count);
}

export function formatDate(date: string, month: "short" | "long" = "short") {
  return new Date(date).toLocaleDateString("en-US", { month, day: "numeric", year: "numeric", timeZone: "UTC" });
}
