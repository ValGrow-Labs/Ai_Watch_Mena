import React from "react";
import Link from "next/link";
import { ARTICLES_DATA } from "@/data/articles";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import { INDUSTRIES_DATA } from "@/data/industries";
import { INVESTMENT_DEALS_DATA } from "@/data/investments";
import ArticleCard from "@/components/ArticleCard";
import ResearchCard from "@/components/ResearchCard";
import IndustryCard from "@/components/IndustryCard";
import InvestmentCard from "@/components/InvestmentCard";
import MenaInteractiveMap from "@/components/MenaInteractiveMap";
import LatestNewsSection from "@/components/LatestNewsSection";
import NewsletterSection from "@/components/NewsletterSection";
import { getAllNewsArticles, toCardArticle } from "@/lib/news";
import {
  ArrowRight,
  TrendingUp,
  Globe,
  FileText,
  Shield,
  Layers,
  Sparkles,
  ChevronRight,
  Clock,
  Compass,
  Lightbulb,
} from "lucide-react";

// Central CMS articles join "Latest AI Developments"; regenerate at most every 60 s.
export const revalidate = 60;

export default async function HomePage() {
  // Top Stories: 1 large featured article + 3 smaller cards
  const heroFeaturedArticle = ARTICLES_DATA[0]; // Saudi $40B Fund
  const topStoriesList = ARTICLES_DATA.slice(1, 4); // Falcon 3, Qatar Fanar, Stargate G42
  // Latest AI Developments: the site's articles plus Central CMS articles, newest first
  const latestArticles = (await getAllNewsArticles()).map(toCardArticle);

  return (
    <div className="flex flex-col min-h-screen">
      {/* =========================================================================
          SECTION 1 — HERO SECTION
          Tightened padding, crisp layout, accessible humanized copy
          ========================================================================= */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-brand-midnight text-white pt-8 pb-12 sm:pt-12 sm:pb-16"
      >
        {/* Subtle grid background & glowing ambient light */}
        <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-electric/15 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-brightBlue/30 bg-brand-electric/15 px-3 py-1 text-xs font-semibold text-brand-brightBlue">
                <span className="flex h-2 w-2 rounded-full bg-brand-brightBlue animate-ping" />
                <span>Tracking Artificial Intelligence Across the Middle East</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15]"
              >
                Tracking the Future of AI Across MENA.
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Your trusted source for artificial intelligence news, research, investment insights, and technology developments across the Middle East and North Africa.
              </p>

              {/* Welcoming explainer for new visitors */}
              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm max-w-xl">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-brightBlue">
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>Welcome to AI Watch MENA</span>
                </div>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  We translate complex government decrees, compute investments, and machine learning research into plain-language journalism anyone can understand.
                </p>
              </div>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-electric px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-brand-brightBlue transition-all"
                >
                  <span>Explore Latest News</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-xs sm:text-sm font-bold text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all"
                >
                  <FileText className="h-4 w-4 text-brand-brightBlue" />
                  <span>Discover AI Research</span>
                </Link>
              </div>

              {/* Regional Coverage Metrics - Clean and Compact */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">8 Nations</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Sovereign Strategies</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-brand-brightBlue">$40B+</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Compute Funds</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">Open Source</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Arabic LLMs</div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Compact, High-Density Radar Snapshot */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-200">
                      REGIONAL RADAR
                    </span>
                  </div>
                  <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-brand-brightBlue">
                    VERIFIED
                  </span>
                </div>

                {/* Lead Headline Card inside Hero */}
                <div className="mt-4">
                  <span className="rounded bg-brand-electric/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-brightBlue">
                    Infrastructure Milestone
                  </span>

                  <Link href={`/news/${heroFeaturedArticle.slug}`} className="mt-2 block group">
                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-white group-hover:text-brand-brightBlue transition-colors leading-snug">
                      {heroFeaturedArticle.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {heroFeaturedArticle.excerpt}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-2.5">
                    <span>{heroFeaturedArticle.country}</span>
                    <Link
                      href={`/news/${heroFeaturedArticle.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-brand-brightBlue hover:underline"
                    >
                      <span>Read Story</span>
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                {/* Sub-node Radar Matrix */}
                <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    Monitored Capital Hubs
                  </div>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-xs">
                    <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-slate-200">
                      <span>Riyadh (SDAIA)</span>
                      <span className="text-emerald-400 font-mono text-[10px]">ACTIVE</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-slate-200">
                      <span>Abu Dhabi (TII)</span>
                      <span className="text-emerald-400 font-mono text-[10px]">ACTIVE</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-slate-200">
                      <span>Doha (QCRI)</span>
                      <span className="text-emerald-400 font-mono text-[10px]">ACTIVE</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-slate-200">
                      <span>Cairo (AIC)</span>
                      <span className="text-emerald-400 font-mono text-[10px]">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — TOP STORIES
          Tightened padding, balanced card proportions
          ========================================================================= */}
      <section aria-labelledby="top-stories-heading" className="py-10 sm:py-14 bg-white">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="h-4 w-1 bg-brand-electric rounded-full" />
              <h2 id="top-stories-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight">
                Top Stories
              </h2>
            </div>
            <Link
              href="/news"
              className="text-xs font-bold text-brand-electric hover:underline flex items-center gap-1"
            >
              <span>View All News</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 1 Large Featured Article */}
            <div className="lg:col-span-7">
              <article className="group flex flex-col justify-between h-full rounded-xl border border-brand-border bg-white overflow-hidden shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200">
                <Link
                  href={`/news/${heroFeaturedArticle.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroFeaturedArticle.imageUrl}
                    alt={heroFeaturedArticle.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded bg-brand-midnight/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Featured Story
                    </span>
                    <span className="rounded bg-brand-electric px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {heroFeaturedArticle.country}
                    </span>
                  </div>
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-brand-slate mb-2">
                      <span className="font-bold text-brand-electric uppercase tracking-wider">
                        {heroFeaturedArticle.category}
                      </span>
                      <span>•</span>
                      <span>{heroFeaturedArticle.publishDate}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {heroFeaturedArticle.readTime}
                      </span>
                    </div>

                    <Link href={`/news/${heroFeaturedArticle.slug}`}>
                      <h3 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug">
                        {heroFeaturedArticle.title}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
                      {heroFeaturedArticle.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-brand-border pt-3.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-brand-darkText">
                      By {heroFeaturedArticle.author.name}
                    </span>
                    <Link
                      href={`/news/${heroFeaturedArticle.slug}`}
                      className="inline-flex items-center gap-1 font-bold text-brand-electric hover:underline"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>

            {/* 3 Smaller News Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {topStoriesList.map((story) => (
                <article
                  key={story.id}
                  className="group flex flex-col sm:flex-row gap-3.5 rounded-xl border border-brand-border bg-white p-3.5 shadow-subtle hover:shadow-card hover:border-brand-electric/40 transition-all"
                >
                  <Link
                    href={`/news/${story.slug}`}
                    className="relative h-28 sm:h-auto sm:w-32 shrink-0 overflow-hidden rounded-lg bg-slate-100"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={story.imageUrl}
                      alt={story.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-1.5 left-1.5 rounded bg-brand-midnight/90 px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                      {story.country}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-brand-slate">
                        <span className="font-bold text-brand-electric">{story.category}</span>
                        <span>•</span>
                        <span>{story.readTime}</span>
                      </div>

                      <Link href={`/news/${story.slug}`} className="mt-1 block">
                        <h3 className="font-editorial text-sm font-bold text-brand-midnight group-hover:text-brand-electric transition-colors line-clamp-2 leading-snug">
                          {story.title}
                        </h3>
                      </Link>

                      <p className="mt-1 text-[11px] text-brand-slate line-clamp-2 leading-relaxed">
                        {story.excerpt}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] border-t border-brand-border/60 pt-2 text-brand-slate">
                      <span>{story.publishDate}</span>
                      <Link
                        href={`/news/${story.slug}`}
                        className="font-semibold text-brand-electric hover:underline flex items-center gap-0.5"
                      >
                        <span>Read</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — LATEST AI DEVELOPMENTS
          Clean editorial grid with category filters
          ========================================================================= */}
      <LatestNewsSection articles={latestArticles} />

      {/* =========================================================================
          SECTION 4 — MENA COUNTRY WATCH
          Interactive-looking regional map section featuring 8 countries
          ========================================================================= */}
      <section aria-labelledby="country-watch-heading" className="py-10 sm:py-14 bg-white border-t border-brand-border">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <Globe className="h-4 w-4" />
                <span>Geographic Intelligence</span>
              </div>
              <h2 id="country-watch-heading" className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight">
                AI Across the MENA Region
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate max-w-2xl">
                Dedicated national dossiers tracking AI initiatives, sovereign data policies, government compute allocations, and research centers across 8 key Middle East & North Africa economies.
              </p>
            </div>

            <Link
              href="/countries"
              className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand-electric hover:underline shrink-0"
            >
              <span>Explore All 8 Country Dossiers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Interactive Map Component */}
          <MenaInteractiveMap />
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — AI RESEARCH & INSIGHTS
          Premium research section featuring whitepapers & benchmark studies
          ========================================================================= */}
      <section aria-labelledby="research-heading" className="py-10 sm:py-14 bg-brand-lightBg border-t border-brand-border">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <FileText className="h-4 w-4" />
                <span>Peer-Reviewed Intelligence & Market Briefings</span>
              </div>
              <h2 id="research-heading" className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight">
                Research That Matters
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate max-w-2xl">
                In-depth empirical research on Arabic foundation models, compute economics, sovereign cloud legislation, and regional venture flows.
              </p>
            </div>

            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand-electric hover:underline shrink-0"
            >
              <span>Browse Research Library</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Featured Large Research Card */}
          <div className="mb-6">
            <ResearchCard report={RESEARCH_REPORTS_DATA[0]} featured={true} />
          </div>

          {/* 3 Secondary Research Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {RESEARCH_REPORTS_DATA.slice(1, 4).map((report) => (
              <ResearchCard key={report.id} report={report} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 — INDUSTRY SPOTLIGHT
          8 Industry transformation cards across MENA
          ========================================================================= */}
      <section aria-labelledby="industry-spotlight-heading" className="py-10 sm:py-14 bg-white border-t border-brand-border">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <Layers className="h-4 w-4" />
                <span>Sectoral Impact</span>
              </div>
              <h2 id="industry-spotlight-heading" className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight">
                AI Transforming Industries
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate max-w-2xl">
                How machine learning, computer vision, and autonomous agents are revolutionizing critical economic pillars across the Arabian Gulf and North Africa.
              </p>
            </div>

            <Link
              href="/industry"
              className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand-electric hover:underline shrink-0"
            >
              <span>View All 8 Industry Overviews</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 8 Industry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_DATA.map((ind) => (
              <IndustryCard key={ind.id} industry={ind} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 — AI BUSINESS & INVESTMENT
          Financial-news-style cards showing VC deals & partnerships
          ========================================================================= */}
      <section aria-labelledby="economy-heading" className="py-10 sm:py-14 bg-brand-lightBg border-t border-brand-border">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
                <TrendingUp className="h-4 w-4" />
                <span>Venture Capital & Corporate Expansion</span>
              </div>
              <h2 id="economy-heading" className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight">
                Following the AI Economy
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate max-w-2xl">
                Verified sovereign allocations, cross-border corporate partnerships, and venture capital rounds driving the regional artificial intelligence ecosystem.
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-brand-slate font-medium">
              <Shield className="h-4 w-4 text-emerald-600" />
              <span>Strictly audited against verified institutional filings</span>
            </div>
          </div>

          {/* Investment Deals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INVESTMENT_DEALS_DATA.map((deal) => (
              <InvestmentCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8 — NEWSLETTER SUBSCRIPTION
          Tightened padding & friendly copy
          ========================================================================= */}
      <NewsletterSection />
    </div>
  );
}
