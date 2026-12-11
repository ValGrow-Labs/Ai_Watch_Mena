"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { NewsArticle, NewsCategory, MenaCountry } from "@/types";
import ArticleCard from "@/components/ArticleCard";
import {
  Search,
  Filter,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Lightbulb,
} from "lucide-react";

const ALL_CATEGORIES: ("All" | NewsCategory)[] = [
  "All",
  "AI Innovation",
  "Government & Policy",
  "AI Startups",
  "Technology",
  "Investment",
  "Research & Development",
];

const ALL_COUNTRIES: ("All" | MenaCountry)[] = [
  "All",
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Bahrain",
  "Kuwait",
  "Oman",
  "Egypt",
  "Jordan",
];

interface NewsListingProps {
  /** The site's articles plus Central CMS articles, newest first (from server code). */
  articles: NewsArticle[];
  /** The lead dispatch: the site's own featured article. */
  featuredNews: NewsArticle;
}

export default function NewsListing({ articles, featuredNews }: NewsListingProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>("All");
  const [selectedCountry, setSelectedCountry] = useState<"All" | MenaCountry>("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        searchQuery === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;

      const matchesCountry =
        selectedCountry === "All" || article.country === selectedCountry;

      return matchesSearch && matchesCategory && matchesCountry;
    });
  }, [articles, searchQuery, selectedCategory, selectedCountry]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumbs - Tight */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Latest AI News</span>
        </nav>

        {/* Header - Crisp spacing */}
        <div className="border-b border-brand-border pb-5 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-electric shadow-2xs">
            <Sparkles className="h-3 w-3" />
            <span>AI Watch MENA Dispatch Bureau</span>
          </div>

          <h1 className="mt-2 font-editorial text-2xl sm:text-4xl font-bold text-brand-midnight tracking-tight">
            Artificial Intelligence News & Dispatches
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-slate max-w-3xl leading-relaxed">
            Continuous reporting on Arabic foundation models, clean-energy data centers, government regulations, and startup funding across the Middle East & North Africa. Written in plain English for business leaders, investors, and developers.
          </p>
        </div>

        {/* Featured Top Story Banner - Compact */}
        <div className="mb-6">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-slate mb-2">
            Lead Regional Dispatch
          </h2>
          <ArticleCard article={featuredNews} variant="horizontal" />
        </div>

        {/* Controls Bar: Search & Filters - Tight padding */}
        <div className="rounded-xl border border-brand-border bg-white p-3.5 sm:p-4 shadow-subtle mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-slate" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines, keywords, or companies (e.g. Falcon, SDAIA, Healthcare)..."
                className="w-full rounded-lg border border-brand-border bg-brand-lightBg pl-9 pr-3 py-2 text-xs sm:text-sm text-brand-darkText placeholder-slate-400 outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
              />
            </div>

            {/* Country Dropdown Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-brand-slate shrink-0">Country:</span>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value as any)}
                className="rounded-lg border border-brand-border bg-brand-lightBg px-2.5 py-1.5 text-xs font-semibold text-brand-darkText outline-none focus:border-brand-electric"
              >
                {ALL_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>

              {(searchQuery || selectedCategory !== "All" || selectedCountry !== "All") && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSelectedCountry("All");
                  }}
                  className="rounded-lg border border-brand-border px-2.5 py-1.5 text-xs font-semibold text-brand-electric hover:bg-brand-softBlue"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pt-2.5 border-t border-brand-border scrollbar-none">
            {ALL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-brand-electric text-white"
                      : "bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-darkText"
                  }`}
                  aria-pressed={isSelected}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between text-xs text-brand-slate mb-4">
          <span>
            Showing <strong className="text-brand-midnight">{displayedArticles.length}</strong> of{" "}
            <strong className="text-brand-midnight">{filteredArticles.length}</strong> stories
          </span>
          {selectedCategory !== "All" && (
            <span className="font-semibold text-brand-electric">
              Category: {selectedCategory}
            </span>
          )}
        </div>

        {/* Articles Grid */}
        {displayedArticles.length === 0 ? (
          <div className="rounded-xl border border-brand-border bg-white p-8 sm:p-12 text-center shadow-subtle">
            <Search className="mx-auto h-8 w-8 text-slate-300" />
            <h3 className="mt-3 font-editorial text-lg font-bold text-brand-midnight">
              No matching stories found
            </h3>
            <p className="mt-1 text-xs text-brand-slate">
              Try a different keyword or reset your country and category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedCountry("All");
              }}
              className="mt-3 rounded-lg bg-brand-electric px-4 py-2 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="standard" />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredArticles.length && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-brand-midnight shadow-subtle hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
            >
              <span>Load More Stories ({filteredArticles.length - visibleCount} remaining)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
