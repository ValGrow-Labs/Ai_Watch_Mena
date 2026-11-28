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
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AI Watch MENA | Editorial Charter & Regional Coverage",
  description:
    "AI Watch MENA is an independent technology intelligence publication dedicated to tracking artificial intelligence policies, research, and investments across the Middle East & North Africa.",
};

export default function AboutPage() {
  const editorialPrinciples = [
    {
      title: "Verifiable Primary Sourcing",
      description:
        "Every dispatch is grounded in official government gazettes, sovereign wealth declarations, peer-reviewed benchmarks, or authenticated institutional disclosures. We do not publish speculative hearsay.",
    },
    {
      title: "Regional Sovereign Nuance",
      description:
        "We understand the cultural, legislative, and computational distinctions across Riyadh, Abu Dhabi, Doha, Cairo, and Amman, avoiding broad generalizations about Arab technology ecosystems.",
    },
    {
      title: "Strict Academic & Editorial Independence",
      description:
        "Demonstration research briefings and commercial partnerships are transparently labeled. Editorial coverage is determined solely by technological and public policy significance.",
    },
    {
      title: "Comprehensive 8-Nation Monitoring",
      description:
        "Continuous multi-jurisdiction tracking across Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, and Jordan.",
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
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">About AI Watch MENA</span>
        </nav>

        {/* Hero Section */}
        <div className="rounded-3xl border border-brand-border bg-brand-midnight text-white p-8 sm:p-12 shadow-card mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-brightBlue mb-4">
            <Globe className="h-3.5 w-3.5" />
            <span>The Independent Regional Publication</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Tracking Artificial Intelligence Across the Middle East.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            AI Watch MENA (aiwatchmena.com) is the premier independent news and research publication dedicated exclusively to chronicling the rapid emergence of the Middle East and North Africa as a sovereign global computing hub.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-6">
            <div>
              <div className="text-2xl font-black text-white">aiwatchmena.com</div>
              <div className="text-xs text-slate-400 mt-0.5">Primary Domain</div>
            </div>
            <div>
              <div className="text-2xl font-black text-brand-brightBlue">8 Nations</div>
              <div className="text-xs text-slate-400 mt-0.5">Permanent Monitoring</div>
            </div>
            <div>
              <div className="text-2xl font-black text-white">4 Bureaus</div>
              <div className="text-xs text-slate-400 mt-0.5">Regional Editorial Hubs</div>
            </div>
            <div>
              <div className="text-2xl font-black text-brand-brightBlue">Independent</div>
              <div className="text-xs text-slate-400 mt-0.5">Editorial Charter</div>
            </div>
          </div>
        </div>

        {/* Mission & Audience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-softBlue text-brand-electric mb-4">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="font-editorial text-2xl font-bold text-brand-midnight">
              Our Mission
            </h2>
            <p className="mt-3 text-sm text-brand-slate leading-relaxed">
              To provide business leaders, institutional investors, research scientists, policymakers, and founders with credible, authoritative reporting on artificial intelligence developments across the Arabian Gulf and North Africa.
            </p>
            <p className="mt-3 text-sm text-brand-slate leading-relaxed">
              Modeled after the editorial quality and analytical depth of publications such as MIT Technology Review and Bloomberg, we deliver rigorous reportage free from generic marketing hyperbole.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-softBlue text-brand-electric mb-4">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-editorial text-2xl font-bold text-brand-midnight">
              Who We Serve
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-brand-slate">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Business Executives:</strong> Evaluating localized AI adoption and procurement.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Institutional Investors:</strong> Tracking sovereign wealth flows and venture rounds.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>AI Researchers:</strong> Monitoring Arabic foundation model releases and benchmarks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-electric mt-0.5" />
                <span><strong>Founders & Startups:</strong> Navigating regional sandboxes and enterprise scaling.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Editorial Principles */}
        <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric mb-2">
            <ShieldCheck className="h-4 w-4" />
            <span>Code of Ethics</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight mb-6">
            Our Editorial Standards & Verification Code
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {editorialPrinciples.map((ep, idx) => (
              <div key={idx} className="rounded-xl border border-brand-border bg-brand-lightBg p-4">
                <h3 className="font-editorial text-base font-bold text-brand-midnight">
                  {ep.title}
                </h3>
                <p className="mt-2 text-xs text-brand-slate leading-relaxed">
                  {ep.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Bureaus */}
        <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric mb-2">
            <Building className="h-4 w-4" />
            <span>Ground Presence</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-brand-midnight mb-6">
            Regional Editorial Bureaus
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {editorialBureaus.map((bureau, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-brand-border p-4 hover:border-brand-electric/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-base font-bold text-brand-midnight">
                    {bureau.city}
                  </h3>
                  <span className="text-xs font-semibold text-brand-electric">
                    {bureau.country}
                  </span>
                </div>
                <p className="mt-2 text-xs text-brand-slate leading-relaxed">
                  {bureau.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="rounded-2xl border border-brand-border bg-brand-deepNavy text-white p-8 text-center flex flex-col items-center">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
            Engage With Our Editorial Team
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-xl">
            Have a research study, sovereign deployment milestone, or confidential institutional tip to share with our journalists?
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-electric px-6 py-3 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors"
            >
              <span>Contact Editorial Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
            >
              <span>Explore Coverage Archive</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
