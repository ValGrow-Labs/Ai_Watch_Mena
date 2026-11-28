"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import ResearchCard from "@/components/ResearchCard";
import {
  FileText,
  Filter,
  Download,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Sparkles,
  Search,
} from "lucide-react";

const RESEARCH_CATEGORIES = [
  "All",
  "Regional Adoption",
  "Government Strategy",
  "Industry Report",
  "Investment Trends",
  "Market Analysis",
];

export default function ResearchHubPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReports = RESEARCH_REPORTS_DATA.filter((report) => {
    const matchesCat = selectedCat === "All" || report.category === selectedCat;
    const matchesQuery =
      searchQuery === "" ||
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">AI Research & Insights</span>
        </nav>

        {/* Header */}
        <div className="border-b border-brand-border pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-electric shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Watch MENA Intelligence Unit</span>
          </div>

          <h1 className="mt-3 font-editorial text-3xl sm:text-5xl font-bold text-brand-midnight tracking-tight">
            Research, Indices & Strategic Briefings
          </h1>

          <p className="mt-3 text-base text-brand-slate max-w-3xl leading-relaxed">
            Rigorous quantitative and policy research benchmarking Arabic foundation models, sovereign computing infrastructure, public sector AI adoption, and cross-border tech investments across 12 MENA economies.
          </p>

          {/* Demonstration Notice Alert */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 max-w-3xl">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <div>
              <strong className="font-semibold text-amber-950">
                Editorial Transparency Notice:
              </strong>{" "}
              AI Watch MENA intelligence documents and readiness indices synthesize verified public filings, regional university papers, and sovereign declarations. Sample demonstration briefings are clearly marked to maintain academic credibility.
            </div>
          </div>
        </div>

        {/* Featured Flagship Report */}
        <div className="my-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-3">
            Flagship Regional Study
          </h2>
          <ResearchCard report={RESEARCH_REPORTS_DATA[0]} featured={true} />
        </div>

        {/* Filters and Search Bar */}
        <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-subtle mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-slate" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search research reports..."
                className="w-full rounded-lg border border-brand-border bg-brand-lightBg pl-10 pr-4 py-2 text-xs text-brand-darkText placeholder-slate-400 outline-none focus:border-brand-electric focus:bg-white"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
              {RESEARCH_CATEGORIES.map((cat) => {
                const isSelected = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-brand-midnight text-white"
                        : "bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-darkText"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grid of Reports */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <ResearchCard key={report.id} report={report} />
          ))}
        </div>
      </div>
    </div>
  );
}
