import React from "react";
import Link from "next/link";
import { INDUSTRIES_DATA } from "@/data/industries";
import IndustryCard from "@/components/IndustryCard";
import {
  Layers,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Activity,
  DollarSign,
  Building2,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Transforming MENA Industries | Sectoral Analysis",
  description:
    "Examine how artificial intelligence is disrupting healthcare, fintech, energy, smart cities, education, logistics, governance, and manufacturing across the Middle East.",
};

export default function IndustryHubPage() {
  return (
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Industry Spotlight</span>
        </nav>

        {/* Header */}
        <div className="border-b border-brand-border pb-8 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-semibold text-brand-electric shadow-2xs">
            <Layers className="h-3.5 w-3.5" />
            <span>Cross-Sectoral Intelligence</span>
          </div>

          <h1 className="mt-3 font-editorial text-3xl sm:text-5xl font-bold text-brand-midnight tracking-tight">
            AI Transforming MENA Industries
          </h1>

          <p className="mt-3 text-base text-brand-slate max-w-3xl leading-relaxed">
            In-depth strategic evaluations detailing how machine learning, sovereign foundation models, autonomous agents, and industrial robotics are deployed across key macroeconomic verticals in the Middle East & North Africa.
          </p>
        </div>

        {/* 8 Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_DATA.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </div>
    </div>
  );
}
