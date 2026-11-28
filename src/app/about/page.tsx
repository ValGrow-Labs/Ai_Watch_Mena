import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Globe,
  Award,
  Users,
  Building,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AI Watch MENA | Purpose, Editorial Standards & Bureaus",
  description:
    "AI Watch MENA is an independent technology intelligence publication dedicated to tracking artificial intelligence policies, research, and investments across the Middle East & North Africa.",
  alternates: {
    canonical: "https://aiwatchmena.com/about",
  },
};

export default function AboutPage() {
  const editorialPrinciples = [
    {
      title: "Verifiable Primary Sourcing",
      description:
        "Every dispatch is grounded in official government gazettes, sovereign wealth declarations, peer-reviewed benchmarks, or authenticated institutional disclosures. We do not publish speculative hype.",
    },
    {
      title: "Regional Nuance & Context",
      description:
        "We understand the cultural, legislative, and technological distinctions between Riyadh, Abu Dhabi, Doha, Cairo, and Amman, avoiding one-size-fits-all generalizations about the region.",
    },
    {
      title: "Academic & Editorial Independence",
      description:
        "Demonstration research briefings and commercial partnerships are transparently labeled. Editorial coverage is determined solely by technological and public policy significance.",
    },
    {
      title: "Continuous 8-Nation Monitoring",
      description:
        "Dedicated monitoring across Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, and Jordan.",
    },
  ];

  const editorialBureaus = [
    {
      city: "Riyadh Bureau",
      country: "Saudi Arabia",
      focus: "PIF Sovereign Allocations, SDAIA National Data Bank, KAFD Compute Infrastructure, NEOM & Oxagon Cognitive Cities.",
    },
    {
      city: "Abu Dhabi / Dubai Bureau",
      country: "United Arab Emirates",
      focus: "Falcon Foundation Models (TII), G42 Clean Compute Corridors, MBZUAI Research, DIFC & Hub71 Venture Ecosystems.",
    },
    {
      city: "Doha Bureau",
      country: "Qatar",
      focus: "QCRI Arabic NLP Benchmarks, Fanar Sovereign Foundation Models, Hamad Bin Khalifa University Applied Genomics.",
    },
    {
      city: "Cairo Bureau",
      country: "Egypt",
      focus: "Applied Innovation Center (AIC), Clinical Healthcare AI Deployments, Agritech Nile Delta Monitoring, Software Talent Pipelines.",
    },
  ];

  return (
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumbs - Tight */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">About AI Watch MENA</span>
        </nav>

        {/* Hero Section - Compact & Punchy */}
        <div className="rounded-2xl border border-brand-border bg-brand-midnight text-white p-6 sm:p-10 shadow-subtle mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-brand-brightBlue mb-3">
            <Globe className="h-3.5 w-3.5" />
            <span>Independent Regional Technology Journalism</span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Tracking Artificial Intelligence Across the Middle East.
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            AI Watch MENA (aiwatchmena.com) is an independent news and research publication dedicated to chronicling the Middle East and North Africa&apos;s emergence as a global center for artificial intelligence, clean-energy computing, and sovereign foundation models.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10 pt-4">
            <div>
              <div className="text-xl sm:text-2xl font-black text-white">aiwatchmena.com</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Primary Domain</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-brand-brightBlue">8 Nations</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Permanent Monitoring</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-white">4 Bureaus</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Regional Desks</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-brand-brightBlue">Independent</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Editorial Charter</div>
            </div>
          </div>
        </div>

        {/* Mission & Audience - Crisp Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-softBlue text-brand-electric mb-3">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="font-editorial text-xl font-bold text-brand-midnight">
              Our Purpose
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
              We help business executives, investors, developers, and researchers understand what is actually happening in Middle Eastern AI — cutting through public relations hype to explain the technology, the funding, and the practical impact.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
              Inspired by the editorial rigor of publications like *MIT Technology Review* and *Bloomberg*, we prioritize verified facts, clear writing, and accessible explanations.
            </p>
          </div>

          <div className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-softBlue text-brand-electric mb-3">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-editorial text-xl font-bold text-brand-midnight">
              Who We Serve
            </h2>
            <ul className="mt-2 space-y-2 text-xs sm:text-sm text-brand-slate">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Business Leaders:</strong> Evaluating enterprise AI adoption and sovereign compliance.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Investors:</strong> Tracking sovereign wealth flows, VC syndicates, and seed rounds.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Researchers & Engineers:</strong> Following Arabic model releases, benchmarks, and data centers.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Curious Readers:</strong> Discovering how technology is reshaping everyday life in MENA.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Editorial Standards */}
        <div className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle mb-8">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric mb-1.5">
            <ShieldCheck className="h-4 w-4" />
            <span>Code of Ethics</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-4">
            Our Editorial Standards & Verification Code
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {editorialPrinciples.map((ep, idx) => (
              <div key={idx} className="rounded-lg border border-brand-border bg-brand-lightBg p-3.5">
                <h3 className="font-editorial text-sm font-bold text-brand-midnight">
                  {ep.title}
                </h3>
                <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                  {ep.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Bureaus */}
        <div className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle mb-8">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric mb-1.5">
            <Building className="h-4 w-4" />
            <span>Regional Desks</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight mb-4">
            Editorial Bureaus Across the Region
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {editorialBureaus.map((bureau, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-brand-border p-3.5 hover:border-brand-electric/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-sm font-bold text-brand-midnight">
                    {bureau.city}
                  </h3>
                  <span className="text-xs font-semibold text-brand-electric">
                    {bureau.country}
                  </span>
                </div>
                <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                  {bureau.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA - Compact */}
        <div className="rounded-xl border border-brand-border bg-brand-deepNavy text-white p-6 text-center flex flex-col items-center">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white">
            Connect With Our Newsroom
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-lg">
            Have a research study, company milestone, or confidential institutional tip to share with our editorial staff?
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-electric px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors"
            >
              <span>Contact Editorial Desk</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
            >
              <span>Explore Coverage</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
