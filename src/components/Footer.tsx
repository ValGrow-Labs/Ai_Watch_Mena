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
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-midnight text-white">
      {/* Upper Navigation Grid - Tightened padding */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-2">
            <BrandLogo variant="light" showTagline={true} />
            <p className="mt-3 max-w-sm text-xs sm:text-sm text-slate-400 leading-relaxed">
              AI Watch MENA is an independent intelligence publication tracking artificial intelligence policy, sovereign compute infrastructure, foundation models, and venture investments across the Middle East and North Africa.
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="Follow AI Watch MENA on LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="Follow AI Watch MENA on X"
              >
                <Twitter className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="AI Watch MENA on YouTube"
              >
                <Youtube className="h-3.5 w-3.5" />
              </a>
              <a
                href="/rss.xml"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-brand-electric hover:text-white transition-colors"
                aria-label="RSS Feed"
              >
                <Rss className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Bureaus in Riyadh • Abu Dhabi • Cairo • Doha</span>
            </div>
          </div>

          {/* Column 2: Editorial Navigation */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-brightBlue">
              Publication
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Home
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Latest News
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> AI Research
                </Link>
              </li>
              <li>
                <Link href="/countries" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Country Watch
                </Link>
              </li>
              <li>
                <Link href="/industry" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Industry Spotlight
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-brightBlue transition-colors flex items-center gap-1">
                  <ChevronRight className="h-3 w-3 text-brand-electric" /> Contact & Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Regional Watch Countries */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-brightBlue">
              Regional Watch
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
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
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-brightBlue">
              Industries
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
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
                  Government & Public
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
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-400 leading-relaxed">
          <p>
            <strong className="text-slate-300">Editorial Charter:</strong> AI Watch MENA (aiwatchmena.com) is an independent technology intelligence publication. We cover policy, venture capital, and research breakthroughs across the Middle East and North Africa. Demonstration research briefings are explicitly labeled for transparency until formal primary institutional releases.
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {currentYear} AI WATCH MENA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Editorial Standards
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Press Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
