import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES_DATA } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import {
  Calendar,
  Clock,
  User,
  Share2,
  Bookmark,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Building,
  Globe,
  Tag,
  Copy,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return ARTICLES_DATA.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = ARTICLES_DATA.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found | AI Watch MENA" };

  return {
    title: `${article.title} | AI Watch MENA`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.imageUrl],
      type: "article",
    },
  };
}

export default function ArticleDetailPage({ params }: PageProps) {
  const article = ARTICLES_DATA.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  // Related articles
  const relatedArticles = ARTICLES_DATA.filter((a) =>
    article.relatedSlugs?.includes(a.slug) || (a.category === article.category && a.id !== article.id)
  ).slice(0, 3);

  return (
    <article className="min-h-screen bg-white pb-20">
      {/* Top Breadcrumb & Metadata Header */}
      <div className="border-b border-brand-border bg-brand-lightBg py-4">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate">
            <Link href="/" className="hover:text-brand-electric">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/news" className="hover:text-brand-electric">
              Latest News
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-brand-midnight truncate max-w-xs">
              {article.category}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Category & Region Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="rounded bg-brand-midnight px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {article.category}
          </span>
          <span className="rounded bg-brand-softBlue px-3 py-1 text-xs font-bold text-brand-electric">
            {article.country}
          </span>
          {article.industry && (
            <span className="rounded bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {article.industry}
            </span>
          )}
        </div>

        {/* Headline */}
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-midnight leading-[1.2] tracking-tight">
          {article.title}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-lg sm:text-xl text-brand-slate leading-relaxed font-light">
          {article.subtitle}
        </p>

        {/* Author Byline, Date & Reading Time */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-brand-border py-4 text-xs text-brand-slate">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-midnight text-white font-bold text-sm">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <div className="font-bold text-brand-darkText">{article.author.name}</div>
              <div className="text-[11px] text-brand-slate">
                {article.author.role} • {article.author.location}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-brand-electric" />
              {article.publishDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-electric" />
              {article.readTime}
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <figure className="my-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.imageUrl}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
          {article.imageCaption && (
            <figcaption className="mt-2.5 text-center text-xs text-brand-slate italic">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Key Takeaways Callout Box */}
        {article.keyTakeaways && article.keyTakeaways.length > 0 && (
          <aside aria-label="Key Takeaways" className="my-8 rounded-2xl border border-brand-electric/30 bg-brand-softBlue/40 p-6 sm:p-7">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
              <Building className="h-4 w-4" />
              <span>Executive Briefing: Key Takeaways</span>
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-brand-darkText">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                  <span className="font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Article Body Content */}
        <div className="editorial-body font-sans text-brand-darkText space-y-6 pt-2">
          {article.content.map((paragraph, idx) => (
            <p
              key={idx}
              className={idx === 0 ? "editorial-dropcap text-lg sm:text-xl leading-relaxed text-brand-midnight font-normal" : "text-base sm:text-lg leading-relaxed text-brand-darkText"}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-10 border-t border-brand-border pt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-3 flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" />
            <span>Indexed Topics</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-brand-border bg-brand-lightBg px-3 py-1 text-xs font-semibold text-brand-darkText"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share & Editorial Notice */}
        <div className="mt-8 rounded-xl border border-brand-border bg-slate-50 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-brand-slate">
            <strong className="text-brand-darkText">AI Watch MENA Standards:</strong> Sourced through official public records, state authority decrees, and verifiable institutional statements.
          </div>

          <div className="flex items-center gap-2">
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
              LinkedIn
            </a>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-electric hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Latest News Overview</span>
          </Link>
        </div>

        {/* Related Stories */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 border-t border-brand-border pt-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-editorial text-2xl font-bold text-brand-midnight">
                Related Regional Coverage
              </h3>
              <Link href="/news" className="text-xs font-bold text-brand-electric hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} variant="standard" />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
