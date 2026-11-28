"use client";

import React, { useState } from "react";
import { ResearchReport } from "@/types";
import {
  X,
  Download,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

interface ReportBriefingModalProps {
  report: ResearchReport | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReportBriefingModal({
  report,
  isOpen,
  onClose,
}: ReportBriefingModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !report) return null;

  const handleDownload = () => {
    setDownloading(true);
    setDownloadSuccess(false);

    // Generate and download a formatted research briefing file
    setTimeout(() => {
      const content = `======================================================================
AI WATCH MENA INTELLIGENCE BRIEFING
Domain: aiwatchmena.com
Tracking Artificial Intelligence Across the Middle East
======================================================================

REPORT TITLE: ${report.title}
CATEGORY: ${report.category}
PUBLICATION DATE: ${report.publishDate}
LEAD AUTHOR: ${report.leadAuthor}
PAGES: ${report.pages} | ESTIMATED READING TIME: ${report.readTime}

NOTICE: Demonstration Executive Intelligence Document prepared by 
AI Watch MENA Research Unit for policy, investor, and academic review.

----------------------------------------------------------------------
1. EXECUTIVE SUMMARY
----------------------------------------------------------------------
${report.executiveSummary.map((item, idx) => `[${idx + 1}] ${item}`).join("\n\n")}

----------------------------------------------------------------------
2. KEY EMPIRICAL FINDINGS & METRICS
----------------------------------------------------------------------
${report.keyFindings
  .map(
    (kf) => `* ${kf.stat} - ${kf.label}
  Context: ${kf.context}`
  )
  .join("\n\n")}

----------------------------------------------------------------------
3. METHODOLOGY & DATA PROVENANCE
----------------------------------------------------------------------
${report.methodology}

----------------------------------------------------------------------
4. REGIONAL SCOPE & INSTITUTIONAL SOURCES
Coverage includes Saudi Arabia (SDAIA, PIF), UAE (TII, ATRC, G42),
Qatar (QCRI, HBKU), Egypt (MCIT, AIC), Bahrain (CBB, FinTech Bay), 
Kuwait (KIA, CAIT), Oman (MTCIT), and Jordan (MoDEE, PSUT).

Copyright (c) ${new Date().getFullYear()} AI WATCH MENA. All rights reserved.
Visit aiwatchmena.com for live continuous updates.
======================================================================`;

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = report.downloadFilename.replace(".pdf", "-Briefing.txt");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloading(false);
      setDownloadSuccess(true);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-midnight/75 p-4 backdrop-blur-sm animate-fade-in">
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-brand-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brand-border bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="rounded bg-brand-softBlue px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-electric">
              {report.category}
            </span>
            <span className="text-xs text-brand-slate">
              {report.pages} Pages
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-brand-slate hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Demonstration Label Notice */}
          <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-900">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
            <div>
              <strong className="font-semibold">Demonstration Research Document:</strong>{" "}
              This report briefing synthesizes public data and institutional roadmaps from across the MENA region. Complete primary datasets will be made downloadable as institutional clearance occurs.
            </div>
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-bold text-brand-midnight leading-snug">
              {report.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-brand-slate">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand-electric" />
                {report.publishDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-electric" />
                {report.readTime}
              </span>
              <span>By {report.leadAuthor}</span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
              Executive Summary
            </h3>
            <div className="mt-3 space-y-2.5">
              {report.executiveSummary.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-brand-darkText">
                  <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-electric" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Findings Metrics */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-slate">
              Key Metrics & Strategic Data
            </h3>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {report.keyFindings.map((kf, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-brand-border bg-brand-lightBg p-4"
                >
                  <div className="text-2xl font-black text-brand-electric">
                    {kf.stat}
                  </div>
                  <div className="text-xs font-bold text-brand-midnight mt-1">
                    {kf.label}
                  </div>
                  <p className="mt-1 text-[11px] text-brand-slate leading-relaxed">
                    {kf.context}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Methodology */}
          <div className="rounded-xl border border-brand-border bg-slate-50 p-4 text-xs text-brand-slate">
            <strong className="text-brand-darkText">Methodology & Sources:</strong>{" "}
            {report.methodology}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-brand-border bg-slate-50 px-6 py-4">
          <div className="text-xs text-brand-slate">
            {downloadSuccess ? (
              <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                Briefing downloaded successfully!
              </span>
            ) : (
              <span>Executive Briefing Document (UTF-8 formatted)</span>
            )}
          </div>

          <div className="flex w-full sm:w-auto items-center gap-2">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-brand-electric px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors disabled:opacity-75"
            >
              <Download className="h-4 w-4" />
              <span>{downloading ? "Preparing File..." : "Download Briefing"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
