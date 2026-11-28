import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import ResearchCard from "@/components/ResearchCard";
import {
  FileText,
  Calendar,
  Clock,
  Download,
  AlertTriangle,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Building,
  Lightbulb,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return RESEARCH_REPORTS_DATA.map((r) => ({
    slug: r.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const report = RESEARCH_REPORTS_DATA.find((r) => r.slug === params.slug);
  if (!report) return { title: "Report Not Found | AI Watch MENA" };

  return {
    title: `${report.title} | AI Watch MENA Research`,
    description: report.summary,
    alternates: {
      canonical: `https://aiwatchmena.com/research/${report.slug}`,
    },
    openGraph: {
      title: report.title,
      description: report.summary,
      url: `https://aiwatchmena.com/research/${report.slug}`,
      siteName: "AI WATCH MENA",
      images: [{ url: report.coverImage }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: report.title,
      description: report.summary,
      images: [report.coverImage],
    },
  };
}

export default function ResearchReportDetailPage({ params }: PageProps) {
  const report = RESEARCH_REPORTS_DATA.find((r) => r.slug === params.slug);

  if (!report) {
    notFound();
  }

  const relatedReports = RESEARCH_REPORTS_DATA.filter((r) => r.id !== report.id).slice(0, 3);

  // JSON-LD Schema for Research Report
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Report",
    headline: report.title,
    description: report.summary,
    image: [report.coverImage],
    datePublished: report.publishDate,
    author: {
      "@type": "Organization",
      name: report.leadAuthor,
    },
    publisher: {
      "@type": "Organization",
      name: "AI WATCH MENA Intelligence Unit",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://aiwatchmena.com/research/${report.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-brand-lightBg pb-16">
        {/* Breadcrumb Header - Tight */}
        <div className="border-b border-brand-border bg-white py-3">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate">
              <Link href="/" className="hover:text-brand-electric transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/research" className="hover:text-brand-electric transition-colors">
                Research & Insights
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-semibold text-brand-midnight truncate max-w-xs">
                {report.category}
              </span>
            </nav>
          </div>
        </div>

        <div className="w-full max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8">
          {/* Demonstration Notice */}
          <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <div>
              <strong className="font-semibold text-amber-950">
                Demonstration Intelligence Briefing:
              </strong>{" "}
              Synthesized by the AI Watch MENA Intelligence Unit from published benchmarks and institutional roadmaps.
            </div>
          </div>

          {/* Category Pill & Metrics */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded bg-brand-electric px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
              {report.category}
            </span>
            <span className="rounded bg-brand-midnight px-2.5 py-0.5 text-xs font-semibold text-slate-200">
              {report.pages} Pages
            </span>
            <span className="rounded bg-white border border-brand-border px-2.5 py-0.5 text-xs font-medium text-brand-slate">
              {report.readTime}
            </span>
          </div>

          {/* Single H1 for SEO */}
          <h1 className="font-editorial text-2xl sm:text-4xl font-extrabold text-brand-midnight leading-tight tracking-tight">
            {report.title}
          </h1>

          {/* Meta Byline */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-brand-slate border-b border-brand-border pb-4">
            <span className="flex items-center gap-1.5 font-medium text-brand-darkText">
              <Calendar className="h-3.5 w-3.5 text-brand-electric" />
              Published: {report.publishDate}
            </span>
            <span>•</span>
            <span>Lead: {report.leadAuthor}</span>
          </div>

          {/* Cover Visual with explicit aspect ratio */}
          <div className="my-6 overflow-hidden rounded-xl border border-brand-border bg-slate-900 shadow-subtle">
            <div className="relative aspect-[16/9] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={report.coverImage}
                alt={report.title}
                className="h-full w-full object-cover opacity-90"
              />
            </div>
          </div>

          {/* Plain-Language Summary Box for New Users */}
          <aside aria-label="Quick Summary" className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5 mb-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-900">
              <Lightbulb className="h-4 w-4 text-brand-electric shrink-0" />
              <span>Plain-Language Summary: Why This Report Matters</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-blue-950 leading-relaxed">
              {report.summary}
            </p>
          </aside>

          {/* Executive Summary */}
          <section aria-labelledby="exec-summary-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle mb-6">
            <h2 id="exec-summary-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight border-b border-brand-border pb-2.5">
              Executive Summary
            </h2>
            <div className="mt-3.5 space-y-2.5">
              {report.executiveSummary.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-electric" />
                  <p className="text-xs sm:text-sm text-brand-darkText leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Findings Metrics Grid */}
          <section aria-labelledby="key-findings-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle mb-6">
            <h2 id="key-findings-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight border-b border-brand-border pb-2.5">
              Key Empirical Findings & Benchmarks
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {report.keyFindings.map((kf, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-brand-border bg-brand-lightBg p-4"
                >
                  <div className="text-2xl font-black text-brand-electric">{kf.stat}</div>
                  <div className="text-xs font-bold text-brand-midnight mt-0.5">
                    {kf.label}
                  </div>
                  <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                    {kf.context}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Methodology */}
          <section aria-labelledby="methodology-heading" className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle mb-6">
            <h2 id="methodology-heading" className="font-editorial text-lg font-bold text-brand-midnight">
              Methodology & Data Provenance
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-brand-darkText leading-relaxed">
              {report.methodology}
            </p>
          </section>

          {/* Direct Download Action Box */}
          <aside aria-label="Download Report" className="rounded-xl border border-brand-electric/40 bg-brand-midnight text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-brightBlue">
                <Download className="h-4 w-4" />
                <span>Executive Briefing Document</span>
              </div>
              <h3 className="mt-1 font-editorial text-lg font-bold text-white">
                Download Complete {report.pages}-Page Research Dossier
              </h3>
              <p className="mt-0.5 text-xs text-slate-300">
                Prepared by AI Watch MENA Intelligence Unit.
              </p>
            </div>

            <a
              href={`data:text/plain;charset=utf-8,${encodeURIComponent(`AI WATCH MENA RESEARCH BRIEFING\n\nTitle: ${report.title}\nCategory: ${report.category}\nDate: ${report.publishDate}\nAuthor: ${report.leadAuthor}\n\nEXECUTIVE SUMMARY:\n${report.executiveSummary.join("\n\n")}\n\nKEY METRICS:\n${report.keyFindings.map(k => `${k.stat} - ${k.label}: ${k.context}`).join("\n")}\n\nMETHODOLOGY:\n${report.methodology}\n\nVisit aiwatchmena.com for ongoing updates.`)}`}
              download={report.downloadFilename.replace(".pdf", "-Briefing.txt")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-electric px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors shrink-0 shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Briefing (.txt)</span>
            </a>
          </aside>

          {/* Navigation Back */}
          <div className="mt-6">
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-electric hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to All Research Briefings</span>
            </Link>
          </div>

          {/* Related Reports */}
          {relatedReports.length > 0 && (
            <section aria-labelledby="related-reports-heading" className="mt-12 border-t border-brand-border pt-8">
              <h2 id="related-reports-heading" className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-4">
                More Research From AI Watch MENA
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedReports.map((rel) => (
                  <ResearchCard key={rel.id} report={rel} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
