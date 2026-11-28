"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ARTICLES_DATA } from "@/data/articles";
import { NewsCategory } from "@/types";
import ArticleCard from "@/components/ArticleCard";
import { ArrowRight, Filter } from "lucide-react";

const CATEGORIES: ("All" | NewsCategory)[] = [
  "All",
  "AI Innovation",
  "Government & Policy",
  "AI Startups",
  "Technology",
  "Investment",
  "Research & Development",
];

export default function LatestNewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>("All");

  const filteredArticles =
    selectedCategory === "All"
      ? ARTICLES_DATA.slice(0, 6)
      : ARTICLES_DATA.filter((a) => a.category === selectedCategory).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-brand-lightBg border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-brand-border pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
              <span className="flex h-2 w-2 rounded-full bg-brand-electric" />
              <span>Continuous Coverage</span>
            </div>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-brand-midnight">
              Latest AI Developments
            </h2>
            <p className="mt-2 text-sm text-brand-slate max-w-xl">
              Real-time reporting on frontier model deployments, sovereign cloud frameworks, regulatory mandates, and enterprise applications across MENA.
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 font-bold text-sm text-brand-electric hover:underline shrink-0"
          >
            <span>View All News ({ARTICLES_DATA.length})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="flex items-center gap-1 text-xs font-semibold text-brand-slate mr-1 hidden sm:flex">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </span>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-brand-midnight text-white shadow-sm"
                    : "border border-brand-border bg-white text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* News Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="standard" />
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-12 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-8 py-3 text-sm font-bold text-brand-midnight shadow-subtle hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
          >
            <span>Explore Complete AI News Archive</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
