import React from "react";
import Link from "next/link";
import { ShieldCheck, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AI Watch MENA",
  description: "AI Watch MENA Privacy Policy and data protection framework.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-brand-lightBg py-10 sm:py-16">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-slate mb-6">
          <Link href="/" className="hover:text-brand-electric">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Privacy Policy</span>
        </nav>

        <div className="max-w-5xl rounded-2xl border border-brand-border bg-white p-8 sm:p-12 shadow-subtle">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric mb-2">
            <ShieldCheck className="h-4 w-4" />
            <span>Data Protection & Privacy</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-brand-midnight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-brand-slate">
            Effective Date: November 2026 | Governing: aiwatchmena.com
          </p>

          <div className="mt-8 space-y-6 text-sm text-brand-darkText leading-relaxed">
            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                1. Overview & Commitment
              </h2>
              <p className="mt-2 text-brand-slate">
                AI Watch MENA (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the publication&rdquo;) respects the privacy rights of our readers, subscribers, and academic partners. This policy outlines how information is handled across aiwatchmena.com in accordance with regional personal data protection laws (including the Saudi Personal Data Protection Law (PDPL) and UAE Federal Decree-Law No. 45/2021).
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                2. Information We Collect
              </h2>
              <p className="mt-2 text-brand-slate">
                We collect information strictly when voluntarily provided:
              </p>
              <ul className="mt-2 list-disc list-inside space-y-1 text-brand-slate">
                <li>Email addresses for newsletter subscriptions (Daily Dispatch or Weekly Briefing).</li>
                <li>Contact form submissions (name, professional affiliation, email, and inquiry contents).</li>
                <li>Anonymized aggregate telemetry to optimize page performance and server responsiveness.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                3. Zero Third-Party Sale
              </h2>
              <p className="mt-2 text-brand-slate">
                AI Watch MENA never sells, rents, or licenses subscriber contact lists or research query histories to advertising brokers, data aggregators, or external commercial third parties.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                4. Cookies & Local Storage
              </h2>
              <p className="mt-2 text-brand-slate">
                We utilize minimal local storage solely to retain user interface preferences, reading list bookmarks, and subscription confirmation states. No third-party behavioral profiling trackers are deployed.
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-lg font-bold text-brand-midnight">
                5. Rights & Unsubscribe
              </h2>
              <p className="mt-2 text-brand-slate">
                Subscribers may unsubscribe from intelligence alerts at any time via the one-click link included in every email, or by emailing{" "}
                <strong className="text-brand-midnight">privacy@aiwatchmena.com</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
