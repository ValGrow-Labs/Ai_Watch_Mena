import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES_DATA } from "@/data/industries";
import { ARTICLES_DATA } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import {
  Layers,
  CheckCircle2,
  TrendingUp,
  ArrowLeft,
  ChevronRight,
  Shield,
  Lightbulb,
  AlertCircle,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return INDUSTRIES_DATA.map((i) => ({
    slug: i.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const industry = INDUSTRIES_DATA.find((i) => i.slug === params.slug);
  if (!industry) return { title: "Industry Sector Not Found | AI Watch MENA" };

  return {
    title: `${industry.title} in MENA: AI Adoption & Trends | AI Watch MENA`,
    description: industry.fullOverview,
    alternates: {
      canonical: `https://aiwatchmena.com/industry/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.title} AI Transformation in MENA | AI Watch MENA`,
      description: industry.fullOverview,
      url: `https://aiwatchmena.com/industry/${industry.slug}`,
      siteName: "AI WATCH MENA",
    },
  };
}

export default function IndustryDetailPage({ params }: PageProps) {
  const industry = INDUSTRIES_DATA.find((i) => i.slug === params.slug);

  if (!industry) {
    notFound();
  }

  // Related news
  const industryNews = ARTICLES_DATA.filter(
    (a) => a.industry === industry.title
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
            <Link href="/industry" className="hover:text-brand-electric transition-colors">
              Industry Spotlight
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-brand-midnight">{industry.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Header - Tightened spacing */}
      <section className="bg-brand-midnight text-white py-8 sm:py-12">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-brand-brightBlue mb-2">
                <Layers className="h-3 w-3" />
                <span>Sector Intelligence Dossier</span>
              </div>
              <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight">
                {industry.title}
              </h1>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                {industry.arabicTitle}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {industry.shortDescription}
              </p>
            </div>

            {industry.marketSizeProjection && (
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center shrink-0">
                <span className="text-[10px] font-mono uppercase text-brand-brightBlue block">
                  Regional Economic Outlook
                </span>
                <div className="text-lg sm:text-xl font-black text-white mt-0.5">
                  {industry.marketSizeProjection}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overview Card */}
            <section aria-labelledby="overview-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <h2 id="overview-heading" className="font-editorial text-xl font-bold text-brand-midnight border-b border-brand-border pb-2.5">
                Sector Overview
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-brand-darkText leading-relaxed">
                {industry.fullOverview}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
                {industry.regionalTransformation}
              </p>
            </section>

            {/* Key Real-World Deployments */}
            <section aria-labelledby="usecases-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <h2 id="usecases-heading" className="font-editorial text-xl font-bold text-brand-midnight mb-4">
                Leading Real-World AI Deployments
              </h2>
              <div className="space-y-4">
                {industry.keyUseCases.map((uc, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-brand-border bg-brand-lightBg p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-brand-electric mb-1">
                      <span>Deployment Pattern #{idx + 1}</span>
                      <span className="text-brand-slate font-medium text-[11px]">Verified Deployment</span>
                    </div>
                    <h3 className="font-editorial text-base font-bold text-brand-midnight">
                      {uc.title}
                    </h3>
                    <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                      {uc.description}
                    </p>
                    <div className="mt-2.5 rounded bg-white p-2.5 border border-brand-border text-xs">
                      <strong className="text-brand-midnight">Regional Example:</strong>{" "}
                      <span className="text-brand-darkText">{uc.regionalExample}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Related News Dispatches */}
            {industryNews.length > 0 && (
              <section aria-labelledby="related-news-heading">
                <div className="flex items-center justify-between mb-4">
                  <h2 id="related-news-heading" className="font-editorial text-xl font-bold text-brand-midnight">
                    Dispatches in {industry.title}
                  </h2>
                  <Link href="/news" className="text-xs font-bold text-brand-electric hover:underline">
                    View All News
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {industryNews.map((article) => (
                    <ArticleCard key={article.id} article={article} variant="standard" />
                  ))}
                </div>
              </section>
            )}

            {/* Bottlenecks and Horizon Outlook */}
            <section aria-labelledby="challenges-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 mb-1.5">
                <AlertCircle className="h-4 w-4" />
                <span>Sectoral Bottlenecks & Horizon Outlook</span>
              </div>
              <h2 id="challenges-heading" className="font-editorial text-lg font-bold text-brand-midnight">
                Challenges & Strategic Horizon
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-brand-darkText leading-relaxed">
                {industry.challengesAndOutlook}
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            {/* Leading National Initiatives */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2.5">
                Flagship Regional Initiatives
              </h3>
              <div className="space-y-2">
                {industry.leadingInitiatives.map((init, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-brand-darkText">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-electric mt-0.5" />
                    <span className="font-medium">{init}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Industries Navigation */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-2.5">
                All 8 Industry Verticals
              </h3>
              <div className="space-y-1">
                {INDUSTRIES_DATA.filter((i) => i.id !== industry.id).map((other) => (
                  <Link
                    key={other.id}
                    href={`/industry/${other.slug}`}
                    className="flex items-center justify-between rounded-lg p-2 text-xs font-semibold text-brand-darkText hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
                  >
                    <span>{other.title}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-brand-slate" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-brand-border bg-slate-50 p-4 text-xs text-brand-slate leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold text-brand-midnight mb-1">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                <span>Sectoral Methodology</span>
              </div>
              Evaluations synthesize data from corporate annual filings, patent publications, enterprise procurement tenders, and ministerial pilot disclosures.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
