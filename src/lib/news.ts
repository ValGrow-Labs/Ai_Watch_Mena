/**
 * Server-side glue between the site's own articles and the Central CMS adapter (src/lib/cms.ts).
 * Public pages only: nothing here writes, and the site's own data stays in src/data/articles.ts.
 */
import { ARTICLES_DATA } from "@/data/articles";
import type { NewsArticle } from "@/types";
import {
  getCmsArticle,
  getCmsArticles,
  isCmsArticle,
  mergeArticles,
  type CmsNewsArticle,
} from "@/lib/cms";

export type { CmsNewsArticle };

/** The site's articles plus published CMS articles, newest first (the site's own win a slug clash). */
export async function getAllNewsArticles(): Promise<NewsArticle[]> {
  return mergeArticles(ARTICLES_DATA, await getCmsArticles());
}

/** CMS articles whose slug the site doesn't already use, newest first. */
export async function getExtraCmsArticles(): Promise<NewsArticle[]> {
  return (await getAllNewsArticles()).filter(isCmsArticle);
}

/** The site's own article for a slug, else the CMS one, else null. */
export async function findNewsArticle(slug: string): Promise<NewsArticle | CmsNewsArticle | null> {
  return ARTICLES_DATA.find((a) => a.slug === slug) ?? (await getCmsArticle(slug));
}

export function hasCmsBody(article: NewsArticle): article is CmsNewsArticle {
  return "cms" in article;
}

/** The fields cards and search use, so client components aren't sent whole article bodies. */
export function toCardArticle(article: NewsArticle): NewsArticle {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, keyTakeaways, inSimpleTerms, ...card } = article;
  return { ...card, content: [], keyTakeaways: [] };
}
