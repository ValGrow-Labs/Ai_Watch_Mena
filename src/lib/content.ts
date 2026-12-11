/**
 * Article data access for server components: this site's own ARTICLES_DATA first, then
 * approved, published, unexpired AI Watch MENA articles from the Central CMS (see ./central-cms.ts).
 * With CENTRAL_CMS_API_URL unset, results are exactly ARTICLES_DATA.
 *
 * Client components (news listing, latest-news section, search) still import ARTICLES_DATA
 * directly and therefore show local articles only (documented limitation W-AWM-2).
 */
import { ARTICLES_DATA } from "@/data/articles";
import type { NewsArticle, NewsCategory } from "@/types";
import { fetchCentralArticle, fetchCentralArticles, mergeBySlug, type CentralArticle } from "./central-cms";

const CATEGORIES: NewsCategory[] = ["AI Innovation", "Government & Policy", "AI Startups", "Technology", "Investment",
  "Research & Development"];
// Default until the owner maps CMS categories to this site's sections (decision W-AWM-1).
const DEFAULT_CATEGORY: NewsCategory = "AI Innovation";
// Generic technology photo already used by this site; shown when the CMS article has no https image.
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80";

export function centralToNewsArticle(a: CentralArticle): NewsArticle {
  const words = a.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  const category = CATEGORIES.find((c) => c.toLowerCase() === a.category?.name.toLowerCase()) ?? DEFAULT_CATEGORY;
  return {
    id: `central-${a.id}`,
    slug: a.slug,
    title: a.title,
    subtitle: a.excerpt ?? "",
    excerpt: a.excerpt ?? a.paragraphs[0] ?? "",
    content: a.paragraphs,
    keyTakeaways: [],
    category,
    country: "Regional",
    author: { name: a.author ?? "AI Watch MENA Desk", role: "Newsroom" },
    publishDate: new Date(a.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric",
      timeZone: "UTC" }),
    readTime: `${Math.max(1, Math.round(words / 200))} min read`,
    imageUrl: a.featuredImage ?? FALLBACK_IMAGE,
    imageCaption: a.imageAlt ?? undefined,
    tags: a.tags.map((t) => t.name),
  };
}

export async function getAllNewsArticles(): Promise<NewsArticle[]> {
  const central = (await fetchCentralArticles()).map(centralToNewsArticle);
  return mergeBySlug(ARTICLES_DATA, central);
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | undefined> {
  const local = ARTICLES_DATA.find((a) => a.slug === slug);
  if (local) return local;
  const central = await fetchCentralArticle(slug);
  return central ? centralToNewsArticle(central) : undefined;
}

export async function getCentralNewsArticles(): Promise<NewsArticle[]> {
  return (await fetchCentralArticles()).map(centralToNewsArticle);
}
