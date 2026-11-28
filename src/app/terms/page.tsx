import React from "react";
import Link from "next/link";
import { Shield, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AI Watch MENA",
  description: "Terms of Service and Conditions governing AI Watch MENA.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-16">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Terms & Conditions</span>
        </nav>

        <div className="max-w-5xl rounded-2xl border border-brand-border bg-white p-8 sm:p-12 shadow-subtle">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric mb-2">
            <Shield className="h-4 w-4" />
            <span>Editorial Agreement</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-brand-midnight">
            Terms & Conditions of Publication
          </h1>
          <p className="mt-2 text-xs text-brand-slate">
            Last Updated: November 2026 | Domain: aiwatchmena.com
          </p>

          <div className="mt-8 space-y-6 text-sm text-brand-darkText leading-relaxed">
            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2 text-brand-slate">
                By accessing, reading, or downloading content from aiwatchmena.com, you agree to comply with and be bound by these Terms and Conditions. If you disagree with any portion of these terms, please discontinue using the publication.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                2. Intellectual Property & Citation Guidelines
              </h2>
              <p className="mt-2 text-brand-slate">
                All original reportage, infographics, readiness rankings, and analytical summaries produced by AI Watch MENA are protected under copyright and international intellectual property treaties.
              </p>
              <p className="mt-2 text-brand-slate">
                Fair-use excerpting for academic research, government policy briefs, and journalism is permitted provided clear attribution is given: <em className="text-brand-midnight">&ldquo;Source: AI Watch MENA (aiwatchmena.com)&rdquo;</em> with a functional hyperlink to the original article or research report.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                3. Demonstration Briefings Notice
              </h2>
              <p className="mt-2 text-brand-slate">
                Certain research whitepapers and strategic briefs on this platform are categorized as demonstration intelligence analyses synthesized from public benchmarks and institutional roadmaps. These documents are labeled clearly to distinguish them from primary statutory releases.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                4. Investment & Financial Disclaimer
              </h2>
              <p className="mt-2 text-brand-slate">
                AI Watch MENA is an editorial news and research publication. No article, index, or research dossier constitutes formal financial, legal, or investment advice. Readers are urged to conduct independent due diligence before making capital allocation commitments.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
