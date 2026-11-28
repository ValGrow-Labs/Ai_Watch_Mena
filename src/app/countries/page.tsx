import React from "react";
import Link from "next/link";
import { COUNTRIES_DATA } from "@/data/countries";
import MenaInteractiveMap from "@/components/MenaInteractiveMap";
import {
  Globe,
  Landmark,
  Cpu,
  Building,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MENA Country AI Watch | National Strategies & Initiatives",
  description:
    "Comprehensive country dossiers tracking artificial intelligence strategies, sovereign compute funds, and research hubs across Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, and Jordan.",
  alternates: {
    canonical: "https://aiwatchmena.com/countries",
  },
};

export default function CountriesHubPage() {
  return (
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Country Watch</span>
        </nav>

        {/* Header - Compact */}
        <div className="border-b border-brand-border pb-5 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-electric shadow-2xs">
            <Globe className="h-3 w-3" />
            <span>Sovereign AI Radar</span>
          </div>

          <h1 className="mt-2 font-editorial text-2xl sm:text-4xl font-bold text-brand-midnight tracking-tight">
            MENA Country AI Watch
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-slate max-w-3xl leading-relaxed">
            National intelligence dossiers profiling AI strategies, ministerial lead agencies, sovereign investment funds, and top research faculties across 8 nations shaping the regional technology landscape.
          </p>
        </div>

        {/* Interactive Regional Radar Map */}
        <div className="mb-8">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-slate mb-3">
            Interactive Regional Compute Radar
          </h2>
          <MenaInteractiveMap />
        </div>

        {/* 8 Country Cards Grid */}
        <div className="mb-8">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-4">
            All 8 Monitored National Profiles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COUNTRIES_DATA.map((country) => (
              <div
                key={country.id}
                className="group flex flex-col justify-between rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200"
              >
                <div>
                  {/* Top Flag & Title */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold">{country.flagCode}</span>
                        <h3 className="font-editorial text-xl font-bold text-brand-midnight group-hover:text-brand-electric transition-colors">
                          {country.name}
                        </h3>
                      </div>
                      <p className="text-xs text-brand-slate mt-0.5">
                        {country.arabicName} • Capital: {country.capital}
                      </p>
                    </div>

                    <Link
                      href={`/countries/${country.slug}`}
                      className="rounded-full bg-brand-softBlue p-1.5 text-brand-electric group-hover:bg-brand-electric group-hover:text-white transition-colors"
                      aria-label={`View ${country.name} dossier`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Hero Tagline */}
                  <div className="mt-3 rounded-lg bg-brand-lightBg px-3 py-1.5 text-xs font-semibold text-brand-electric border border-brand-border/60">
                    {country.heroTagline}
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {country.overview}
                  </p>

                  {/* Strategy Snippet */}
                  <div className="mt-3.5 border-t border-brand-border pt-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand-midnight">
                      <Landmark className="h-3.5 w-3.5 text-brand-electric" />
                      <span>{country.nationalStrategy.title}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-brand-slate">
                      Lead Agency: {country.nationalStrategy.leadAgency}
                    </p>
                  </div>

                  {/* Stats Grid */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-brand-border pt-3">
                    {country.stats.slice(0, 2).map((s, idx) => (
                      <div key={idx} className="rounded-lg bg-slate-50 p-2">
                        <div className="text-base font-black text-brand-midnight">{s.value}</div>
                        <div className="text-[10px] text-brand-slate mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-4 border-t border-brand-border pt-3 flex items-center justify-between">
                  <span className="text-xs text-brand-slate">
                    {country.keyInitiatives.length} Key Initiatives Documented
                  </span>
                  <Link
                    href={`/countries/${country.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-electric hover:underline"
                  >
                    <span>Inspect Full Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
