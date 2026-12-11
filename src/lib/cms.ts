/**
 * Central CMS adapter for AI Watch MENA (server code only).
 *
 * Turns published Central CMS articles into the site's own NewsArticle shape and merges them into
 * the site's lists. It has no `@/` imports and no framework imports, so `node --test` can load it
 * (tests/cms.test.mjs). Framework glue lives in src/lib/news.ts.
 *
 * Off unless CENTRAL_CMS_URL is set (a server-only variable); then the site behaves as before.
 */
import {
  blocksToText,
  createCmsClient,
  type CmsArticle,
  type CmsBlock,
  type CmsFetch,
} from "./cms-client.ts";
import type { MenaCountry, NewsArticle, NewsCategory } from "../types/index.ts";

/** This website's slug in the Central CMS. */
export const CMS_SITE = "ai-watch-mena";

const CATEGORY_MAP: Record<string, NewsCategory> = {
  "ai-in-business": "Technology",
  "generative-ai": "AI Innovation",
  "policy-regulation": "Government & Policy",
};
/** For CMS categories with no mapping (or none at all). */
export const DEFAULT_CATEGORY: NewsCategory = "Technology";

export function mapCategory(slug: string | null | undefined): NewsCategory {
  return (slug && CATEGORY_MAP[slug]) || DEFAULT_CATEGORY;
}

const COUNTRY_NAMES: [MenaCountry, RegExp][] = [
  ["Saudi Arabia", /\b(saudi|ksa|riyadh|jeddah|neom)\b/i],
  ["United Arab Emirates", /\b(uae|emirates|emirati|dubai|abu dhabi|sharjah)\b/i],
  ["Qatar", /\b(qatar|qatari|doha)\b/i],
  ["Bahrain", /\b(bahrain|bahraini|manama)\b/i],
  ["Kuwait", /\b(kuwait|kuwaiti)\b/i],
  ["Oman", /\b(oman|omani|muscat)\b/i],
  ["Egypt", /\b(egypt|egyptian|cairo)\b/i],
  ["Jordan", /\b(jordan|jordanian|amman)\b/i],
];

/** The country named in the title or tags when exactly one is; otherwise "Regional". */
export function inferCountry(title: string, tags: string[]): MenaCountry {
  const text = [title, ...tags].join(" \n ");
  const found = COUNTRY_NAMES.filter(([, pattern]) => pattern.test(text));
  return found.length === 1 ? found[0][0] : "Regional";
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-11T13:48:18Z" → "December 11, 2026", like the site's own publishDate. */
export function formatPublishDate(iso: string): string {
  return DATE_FORMAT.format(new Date(iso));
}

/** CMS articles carry an id of `cms-<uuid>`. */
export function isCmsArticle(article: { id: string }): boolean {
  return article.id.startsWith("cms-");
}

/** Maps a CMS article to the site's article type, for cards and lists. */
export function toNewsArticle(a: CmsArticle): NewsArticle {
  return {
    id: `cms-${a.id}`,
    slug: a.slug,
    title: a.title,
    subtitle: a.excerpt,
    excerpt: a.excerpt,
    content: blocksToText(a.blocks),
    keyTakeaways: [],
    category: mapCategory(a.category?.slug),
    country: inferCountry(a.title, a.tags),
    author: { name: a.author, role: "News Desk", location: "MENA" },
    publishDate: formatPublishDate(a.publishedAt),
    readTime: `${a.readMinutes} min read`,
    imageUrl: a.imageUrl ?? "",
    tags: a.tags,
  };
}

/** A CMS article for its own page: the site shape plus the body blocks and SEO fields. */
export interface CmsNewsArticle extends NewsArticle {
  cms: {
    blocks: CmsBlock[];
    source: { name: string; url: string } | null;
    seoTitle: string;
    metaDescription: string;
    /** ISO 8601, UTC. */
    publishedAt: string;
    updatedAt: string | null;
    imageAlt: string | null;
  };
}

export function toCmsNewsArticle(a: CmsArticle): CmsNewsArticle {
  return {
    ...toNewsArticle(a),
    cms: {
      blocks: a.blocks,
      source: a.source,
      seoTitle: a.seoTitle,
      metaDescription: a.metaDescription,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
      imageAlt: a.imageAlt,
    },
  };
}

function dateValue(article: NewsArticle): number {
  const t = Date.parse(article.publishDate);
  return Number.isFinite(t) ? t : 0;
}

/**
 * The site's articles plus the CMS ones, newest first. When a slug exists in both, the site's own
 * article wins. Articles from the same day keep their order, site articles first.
 */
export function mergeArticles<T extends NewsArticle>(site: T[], cms: T[]): T[] {
  const taken = new Set(site.map((a) => a.slug));
  const extra = cms.filter((a) => !taken.has(a.slug));
  if (extra.length === 0) return site;
  return [...site, ...extra]
    .map((article, index) => ({ article, index, time: dateValue(article) }))
    .sort((x, y) => y.time - x.time || x.index - y.index)
    .map((x) => x.article);
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so text can't close the tag. */
export function toJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export interface AiWatchCmsOptions {
  baseUrl: string | undefined;
  fetchImpl?: CmsFetch;
  now?: () => number;
  log?: (message: string) => void;
}

export function createAiWatchCms(options: AiWatchCmsOptions) {
  const client = createCmsClient({
    baseUrl: options.baseUrl,
    site: CMS_SITE,
    fetchImpl: options.fetchImpl,
    fetchInit: { next: { revalidate: 60 } },
    now: options.now,
    log: options.log,
  });
  return {
    enabled: client.enabled,
    /** Published CMS articles, newest first; [] when off or unreachable. */
    async getCmsArticles(limit?: number): Promise<NewsArticle[]> {
      return (await client.listArticles(limit)).map(toNewsArticle);
    },
    /** One published CMS article, or null when off, unknown or unreachable. */
    async getCmsArticle(slug: string): Promise<CmsNewsArticle | null> {
      const article = await client.getArticle(slug);
      return article ? toCmsNewsArticle(article) : null;
    },
  };
}

let shared: ReturnType<typeof createAiWatchCms> | undefined;

/** Created on first use, so CENTRAL_CMS_URL is read at run time. */
function cms() {
  shared ??= createAiWatchCms({ baseUrl: process.env.CENTRAL_CMS_URL });
  return shared;
}

export function getCmsArticles(limit?: number): Promise<NewsArticle[]> {
  return cms().getCmsArticles(limit);
}

export function getCmsArticle(slug: string): Promise<CmsNewsArticle | null> {
  return cms().getCmsArticle(slug);
}
