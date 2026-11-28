"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ARTICLES_DATA } from "@/data/articles";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import { COUNTRIES_DATA } from "@/data/countries";
import { INDUSTRIES_DATA } from "@/data/industries";
import { Search, X, FileText, Globe, Cpu, ArrowRight } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanQ = query.trim().toLowerCase();

  const filteredArticles = cleanQ
    ? ARTICLES_DATA.filter(
        (a) =>
          a.title.toLowerCase().includes(cleanQ) ||
          a.excerpt.toLowerCase().includes(cleanQ) ||
          a.country.toLowerCase().includes(cleanQ) ||
          a.category.toLowerCase().includes(cleanQ) ||
          a.tags.some((t) => t.toLowerCase().includes(cleanQ))
      ).slice(0, 5)
    : [];

  const filteredResearch = cleanQ
    ? RESEARCH_REPORTS_DATA.filter(
        (r) =>
          r.title.toLowerCase().includes(cleanQ) ||
          r.summary.toLowerCase().includes(cleanQ) ||
          r.category.toLowerCase().includes(cleanQ)
      ).slice(0, 3)
    : [];

  const filteredCountries = cleanQ
    ? COUNTRIES_DATA.filter(
        (c) =>
          c.name.toLowerCase().includes(cleanQ) ||
          c.overview.toLowerCase().includes(cleanQ) ||
          c.nationalStrategy.title.toLowerCase().includes(cleanQ)
      ).slice(0, 3)
    : [];

  const filteredIndustries = cleanQ
    ? INDUSTRIES_DATA.filter(
        (i) =>
          i.title.toLowerCase().includes(cleanQ) ||
          i.shortDescription.toLowerCase().includes(cleanQ)
      ).slice(0, 3)
    : [];

  const totalResults =
    filteredArticles.length +
    filteredResearch.length +
    filteredCountries.length +
    filteredIndustries.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-brand-midnight/70 p-4 pt-16 sm:pt-24 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-brand-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-brand-border px-4 py-3 sm:px-6">
          <Search className="h-5 w-5 text-brand-slate" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, research, countries, national strategies, initiatives..."
            className="ml-3 flex-1 bg-transparent text-base text-brand-darkText placeholder-slate-400 outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="mr-2 rounded p-1 text-brand-slate hover:bg-slate-100"
              aria-label="Clear query"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden rounded bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500 sm:inline-block">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="ml-3 rounded p-1 text-slate-400 hover:text-brand-midnight sm:hidden"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-6">
          {!cleanQ ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-slate">
                Suggested Topics & Coverage
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Saudi $40B Fund",
                  "Falcon 3 LLM",
                  "SDAIA ALLaM",
                  "Fanar Qatar",
                  "G42 Stargate",
                  "Healthcare AI",
                  "Fintech Sandboxes",
                  "NEOM Oxagon",
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-brand-border bg-brand-lightBg px-3 py-1.5 text-xs font-medium text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-brand-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-slate">
                  Browse Key Verticals
                </p>
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <Link
                    href="/news"
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-lg border border-brand-border p-2.5 text-xs font-medium text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric"
                  >
                    <FileText className="h-4 w-4 text-brand-electric" />
                    Latest News
                  </Link>
                  <Link
                    href="/research"
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-lg border border-brand-border p-2.5 text-xs font-medium text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric"
                  >
                    <FileText className="h-4 w-4 text-brand-electric" />
                    AI Research
                  </Link>
                  <Link
                    href="/countries"
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-lg border border-brand-border p-2.5 text-xs font-medium text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric"
                  >
                    <Globe className="h-4 w-4 text-brand-electric" />
                    8 MENA Countries
                  </Link>
                  <Link
                    href="/industry"
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-lg border border-brand-border p-2.5 text-xs font-medium text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric"
                  >
                    <Cpu className="h-4 w-4 text-brand-electric" />
                    8 AI Industries
                  </Link>
                </div>
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-brand-darkText">
                No matching results found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-brand-slate">
                Try searching for specific country names (e.g. UAE, Saudi Arabia, Qatar) or technologies (e.g. Falcon, LLM, Healthcare).
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* News Articles */}
              {filteredArticles.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                    Articles & News ({filteredArticles.length})
                  </h4>
                  <div className="mt-2 divide-y divide-brand-border">
                    {filteredArticles.map((article) => (
                      <Link
                        key={article.id}
                        href={`/news/${article.slug}`}
                        onClick={onClose}
                        className="group flex flex-col py-2.5 transition-colors hover:text-brand-electric"
                      >
                        <div className="flex items-center gap-2 text-[11px] text-brand-slate">
                          <span className="font-semibold text-brand-electric">
                            {article.category}
                          </span>
                          <span>•</span>
                          <span>{article.country}</span>
                          <span>•</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h5 className="font-editorial text-sm font-bold text-brand-midnight group-hover:text-brand-electric">
                          {article.title}
                        </h5>
                        <p className="line-clamp-1 text-xs text-brand-slate mt-0.5">
                          {article.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Research Reports */}
              {filteredResearch.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                    Research & Briefings ({filteredResearch.length})
                  </h4>
                  <div className="mt-2 divide-y divide-brand-border">
                    {filteredResearch.map((report) => (
                      <Link
                        key={report.id}
                        href={`/research/${report.slug}`}
                        onClick={onClose}
                        className="group flex items-start justify-between py-2.5"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase text-brand-brightBlue">
                            {report.category}
                          </span>
                          <h5 className="text-sm font-semibold text-brand-midnight group-hover:text-brand-electric">
                            {report.title}
                          </h5>
                          <p className="line-clamp-1 text-xs text-brand-slate mt-0.5">
                            {report.summary}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-brand-electric" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Countries */}
              {filteredCountries.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                    Country Profiles ({filteredCountries.length})
                  </h4>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredCountries.map((c) => (
                      <Link
                        key={c.id}
                        href={`/countries/${c.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-lg border border-brand-border p-2.5 hover:bg-brand-softBlue hover:border-brand-electric transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-brand-midnight">
                            {c.name} ({c.arabicName})
                          </div>
                          <div className="text-[11px] text-brand-slate">
                            {c.nationalStrategy.title}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-brand-slate" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries */}
              {filteredIndustries.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                    Industry Verticals ({filteredIndustries.length})
                  </h4>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredIndustries.map((ind) => (
                      <Link
                        key={ind.id}
                        href={`/industry/${ind.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-lg border border-brand-border p-2.5 hover:bg-brand-softBlue hover:border-brand-electric transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-brand-midnight">
                            {ind.title}
                          </div>
                          <div className="text-[11px] text-brand-slate line-clamp-1">
                            {ind.shortDescription}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-brand-slate" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-brand-border bg-slate-50 px-4 py-2.5 text-[11px] text-brand-slate sm:px-6">
          <span>AI Watch MENA Intelligence Index</span>
          <span>Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
