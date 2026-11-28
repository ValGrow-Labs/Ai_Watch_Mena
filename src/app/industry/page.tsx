import React from "react";
import Link from "next/link";
import { INDUSTRIES_DATA } from "@/data/industries";
import IndustryCard from "@/components/IndustryCard";
import {
  Layers,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Transforming MENA Industries | Sectoral Analysis",
  description:
    "Examine how artificial intelligence is transforming healthcare, fintech, energy, smart cities, education, logistics, governance, and manufacturing across the Middle East.",
  alternates: {
    canonical: "https://aiwatchmena.com/industry",
  },
};

export default function IndustryHubPage() {
  return (
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Industry Spotlight</span>
        </nav>

        {/* Header - Compact */}
        <div className="border-b border-brand-border pb-5 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-electric shadow-2xs">
            <Layers className="h-3 w-3" />
            <span>Cross-Sectoral Intelligence</span>
          </div>

          <h1 className="mt-2 font-editorial text-2xl sm:text-4xl font-bold text-brand-midnight tracking-tight">
            AI Transforming MENA Industries
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-slate max-w-3xl leading-relaxed">
            In-depth strategic evaluations detailing how machine learning, sovereign Arabic foundation models, autonomous agents, and industrial robotics are modernizing critical economic sectors in the Middle East & North Africa.
          </p>
        </div>

        {/* 8 Industries Grid - Compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES_DATA.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </div>
    </div>
  );
}
