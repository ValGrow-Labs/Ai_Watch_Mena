import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRIES_DATA } from "@/data/countries";
import { INVESTMENT_DEALS_DATA } from "@/data/investments";
import { getAllNewsArticles, toCardArticle } from "@/lib/news";
import ArticleCard from "@/components/ArticleCard";
import InvestmentCard from "@/components/InvestmentCard";
import {
  Globe,
  Landmark,
  Cpu,
  Building,
  CheckCircle2,
  TrendingUp,
  ArrowLeft,
  ChevronRight,
  Shield,
  Lightbulb,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return COUNTRIES_DATA.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const country = COUNTRIES_DATA.find((c) => c.slug === params.slug);
  if (!country) return { title: "Country Profile Not Found | AI Watch MENA" };

  return {
    title: `${country.name} AI Strategy, Policies & News | AI Watch MENA`,
    description: country.overview,
    alternates: {
      canonical: `https://aiwatchmena.com/countries/${country.slug}`,
    },
    openGraph: {
      title: `${country.name} AI Strategy & Ecosystem | AI Watch MENA`,
      description: country.overview,
      url: `https://aiwatchmena.com/countries/${country.slug}`,
      siteName: "AI WATCH MENA",
    },
  };
}

// Central CMS articles about this country join its news; regenerate at most every 60 s.
export const revalidate = 60;

export default async function CountryDetailPage({ params }: PageProps) {
  const country = COUNTRIES_DATA.find((c) => c.slug === params.slug);

  if (!country) {
    notFound();
  }

  // Country-specific news (the site's articles plus Central CMS articles, newest first)
  const countryNews = (await getAllNewsArticles())
    .filter((a) => a.country === country.name)
    .map(toCardArticle);

  // Country-specific investments
  const countryInvestments = INVESTMENT_DEALS_DATA.filter(
    (d) => d.country === country.name
  );

  return (
    <div className="min-h-screen bg-brand-lightBg pb-16">
      {/* Breadcrumb Header - Tight */}
      <div className="border-b border-brand-border bg-white py-3">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate">
            <Link href="/" className="hover:text-brand-electric transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/countries" className="hover:text-brand-electric transition-colors">
              Country Watch
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-brand-midnight">{country.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Header - Tightened spacing */}
      <section className="bg-brand-midnight text-white py-8 sm:py-12">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">{country.flagCode}</span>
                <div>
                  <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    {country.name}
                  </h1>
                  <p className="text-xs text-brand-brightBlue font-medium mt-0.5">
                    {country.arabicName} • Capital: {country.capital}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {country.heroTagline}
              </p>
            </div>

            {/* Quick Country Stats */}
            <div className="grid grid-cols-2 gap-2.5 shrink-0">
              {country.stats.map((s, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="text-lg sm:text-xl font-black text-brand-brightBlue">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Dossier Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overview Card */}
            <section aria-labelledby="overview-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <h2 id="overview-heading" className="font-editorial text-xl font-bold text-brand-midnight border-b border-brand-border pb-2.5">
                Overview & Regional Position
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-brand-darkText leading-relaxed">
                {country.overview}
              </p>
            </section>

            {/* National AI Strategy Blueprint */}
            <section aria-labelledby="strategy-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <Landmark className="h-4 w-4" />
                <span>Statutory Policy Framework</span>
              </div>
              <h2 id="strategy-heading" className="mt-1.5 font-editorial text-xl sm:text-2xl font-bold text-brand-midnight">
                {country.nationalStrategy.title}
              </h2>
              <p className="mt-0.5 text-xs text-brand-slate">
                Governing Authority: <strong className="text-brand-darkText">{country.nationalStrategy.leadAgency}</strong> ({country.nationalStrategy.yearLaunched})
              </p>

              <div className="mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                  Key Strategic Mandates
                </h3>
                <div className="space-y-2">
                  {country.nationalStrategy.primaryGoals.map((goal, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-brand-darkText">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                      <span className="leading-relaxed">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Key Government & Sovereign Initiatives */}
            <section aria-labelledby="initiatives-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <Cpu className="h-4 w-4" />
                <span>Verified Programs & Compute Nodes</span>
              </div>
              <h2 id="initiatives-heading" className="mt-1.5 font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-4">
                Key Initiatives & Sovereign Deployments
              </h2>

              <div className="space-y-3">
                {country.keyInitiatives.map((init, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-brand-border p-3.5 hover:border-brand-electric/50 transition-colors bg-slate-50/50"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="font-editorial text-base font-bold text-brand-midnight">
                        {init.title}
                      </h3>
                      <span className="rounded bg-brand-softBlue px-2 py-0.5 text-xs font-bold text-brand-electric shrink-0">
                        {init.organization}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                      {init.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Latest News from this country */}
            <section aria-labelledby="news-heading">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 id="news-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight">
                    Latest Dispatches: {country.name}
                  </h2>
                  <p className="text-xs text-brand-slate">
                    Verified reporting and infrastructure updates
                  </p>
                </div>
                <Link
                  href="/news"
                  className="text-xs font-bold text-brand-electric hover:underline"
                >
                  View All News
                </Link>
              </div>

              {countryNews.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {countryNews.map((article) => (
                    <ArticleCard key={article.id} article={article} variant="standard" />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-brand-border bg-white p-6 text-center text-xs text-brand-slate">
                  Continuous reporting for {country.name} is aggregated in our regional news desk.
                </div>
              )}
            </section>

            {/* Investment Updates for this country */}
            {countryInvestments.length > 0 && (
              <section aria-labelledby="investments-heading">
                <h2 id="investments-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-3">
                  Verified Venture & Sovereign Deals
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {countryInvestments.map((deal) => (
                    <InvestmentCard key={deal.id} deal={deal} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            {/* Top Academic & Research Institutions */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric mb-2">
                <Building className="h-4 w-4" />
                <span>Premier Research Hubs</span>
              </div>
              <h3 className="font-editorial text-base font-bold text-brand-midnight mb-3">
                Academic & Technology Centers
              </h3>
              <div className="space-y-2.5">
                {country.topInstitutions.map((inst, idx) => (
                  <div key={idx} className="rounded-lg border border-brand-border p-2.5">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-xs text-brand-midnight">{inst.name}</div>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-600">
                        {inst.type}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-brand-slate leading-relaxed">
                      {inst.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority Verticals */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                Priority AI Sectors
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {country.featuredSectors.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-lg bg-brand-softBlue px-2.5 py-1 text-xs font-semibold text-brand-electric"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Other Countries Selector */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                Other Monitored Nations
              </h3>
              <div className="space-y-1">
                {COUNTRIES_DATA.filter((c) => c.id !== country.id).map((other) => (
                  <Link
                    key={other.id}
                    href={`/countries/${other.slug}`}
                    className="flex items-center justify-between rounded-lg p-2 text-xs font-semibold text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
                  >
                    <span>{other.name} ({other.flagCode})</span>
                    <ChevronRight className="h-3.5 w-3.5 text-brand-slate" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Editorial Standard Notice */}
            <div className="rounded-xl border border-brand-border bg-slate-50 p-4 text-xs text-brand-slate leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold text-brand-midnight mb-1">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                <span>Verified Intelligence Guarantee</span>
              </div>
              Strategy directives and program budgets are compiled from national gazettes, ministerial releases, and audited sovereign statements.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
