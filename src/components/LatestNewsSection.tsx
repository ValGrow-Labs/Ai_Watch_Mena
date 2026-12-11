"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NewsArticle, NewsCategory } from "@/types";
import ArticleCard from "@/components/ArticleCard";
import { ArrowRight, Filter, Sparkles } from "lucide-react";

const CATEGORIES: ("All" | NewsCategory)[] = [
  "All",
  "AI Innovation",
  "Government & Policy",
  "AI Startups",
  "Technology",
  "Investment",
  "Research & Development",
];

interface LatestNewsSectionProps {
  /** The site's articles plus Central CMS articles, newest first (from server code). */
  articles: NewsArticle[];
}

export default function LatestNewsSection({ articles }: LatestNewsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles.slice(0, 6)
      : articles.filter((a) => a.category === selectedCategory).slice(0, 6);

  return (
    <section
      aria-labelledby="latest-news-heading"
      className="py-10 sm:py-14 bg-brand-lightBg border-t border-brand-border"
    >
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 border-b border-brand-border pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
              <span className="flex h-2 w-2 rounded-full bg-brand-electric" />
              <span>Continuous Editorial Coverage</span>
            </div>
            <h2
              id="latest-news-heading"
              className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight"
            >
              Latest AI Developments
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-brand-slate max-w-xl">
              Frontier models, clean-energy data centers, government regulations, and startup funding across the MENA region.
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand-electric hover:underline shrink-0"
          >
            <span>View All News ({articles.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Category Filter Pills - Responsive, accessible */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="flex items-center gap-1 text-xs font-semibold text-brand-slate mr-1 hidden sm:flex shrink-0">
            <Filter className="h-3 w-3" />
            Filter:
          </span>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-brand-midnight text-white shadow-sm ring-1 ring-brand-electric"
                    : "border border-brand-border bg-white text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric"
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* News Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="standard" />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-brand-midnight shadow-subtle hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
          >
            <span>Explore Complete AI News Archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
