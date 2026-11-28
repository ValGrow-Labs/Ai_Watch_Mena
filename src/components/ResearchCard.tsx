"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ResearchReport } from "@/types";
import ReportBriefingModal from "@/components/ReportBriefingModal";
import { Download, FileText, ArrowRight, Calendar, Clock, AlertCircle } from "lucide-react";

interface ResearchCardProps {
  report: ResearchReport;
  featured?: boolean;
}

export default function ResearchCard({ report, featured = false }: ResearchCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (featured) {
    return (
      <>
        <div className="group relative overflow-hidden rounded-xl border border-brand-border bg-white shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual cover column */}
            <div className="relative aspect-[16/9] lg:aspect-auto lg:col-span-5 overflow-hidden bg-brand-midnight">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={report.coverImage}
                alt={report.title}
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/90 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="rounded bg-brand-electric px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Featured Intelligence Study
                </span>
                <span className="rounded bg-brand-midnight/90 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                  {report.category}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <span className="inline-flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 text-[10px] text-amber-300 font-medium backdrop-blur-sm">
                  <AlertCircle className="h-3 w-3" />
                  Demonstration Briefing
                </span>
              </div>
            </div>

            {/* Content column - Tight & balanced */}
            <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex items-center gap-3 text-xs text-brand-slate">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-brand-electric" />
                    {report.publishDate}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-brand-electric" />
                    {report.readTime}
                  </span>
                  <span>•</span>
                  <span>{report.pages} Pages</span>
                </div>

                <Link href={`/research/${report.slug}`} className="mt-2 block">
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug">
                    {report.title}
                  </h3>
                </Link>

                <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {report.summary}
                </p>

                {/* Key Metric Highlights */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-brand-border/70 pt-3">
                  {report.keyFindings.slice(0, 2).map((kf, i) => (
                    <div key={i} className="rounded-lg bg-brand-lightBg p-2.5">
                      <div className="text-lg font-black text-brand-electric">{kf.stat}</div>
                      <div className="text-xs font-semibold text-brand-midnight mt-0.5">
                        {kf.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-brand-border/70 pt-3.5">
                <Link
                  href={`/research/${report.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-midnight px-4 py-2 text-xs font-bold text-white hover:bg-brand-deepNavy transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Read Full Analysis</span>
                </Link>

                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-brand-electric" />
                  <span>Download Briefing</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <ReportBriefingModal
          report={report}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      </>
    );
  }

  // Standard vertical card
  return (
    <>
      <div className="group flex flex-col justify-between overflow-hidden rounded-xl border border-brand-border bg-white shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200">
        <div>
          {/* Cover Image */}
          <Link
            href={`/research/${report.slug}`}
            className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-900"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={report.coverImage}
              alt={report.title}
              className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
              <span className="rounded bg-brand-midnight/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                {report.category}
              </span>
            </div>
            <div className="absolute bottom-2.5 left-2.5">
              <span className="rounded bg-black/60 px-2 py-0.5 text-[9px] text-amber-300 font-medium backdrop-blur-sm">
                Demonstration Study
              </span>
            </div>
          </Link>

          {/* Details */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs text-brand-slate">
              <span>{report.publishDate}</span>
              <span>•</span>
              <span>{report.pages} Pages</span>
              <span>•</span>
              <span>{report.readTime}</span>
            </div>

            <Link href={`/research/${report.slug}`} className="mt-1.5 block">
              <h3 className="font-editorial text-base sm:text-lg font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug line-clamp-2">
                {report.title}
              </h3>
            </Link>

            <p className="mt-1.5 text-xs text-brand-slate line-clamp-2 leading-relaxed">
              {report.summary}
            </p>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="flex items-center justify-between border-t border-brand-border/70 bg-slate-50/50 p-3.5 text-xs">
          <Link
            href={`/research/${report.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-brand-midnight hover:text-brand-electric transition-colors"
          >
            <span>Read Report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1 rounded bg-white px-2.5 py-1 font-semibold text-brand-electric border border-brand-border hover:bg-brand-softBlue transition-colors shadow-2xs text-[11px]"
            title="Download executive briefing"
          >
            <Download className="h-3 w-3" />
            <span>Download</span>
          </button>
        </div>
      </div>

      <ReportBriefingModal
        report={report}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
