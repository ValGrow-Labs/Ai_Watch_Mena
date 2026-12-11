import { MetadataRoute } from "next";
import { ARTICLES_DATA } from "@/data/articles";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import { COUNTRIES_DATA } from "@/data/countries";
import { INDUSTRIES_DATA } from "@/data/industries";
import { getCentralNewsArticles } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://aiwatchmena.com";

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/research`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/countries`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/industry`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // News article dynamic routes
  const articleRoutes: MetadataRoute.Sitemap = ARTICLES_DATA.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Central CMS articles (published, within 7 days; none when not configured). Local slugs win.
  const localSlugs = new Set(ARTICLES_DATA.map((a) => a.slug));
  for (const article of await getCentralNewsArticles()) {
    if (localSlugs.has(article.slug)) continue;
    articleRoutes.push({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    });
  }

  // Research report dynamic routes
  const researchRoutes: MetadataRoute.Sitemap = RESEARCH_REPORTS_DATA.map((report) => ({
    url: `${baseUrl}/research/${report.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Country dynamic routes
  const countryRoutes: MetadataRoute.Sitemap = COUNTRIES_DATA.map((country) => ({
    url: `${baseUrl}/countries/${country.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Industry dynamic routes
  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES_DATA.map((industry) => ({
    url: `${baseUrl}/industry/${industry.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...articleRoutes,
    ...researchRoutes,
    ...countryRoutes,
    ...industryRoutes,
  ];
}
