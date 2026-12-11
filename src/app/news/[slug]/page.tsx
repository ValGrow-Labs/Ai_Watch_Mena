import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES_DATA } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import CmsArticleBody from "@/components/CmsArticleBody";
import { findNewsArticle, getAllNewsArticles, hasCmsBody, type CmsNewsArticle } from "@/lib/news";
import { toJsonLd } from "@/lib/cms";
import {
  Calendar,
  Clock,
  User,
  Share2,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Building,
  Tag,
  Lightbulb,
  Shield,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

// Central CMS articles are served here too (the site's own articles are looked up first).
// Pages regenerate at most every 60 s; slugs not built ahead are rendered on first request.
export const revalidate = 60;

export async function generateStaticParams() {
  const articles = await getAllNewsArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

function cmsMetadata(article: CmsNewsArticle): Metadata {
  const url = `https://aiwatchmena.com/news/${article.slug}`;
  const image = article.imageUrl || undefined;
  return {
    title: `${article.cms.seoTitle} | AI Watch MENA`,
    description: article.cms.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      siteName: "AI WATCH MENA",
      images: image ? [{ url: image, alt: article.cms.imageAlt ?? article.title }] : undefined,
      type: "article",
      publishedTime: article.cms.publishedAt,
      modifiedTime: article.cms.updatedAt ?? undefined,
      authors: [article.author.name],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: article.title,
      description: article.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = await findNewsArticle(params.slug);
  if (!article) return { title: "Article Not Found | AI Watch MENA" };
  if (hasCmsBody(article)) return cmsMetadata(article);

  return {
    title: `${article.title} | AI Watch MENA`,
    description: article.excerpt,
    alternates: {
      canonical: `https://aiwatchmena.com/news/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://aiwatchmena.com/news/${article.slug}`,
      siteName: "AI WATCH MENA",
      images: [
        {
          url: article.imageUrl,
          width: 1200,
          height: 675,
          alt: article.title,
        },
      ],
      type: "article",
      publishedTime: article.publishDate,
      authors: [article.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.imageUrl],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const article = await findNewsArticle(params.slug);

  if (!article) {
    notFound();
  }

  // Set for a Central CMS article: its body blocks, source credit and real timestamps
  const cms = hasCmsBody(article) ? article.cms : null;

  // Related articles
  const relatedArticles = ARTICLES_DATA.filter(
    (a) =>
      article.relatedSlugs?.includes(a.slug) ||
      (a.category === article.category && a.id !== article.id)
  ).slice(0, 3);

  // JSON-LD NewsArticle Schema for Frontend SEO
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [article.imageUrl],
    datePublished: article.publishDate,
    dateModified: article.publishDate,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "AI WATCH MENA",
      logo: {
        "@type": "ImageObject",
        url: "https://aiwatchmena.com/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://aiwatchmena.com/news/${article.slug}`,
    },
  };
  if (cms) {
    // A CMS article: real timestamps, the staff byline, and an image only when it has one
    jsonLd.image = article.imageUrl ? [article.imageUrl] : undefined;
    jsonLd.datePublished = cms.publishedAt;
    jsonLd.dateModified =
      cms.updatedAt && cms.updatedAt > cms.publishedAt ? cms.updatedAt : cms.publishedAt;
    jsonLd.author = { "@type": "Organization", name: article.author.name };
  }

  return (
    <>
      {/* Inject JSON-LD Structured Data ("<" escaped, so no text can close the tag) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />

      <article className="min-h-screen bg-white pb-14 sm:pb-16">
        {/* Top Breadcrumb & Metadata Header - Tightened spacing */}
        <div className="border-b border-brand-border bg-brand-lightBg py-3">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate">
              <Link href="/" className="hover:text-brand-electric transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/news" className="hover:text-brand-electric transition-colors">
                Latest News
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-semibold text-brand-midnight truncate max-w-xs">
                {article.category}
              </span>
            </nav>
          </div>
        </div>

        <div className="w-full max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8">
          {/* Category & Region Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded bg-brand-midnight px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
              {article.category}
            </span>
            <span className="rounded bg-brand-softBlue px-2.5 py-0.5 text-xs font-bold text-brand-electric">
              {article.country}
            </span>
            {article.industry && (
              <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {article.industry}
              </span>
            )}
          </div>

          {/* Headline (Single H1 for SEO) */}
          <h1 className="font-editorial text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-brand-midnight leading-tight tracking-tight">
            {article.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed font-light">
            {article.subtitle}
          </p>

          {/* Author Byline, Date & Reading Time - Tight & Clean */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-brand-border py-3 text-xs text-brand-slate">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-midnight text-white font-bold text-xs">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-brand-darkText">{article.author.name}</div>
                <div className="text-[11px] text-brand-slate">
                  {article.author.role} • {article.author.location}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-brand-slate">
              <time dateTime={cms ? cms.publishedAt : article.publishDate} className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-brand-electric" />
                {article.publishDate}
              </time>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-brand-electric" />
                {article.readTime}
              </span>
            </div>
          </div>

          {/* Featured Image with explicit aspect ratio for Core Web Vitals (prevents CLS) */}
          {article.imageUrl && (
            <figure className="my-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 shadow-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.imageUrl}
                  alt={cms?.imageAlt ?? article.title}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="mt-2 text-center text-xs text-brand-slate italic">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Humanized "In Simple Terms" Box for New Users */}
          {article.inSimpleTerms && (
            <aside aria-label="In Simple Terms" className="my-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                <Lightbulb className="h-4 w-4 text-amber-600 shrink-0" />
                <span>In Simple Terms: What You Need to Know</span>
              </div>
              <p className="mt-2 text-sm text-amber-950 leading-relaxed">
                {article.inSimpleTerms}
              </p>
            </aside>
          )}

          {/* Key Takeaways Callout Box */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <aside aria-label="Key Takeaways" className="my-5 rounded-xl border border-brand-electric/30 bg-brand-softBlue/40 p-4 sm:p-5">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <Building className="h-4 w-4" />
                <span>Executive Summary & Key Takeaways</span>
              </h2>
              <ul className="mt-3 space-y-2">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-brand-darkText">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                    <span className="font-medium leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Article Body Content */}
          {cms ? (
            <CmsArticleBody blocks={cms.blocks} />
          ) : (
            <div className="editorial-body font-sans text-brand-darkText space-y-5 pt-2">
              {article.content.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "editorial-dropcap text-base sm:text-lg leading-relaxed text-brand-midnight font-normal"
                      : "text-base sm:text-[17px] leading-relaxed text-brand-darkText"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* Indexed Tags */}
          {article.tags.length > 0 && (
            <div className="mt-8 border-t border-brand-border pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2.5 flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                <span>Related Topics</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-brand-border bg-brand-lightBg px-2.5 py-1 text-xs font-medium text-brand-darkText"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share & Editorial Standards Notice */}
          <div className="mt-6 rounded-xl border border-brand-border bg-slate-50 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            {cms ? (
              <div className="text-xs text-brand-slate">
                {cms.source ? (
                  <>
                    <strong className="text-brand-darkText">Original Reporting:</strong>{" "}
                    <a
                      href={cms.source.url}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="font-semibold text-brand-electric hover:underline"
                    >
                      {cms.source.name}
                    </a>
                  </>
                ) : (
                  <strong className="text-brand-darkText">AI Watch MENA News Desk</strong>
                )}
              </div>
            ) : (
              <div className="text-xs text-brand-slate">
                <strong className="text-brand-darkText">Verified Reporting:</strong> Sourced through official public records, ministry decrees, and verifiable institutional statements.
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`https://aiwatchmena.com/news/${article.slug}`)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-brand-border bg-white px-3 py-1.5 text-xs font-semibold text-brand-darkText hover:border-brand-electric hover:text-brand-electric transition-colors"
              >
                Share on X
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://aiwatchmena.com/news/${article.slug}`)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-brand-border bg-white px-3 py-1.5 text-xs font-semibold text-brand-darkText hover:border-brand-electric hover:text-brand-electric transition-colors"
              >
                Share on LinkedIn
              </a>
            </div>
          </div>

          {/* Back Navigation Link */}
          <div className="mt-6">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-electric hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Latest AI News</span>
            </Link>
          </div>

          {/* Related Stories */}
          {relatedArticles.length > 0 && (
            <section aria-labelledby="related-stories-heading" className="mt-12 border-t border-brand-border pt-8">
              <div className="flex items-center justify-between mb-5">
                <h2 id="related-stories-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight">
                  Related Coverage
                </h2>
                <Link href="/news" className="text-xs font-bold text-brand-electric hover:underline">
                  View All News
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedArticles.map((rel) => (
                  <ArticleCard key={rel.id} article={rel} variant="standard" />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
