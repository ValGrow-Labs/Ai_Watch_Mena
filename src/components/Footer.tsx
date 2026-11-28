"use client";

import React from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {
  Globe,
  Mail,
  Linkedin,
  Twitter,
  Youtube,
  Rss,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-midnight text-white">
      {/* Upper Navigation & Brand Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-2">
            <BrandLogo variant="light" showTagline={true} />
            <p className="mt-4 max-w-sm text-sm text-slate-400 leading-relaxed">
              AI Watch MENA is the dedicated news and research publication tracking artificial intelligence policy, sovereign compute infrastructure, foundation models, and venture investments across the Middle East and North Africa.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="Follow AI Watch MENA on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="Follow AI Watch MENA on X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="AI Watch MENA Video Intelligence on YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="/rss.xml"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="RSS Feed"
              >
                <Rss className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Independent Regional Coverage • Riyadh • Dubai • Cairo • Doha</span>
            </div>
          </div>

          {/* Column 2: Editorial Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brightBlue">
              Publication
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Home
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Latest News
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> AI Research & Insights
                </Link>
              </li>
              <li>
                <Link href="/countries" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> MENA Country Watch
                </Link>
              </li>
              <li>
                <Link href="/industry" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Industry Spotlight
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> About Us & Editorial Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Contact & Press Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Regional Watch Countries */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brightBlue">
              Regional Watch
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/countries/saudi-arabia" className="hover:text-white transition-colors">
                  Saudi Arabia (Vision 2030)
                </Link>
              </li>
              <li>
                <Link href="/countries/united-arab-emirates" className="hover:text-white transition-colors">
                  United Arab Emirates
                </Link>
              </li>
              <li>
                <Link href="/countries/qatar" className="hover:text-white transition-colors">
                  Qatar (QCRI & Fanar)
                </Link>
              </li>
              <li>
                <Link href="/countries/bahrain" className="hover:text-white transition-colors">
                  Bahrain (FinTech Bay)
                </Link>
              </li>
              <li>
                <Link href="/countries/kuwait" className="hover:text-white transition-colors">
                  Kuwait (Vision 2035)
                </Link>
              </li>
              <li>
                <Link href="/countries/oman" className="hover:text-white transition-colors">
                  Oman (MTCIT AI Program)
                </Link>
              </li>
              <li>
                <Link href="/countries/egypt" className="hover:text-white transition-colors">
                  Egypt (MCIT & AIC)
                </Link>
              </li>
              <li>
                <Link href="/countries/jordan" className="hover:text-white transition-colors">
                  Jordan (Amman Tech Hub)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Key AI Industries */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brightBlue">
              Industries
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/industry/healthcare-ai" className="hover:text-white transition-colors">
                  Healthcare AI
                </Link>
              </li>
              <li>
                <Link href="/industry/financial-technology" className="hover:text-white transition-colors">
                  Financial Technology
                </Link>
              </li>
              <li>
                <Link href="/industry/smart-cities" className="hover:text-white transition-colors">
                  Smart Cities
                </Link>
              </li>
              <li>
                <Link href="/industry/energy-oil" className="hover:text-white transition-colors">
                  Energy & Oil
                </Link>
              </li>
              <li>
                <Link href="/industry/transportation" className="hover:text-white transition-colors">
                  Transportation
                </Link>
              </li>
              <li>
                <Link href="/industry/government-public-services" className="hover:text-white transition-colors">
                  Government & Public Services
                </Link>
              </li>
              <li>
                <Link href="/industry/manufacturing" className="hover:text-white transition-colors">
                  Manufacturing & Robotics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Editorial Standards Disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8 text-xs text-slate-400 leading-relaxed">
          <p>
            <strong className="text-slate-300">Editorial Charter:</strong> AI Watch MENA (aiwatchmena.com) is an independent technology intelligence publication. We cover policy, venture capital flows, enterprise deployments, and scientific benchmarks across the Middle East and North Africa with journalistic integrity. Demonstration research briefings are explicitly labeled for transparency until formal primary institutional releases.
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {currentYear} AI WATCH MENA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Editorial Guidelines
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Press Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
