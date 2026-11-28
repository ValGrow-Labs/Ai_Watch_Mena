"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ARTICLES_DATA } from "@/data/articles";
import { NewsCategory, MenaCountry } from "@/types";
import ArticleCard from "@/components/ArticleCard";
import {
  Search,
  Filter,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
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

export default function NewsListingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>("All");
  const [selectedCountry, setSelectedCountry] = useState<"All" | MenaCountry>("All");
  const [visibleCount, setVisibleCount] = useState(6);

  // Filter articles based on search, category, and country
  const filteredArticles = useMemo(() => {
    return ARTICLES_DATA.filter((article) => {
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
  }, [searchQuery, selectedCategory, selectedCountry]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const featuredNews = ARTICLES_DATA[0];

  return (
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Latest AI News</span>
        </nav>

        {/* Header */}
        <div className="border-b border-brand-border pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-electric shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Watch MENA Dispatch Bureau</span>
          </div>

          <h1 className="mt-3 font-editorial text-3xl sm:text-5xl font-bold text-brand-midnight tracking-tight">
            Artificial Intelligence News Archive
          </h1>

          <p className="mt-3 text-base text-brand-slate max-w-3xl leading-relaxed">
            Continuous editorial coverage of generative AI breakthroughs, sovereign compute infrastructure buildouts, foundation models, and commercial deployments across the Middle East & North Africa.
          </p>
        </div>

        {/* Featured Top Story Banner */}
        <div className="my-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-3">
            Editor’s Top Dispatch
          </h2>
          <ArticleCard article={featuredNews} variant="horizontal" />
        </div>

        {/* Controls Bar: Search & Filters */}
        <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-subtle mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-slate" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines, keywords, companies, or sovereign programs..."
                className="w-full rounded-lg border border-brand-border bg-brand-lightBg pl-10 pr-4 py-2 text-sm text-brand-darkText placeholder-slate-400 outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
              />
            </div>

            {/* Country Dropdown Filter */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-brand-slate">Country:</span>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value as any)}
                  className="rounded-lg border border-brand-border bg-brand-lightBg px-3 py-2 text-xs font-semibold text-brand-darkText outline-none focus:border-brand-electric"
                >
                  {ALL_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {(searchQuery || selectedCategory !== "All" || selectedCountry !== "All") && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSelectedCountry("All");
                  }}
                  className="rounded-lg border border-brand-border px-3 py-2 text-xs font-semibold text-brand-electric hover:bg-brand-softBlue"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pt-3 border-t border-brand-border scrollbar-none">
            {ALL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-brand-electric text-white"
                      : "bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-darkText"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between text-xs text-brand-slate mb-6">
          <span>
            Showing <strong className="text-brand-midnight">{displayedArticles.length}</strong> of{" "}
            <strong className="text-brand-midnight">{filteredArticles.length}</strong> articles
          </span>
          {selectedCategory !== "All" && (
            <span className="font-semibold text-brand-electric">
              Category: {selectedCategory}
            </span>
          )}
        </div>

        {/* Articles Grid */}
        {displayedArticles.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-12 text-center shadow-subtle">
            <Search className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-4 font-editorial text-xl font-bold text-brand-midnight">
              No matching dispatches found
            </h3>
            <p className="mt-1 text-sm text-brand-slate">
              Try adjusting your query or resetting category and country filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedCountry("All");
              }}
              className="mt-4 rounded-lg bg-brand-electric px-4 py-2 text-xs font-bold text-white"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="standard" />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredArticles.length && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-8 py-3 text-sm font-bold text-brand-midnight shadow-subtle hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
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
