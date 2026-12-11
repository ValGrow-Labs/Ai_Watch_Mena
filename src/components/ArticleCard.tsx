"use client";

import React from "react";
import Link from "next/link";
import { NewsArticle } from "@/types";
import { Clock, ArrowRight, User } from "lucide-react";

interface ArticleCardProps {
  article: NewsArticle;
  variant?: "hero" | "standard" | "compact" | "horizontal";
  showExcerpt?: boolean;
}

/** Stands in for the photo when an article has none (Central CMS articles usually don't). */
function ImagePlaceholder() {
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center bg-brand-midnight">
      <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
      <span className="relative font-editorial text-sm font-bold tracking-wide text-white/80">
        AI WATCH <span className="text-brand-brightBlue">MENA</span>
      </span>
    </div>
  );
}

export default function ArticleCard({
  article,
  variant = "standard",
  showExcerpt = true,
}: ArticleCardProps) {
  if (variant === "compact") {
    return (
      <article className="group flex flex-col justify-between rounded-xl border border-brand-border bg-white p-3.5 shadow-subtle hover:shadow-card hover:border-brand-electric/50 transition-all">
        <div>
          <div className="flex items-center justify-between text-[11px] text-brand-slate">
            <span className="font-bold uppercase tracking-wider text-brand-electric">
              {article.category}
            </span>
            <span className="font-medium text-slate-500">{article.readTime}</span>
          </div>

          <Link href={`/news/${article.slug}`} className="mt-1.5 block">
            <h3 className="font-editorial text-sm sm:text-base font-bold text-brand-midnight group-hover:text-brand-electric transition-colors line-clamp-2 leading-snug">
              {article.title}
            </h3>
          </Link>

          {showExcerpt && (
            <p className="mt-1 text-xs text-brand-slate line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-brand-border/70 pt-2 text-[11px] text-brand-slate">
          <span>{article.country}</span>
          <span className="text-slate-400">{article.publishDate}</span>
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group flex flex-col sm:flex-row gap-4 rounded-xl border border-brand-border bg-white p-3.5 sm:p-4 shadow-subtle hover:shadow-card hover:border-brand-electric/40 transition-all">
        <Link
          href={`/news/${article.slug}`}
          className="relative h-40 sm:h-auto sm:w-48 shrink-0 overflow-hidden rounded-lg bg-slate-100"
        >
          {article.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.imageUrl}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <ImagePlaceholder />
          )}
          <span className="absolute top-2 left-2 rounded bg-brand-midnight/90 px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
            {article.country}
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-brand-slate">
              <span className="font-bold text-brand-electric">{article.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {article.readTime}
              </span>
            </div>

            <Link href={`/news/${article.slug}`} className="mt-1 block">
              <h3 className="font-editorial text-base sm:text-lg font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug">
                {article.title}
              </h3>
            </Link>

            {showExcerpt && (
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="mt-3.5 flex items-center justify-between border-t border-brand-border/70 pt-2.5 text-xs text-brand-slate">
            <div className="flex items-center gap-1 font-medium text-brand-darkText">
              <User className="h-3 w-3 text-brand-slate" />
              <span>{article.author.name}</span>
            </div>
            <Link
              href={`/news/${article.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-brand-electric hover:underline"
            >
              <span>Read Story</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Standard vertical card - Crisp and compact
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-brand-border bg-white shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200">
      <Link
        href={`/news/${article.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
      >
        {article.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.imageUrl}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <ImagePlaceholder />
        )}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          <span className="rounded bg-brand-midnight/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {article.category}
          </span>
          <span className="rounded bg-brand-electric/90 px-2 py-0.5 text-[9px] font-bold text-white">
            {article.country}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-brand-slate mb-1.5">
            <span>{article.publishDate}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime}
            </span>
          </div>

          <Link href={`/news/${article.slug}`}>
            <h3 className="font-editorial text-base sm:text-lg font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug line-clamp-2">
              {article.title}
            </h3>
          </Link>

          {showExcerpt && (
            <p className="mt-1.5 text-xs text-brand-slate line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-border/70 pt-3 text-xs">
          <div className="text-brand-slate font-medium truncate max-w-[140px]">
            By {article.author.name}
          </div>
          <Link
            href={`/news/${article.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-brand-electric group-hover:translate-x-0.5 transition-transform"
          >
            <span>Read Story</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
