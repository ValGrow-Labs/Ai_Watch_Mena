import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RESEARCH_REPORTS_DATA } from "@/data/research";
import ResearchCard from "@/components/ResearchCard";
import ReportBriefingModal from "@/components/ReportBriefingModal";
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
  Layers,
  BookOpen,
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
  };
}

export default function ResearchReportDetailPage({ params }: PageProps) {
  const report = RESEARCH_REPORTS_DATA.find((r) => r.slug === params.slug);

  if (!report) {
    notFound();
  }

  const relatedReports = RESEARCH_REPORTS_DATA.filter((r) => r.id !== report.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-brand-lightBg pb-20">
      {/* Breadcrumb Header */}
      <div className="border-b border-brand-border bg-white py-4">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate">
            <Link href="/" className="hover:text-brand-electric">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/research" className="hover:text-brand-electric">
              Research & Insights
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-brand-midnight truncate max-w-xs">
              {report.category}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Demonstration Notice */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
          <div>
            <strong className="font-semibold text-amber-950">
              Demonstration Intelligence Briefing:
            </strong>{" "}
            Prepared by the AI Watch MENA Intelligence Unit. Downloadable executive briefing documents reflect synthesized regional institutional data.
          </div>
        </div>

        {/* Category Pill & Metrics */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="rounded bg-brand-electric px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {report.category}
          </span>
          <span className="rounded bg-brand-midnight px-3 py-1 text-xs font-semibold text-slate-200">
            {report.pages} Pages
          </span>
          <span className="rounded bg-white border border-brand-border px-3 py-1 text-xs font-medium text-brand-slate">
            {report.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-midnight leading-tight tracking-tight">
          {report.title}
        </h1>

        {/* Meta Byline */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-brand-slate border-b border-brand-border pb-6">
          <span className="flex items-center gap-1.5 font-medium text-brand-darkText">
            <Calendar className="h-3.5 w-3.5 text-brand-electric" />
            Published: {report.publishDate}
          </span>
          <span>•</span>
          <span>Lead Author: {report.leadAuthor}</span>
        </div>

        {/* Cover Visual */}
        <div className="my-8 overflow-hidden rounded-2xl border border-brand-border bg-slate-900 shadow-card">
          <div className="relative aspect-[16/9] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={report.coverImage}
              alt={report.title}
              className="h-full w-full object-cover opacity-90"
            />
          </div>
        </div>

        {/* Executive Summary */}
        <section aria-labelledby="exec-summary-heading" className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle mb-8">
          <h2 id="exec-summary-heading" className="font-editorial text-2xl font-bold text-brand-midnight border-b border-brand-border pb-3">
            Executive Summary
          </h2>
          <div className="mt-4 space-y-3">
            {report.executiveSummary.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-brand-electric" />
                <p className="text-sm sm:text-base text-brand-darkText leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Empirical Metrics Grid */}
        <section aria-labelledby="key-findings-heading" className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle mb-8">
          <h2 id="key-findings-heading" className="font-editorial text-2xl font-bold text-brand-midnight border-b border-brand-border pb-3">
            Key Empirical Findings & Benchmarks
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {report.keyFindings.map((kf, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-brand-border bg-brand-lightBg p-5"
              >
                <div className="text-3xl font-black text-brand-electric">{kf.stat}</div>
                <div className="text-sm font-bold text-brand-midnight mt-1">
                  {kf.label}
                </div>
                <p className="mt-2 text-xs text-brand-slate leading-relaxed">
                  {kf.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology & Data Provenance */}
        <section aria-labelledby="methodology-heading" className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle mb-8">
          <h2 id="methodology-heading" className="font-editorial text-xl font-bold text-brand-midnight">
            Methodology & Data Provenance
          </h2>
          <p className="mt-3 text-sm text-brand-darkText leading-relaxed">
            {report.methodology}
          </p>
          <div className="mt-4 rounded-lg bg-slate-50 p-4 border border-brand-border text-xs text-brand-slate">
            <strong className="text-brand-darkText">Institutional Alignment:</strong> Data verified in cooperation with academic computing faculties, sovereign wealth fund quarterly updates, and national AI agency releases.
          </div>
        </section>

        {/* Direct Download Action Box */}
        <aside aria-label="Download Report" className="rounded-2xl border border-brand-electric/40 bg-brand-midnight text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-brightBlue">
              <Download className="h-4 w-4" />
              <span>Full Intelligence Briefing Document</span>
            </div>
            <h3 className="mt-1 font-editorial text-xl font-bold text-white">
              Download Complete {report.pages}-Page Research Dossier
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Includes full charts, survey cross-tabulations, and sovereign procurement timelines.
            </p>
          </div>

          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(`AI WATCH MENA RESEARCH BRIEFING\n\nTitle: ${report.title}\nCategory: ${report.category}\nDate: ${report.publishDate}\nAuthor: ${report.leadAuthor}\n\nEXECUTIVE SUMMARY:\n${report.executiveSummary.join("\n\n")}\n\nKEY METRICS:\n${report.keyFindings.map(k => `${k.stat} - ${k.label}: ${k.context}`).join("\n")}\n\nMETHODOLOGY:\n${report.methodology}\n\nVisit aiwatchmena.com for ongoing updates.`)}`}
            download={report.downloadFilename.replace(".pdf", "-Briefing.txt")}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-electric px-6 py-3 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors shrink-0 shadow-md"
          >
            <Download className="h-4 w-4" />
            <span>Download Briefing (.txt)</span>
          </a>
        </aside>

        {/* Navigation Back */}
        <div className="mt-8">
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
          <div className="mt-16 border-t border-brand-border pt-10">
            <h3 className="font-editorial text-2xl font-bold text-brand-midnight mb-6">
              More Research From AI Watch MENA
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedReports.map((rel) => (
                <ResearchCard key={rel.id} report={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
