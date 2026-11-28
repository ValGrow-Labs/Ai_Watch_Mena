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
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumbs - Tight */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">AI Research & Insights</span>
        </nav>

        {/* Header - Compact */}
        <div className="border-b border-brand-border pb-5 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-electric shadow-2xs">
            <Sparkles className="h-3 w-3" />
            <span>AI Watch MENA Intelligence Unit</span>
          </div>

          <h1 className="mt-2 font-editorial text-2xl sm:text-4xl font-bold text-brand-midnight tracking-tight">
            Research Reports & Strategic Briefings
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-slate max-w-3xl leading-relaxed">
            Data-backed research benchmarking Arabic foundation models, clean-energy compute infrastructure, and regional startup investments across 12 Middle East and North Africa economies.
          </p>

          {/* Demonstration Notice Alert - Compact */}
          <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 max-w-3xl">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <div>
              <strong className="font-semibold text-amber-950">
                Editorial Transparency Notice:
              </strong>{" "}
              AI Watch MENA intelligence documents synthesize verified public disclosures and academic benchmarks. Sample demonstration briefings are clearly marked to maintain academic credibility.
            </div>
          </div>
        </div>

        {/* Flagship Regional Study */}
        <div className="mb-6">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-slate mb-2">
            Flagship Intelligence Study
          </h2>
          <ResearchCard report={RESEARCH_REPORTS_DATA[0]} featured={true} />
        </div>

        {/* Filters and Search Bar - Tight */}
        <div className="rounded-xl border border-brand-border bg-white p-3 sm:p-4 shadow-subtle mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-slate" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search research reports..."
                className="w-full rounded-lg border border-brand-border bg-brand-lightBg pl-8 pr-3 py-1.5 text-xs text-brand-darkText placeholder-slate-400 outline-none focus:border-brand-electric focus:bg-white"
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
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-brand-midnight text-white ring-1 ring-brand-electric"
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
        </div>

        {/* Grid of Reports */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredReports.map((report) => (
            <ResearchCard key={report.id} report={report} />
          ))}
        </div>
      </div>
    </div>
  );
}
