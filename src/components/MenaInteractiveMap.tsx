"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COUNTRIES_DATA } from "@/data/countries";
import { ARTICLES_DATA } from "@/data/articles";
import { CountryProfile } from "@/types";
import {
  Globe,
  ArrowRight,
  Landmark,
  Cpu,
  Building,
  TrendingUp,
  FileText,
  CheckCircle,
} from "lucide-react";

interface MenaInteractiveMapProps {
  onCountrySelect?: (country: CountryProfile) => void;
}

export default function MenaInteractiveMap({ onCountrySelect }: MenaInteractiveMapProps) {
  const [selectedCountryId, setSelectedCountryId] = useState<string>("saudi-arabia");

  const selectedCountry =
    COUNTRIES_DATA.find((c) => c.id === selectedCountryId) || COUNTRIES_DATA[0];

  const countryArticles = ARTICLES_DATA.filter(
    (a) => a.country === selectedCountry.name
  ).slice(0, 2);

  const handleSelect = (country: CountryProfile) => {
    setSelectedCountryId(country.id);
    if (onCountrySelect) onCountrySelect(country);
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-white shadow-card overflow-hidden">
      {/* Top Bar with Country Tabs */}
      <div className="border-b border-brand-border bg-slate-50/70 p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-electric">
            <Globe className="h-4 w-4" />
            <span>Interactive Regional Radar: 8 Monitored MENA Nations</span>
          </div>
          <span className="text-xs text-brand-slate hidden sm:inline">
            Click any country node or card to inspect initiatives
          </span>
        </div>

        {/* Scrollable Country Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {COUNTRIES_DATA.map((country) => {
            const isSelected = country.id === selectedCountryId;
            return (
              <button
                key={country.id}
                onClick={() => handleSelect(country)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-brand-midnight text-white shadow-sm ring-2 ring-brand-electric"
                    : "border border-brand-border bg-white text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue"
                }`}
              >
                <span>{country.name}</span>
                <span className={`text-[10px] ${isSelected ? "text-brand-brightBlue" : "text-brand-slate"}`}>
                  {country.flagCode}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Interactive Map Visual (Left) + Detail Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Regional Digital Network Graphic Map */}
        <div className="relative aspect-[16/11] lg:aspect-auto lg:col-span-6 bg-brand-midnight p-6 flex flex-col justify-between overflow-hidden">
          {/* Subtle Grid Matrix Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />

          {/* Glowing Radial Accent */}
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-electric/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-brightBlue/15 blur-3xl pointer-events-none" />

          {/* Header over map */}
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-brand-brightBlue animate-ping" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-brand-brightBlue">
                MENA AI NETWORK: ACTIVE
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              LAT: 12°N-36°N | LON: 25°E-60°E
            </span>
          </div>

          {/* SVG Map Projection with Connection Arcs & Pulse Nodes */}
          <div className="relative z-10 my-4 flex-1 flex items-center justify-center">
            <svg
              viewBox="0 0 600 420"
              className="w-full h-full max-h-[360px] select-none"
              style={{ filter: "drop-shadow(0 0 12px rgba(40,120,240,0.15))" }}
            >
              <defs>
                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2878F0" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Stylized Regional Landmass Outlines (MENA: North Africa to Arabian Peninsula) */}
              {/* Egypt & Nile */}
              <path
                d="M 120 180 L 220 170 L 230 250 L 140 255 Z"
                fill="#17263C"
                stroke="#2878F0"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {/* Sinai & Levant / Jordan */}
              <path
                d="M 220 170 L 255 145 L 280 185 L 245 205 Z"
                fill="#17263C"
                stroke="#2878F0"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {/* Arabian Peninsula (Saudi Arabia, Kuwait, Bahrain, Qatar, UAE, Oman) */}
              <path
                d="M 255 145 L 340 135 L 420 180 L 485 240 L 460 320 L 370 340 L 280 300 L 230 250 L 245 205 Z"
                fill="#142136"
                stroke="#2878F0"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />

              {/* Regional AI Compute Connection Arcs (Data Corridors) */}
              {/* Riyadh (360, 235) to Abu Dhabi (445, 230) */}
              <path
                d="M 360 235 Q 405 210 445 230"
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              {/* Cairo (175, 195) to Riyadh (360, 235) */}
              <path
                d="M 175 195 Q 260 180 360 235"
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              {/* Amman (250, 165) to Riyadh (360, 235) */}
              <path
                d="M 250 165 Q 300 190 360 235"
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
              {/* Doha (420, 225) to Abu Dhabi (445, 230) */}
              <path
                d="M 420 225 Q 432 220 445 230"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2"
              />
              {/* Abu Dhabi (445, 230) to Muscat (490, 260) */}
              <path
                d="M 445 230 Q 470 240 490 260"
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              {/* Kuwait City (370, 175) to Bahrain (410, 205) */}
              <path
                d="M 370 175 Q 395 185 410 205"
                fill="none"
                stroke="url(#arcGrad)"
                strokeWidth="1.5"
              />

              {/* Node Points for the 8 Countries */}
              {/* 1. Egypt (Cairo) */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "egypt")!)
                }
              >
                <circle cx="175" cy="195" r="14" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="175" cy="195" r="6" fill={selectedCountryId === "egypt" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="2" />
                <text x="175" y="218" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600">Cairo</text>
              </g>

              {/* 2. Jordan (Amman) */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "jordan")!)
                }
              >
                <circle cx="250" cy="165" r="12" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="250" cy="165" r="5" fill={selectedCountryId === "jordan" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="250" y="152" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">Amman</text>
              </g>

              {/* 3. Saudi Arabia (Riyadh & NEOM) */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "saudi-arabia")!)
                }
              >
                <circle cx="360" cy="235" r="18" fill="#2878F0" fillOpacity="0.3" className="animate-signal" />
                <circle cx="360" cy="235" r="8" fill={selectedCountryId === "saudi-arabia" ? "#2878F0" : "#3B82F6"} stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="360" y="260" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Riyadh (KSA)</text>

                {/* Sub-node: NEOM */}
                <circle cx="270" cy="200" r="4" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <text x="270" y="192" textAnchor="middle" fill="#94A3B8" fontSize="9">NEOM</text>
              </g>

              {/* 4. Kuwait */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "kuwait")!)
                }
              >
                <circle cx="370" cy="175" r="10" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="370" cy="175" r="5" fill={selectedCountryId === "kuwait" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="370" y="165" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">Kuwait</text>
              </g>

              {/* 5. Bahrain */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "bahrain")!)
                }
              >
                <circle cx="410" cy="205" r="9" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="410" cy="205" r="4.5" fill={selectedCountryId === "bahrain" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="410" y="195" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Bahrain</text>
              </g>

              {/* 6. Qatar */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "qatar")!)
                }
              >
                <circle cx="425" cy="225" r="11" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="425" cy="225" r="5" fill={selectedCountryId === "qatar" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="425" y="244" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">Doha</text>
              </g>

              {/* 7. United Arab Emirates (Abu Dhabi / Dubai) */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "united-arab-emirates")!)
                }
              >
                <circle cx="455" cy="230" r="16" fill="#2878F0" fillOpacity="0.3" className="animate-signal" />
                <circle cx="455" cy="230" r="7" fill={selectedCountryId === "united-arab-emirates" ? "#2878F0" : "#3B82F6"} stroke="#FFFFFF" strokeWidth="2" />
                <text x="475" y="222" textAnchor="start" fill="#FFFFFF" fontSize="11" fontWeight="700">UAE (Abu Dhabi)</text>
              </g>

              {/* 8. Oman (Muscat) */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  handleSelect(COUNTRIES_DATA.find((c) => c.id === "oman")!)
                }
              >
                <circle cx="495" cy="265" r="11" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="495" cy="265" r="5" fill={selectedCountryId === "oman" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="500" y="285" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">Muscat</text>
              </g>
            </svg>
          </div>

          {/* Map Sub-indicator */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
            <span>Sovereign Compute & Fiber Corridors</span>
            <span className="text-brand-brightBlue">Direct National Node Inspector</span>
          </div>
        </div>

        {/* Right: Selected Country Profile & Verified Initiatives */}
        <div className="p-6 sm:p-8 lg:col-span-6 flex flex-col justify-between bg-white">
          <div>
            {/* Country Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{selectedCountry.flagCode}</span>
                  <h3 className="font-editorial text-2xl font-bold text-brand-midnight">
                    {selectedCountry.name}
                  </h3>
                </div>
                <p className="text-xs text-brand-slate font-medium mt-0.5">
                  {selectedCountry.arabicName} • Capital: {selectedCountry.capital}
                </p>
              </div>

              <Link
                href={`/countries/${selectedCountry.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-electric hover:underline"
              >
                <span>Full Country Dossier</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-brand-slate leading-relaxed">
              {selectedCountry.overview}
            </p>

            {/* National Strategy Callout */}
            <div className="mt-4 rounded-xl border border-brand-border bg-brand-lightBg p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-midnight">
                <Landmark className="h-4 w-4 text-brand-electric" />
                <span>{selectedCountry.nationalStrategy.title}</span>
              </div>
              <p className="mt-1 text-xs text-brand-slate">
                Governing Body: <strong className="text-brand-darkText">{selectedCountry.nationalStrategy.leadAgency}</strong> ({selectedCountry.nationalStrategy.yearLaunched})
              </p>
            </div>

            {/* Verified Government AI Initiatives */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-brand-electric" />
                <span>Featured National Initiatives & Infrastructure</span>
              </h4>
              <div className="mt-2.5 space-y-2">
                {selectedCountry.keyInitiatives.slice(0, 3).map((init, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-brand-border p-2.5 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-midnight">{init.title}</span>
                      <span className="rounded bg-brand-softBlue px-1.5 py-0.5 text-[10px] font-semibold text-brand-electric">
                        {init.organization}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-brand-slate line-clamp-2">
                      {init.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Research Institutions */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate flex items-center gap-1.5">
                <Building className="h-3.5 w-3.5 text-brand-electric" />
                <span>Key Academic & Research Hubs</span>
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedCountry.topInstitutions.map((inst, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-brand-border bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-brand-darkText"
                    title={inst.focus}
                  >
                    {inst.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics & Link */}
          <div className="mt-6 border-t border-brand-border pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {selectedCountry.stats.map((s, idx) => (
                <div key={idx} className="rounded-lg bg-slate-50 p-2 text-center">
                  <div className="text-sm font-black text-brand-electric">{s.value}</div>
                  <div className="text-[10px] text-brand-slate truncate">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-brand-slate">
                Sourced from official government filings & verified declarations.
              </span>
              <Link
                href={`/countries/${selectedCountry.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-midnight px-4 py-2 text-xs font-bold text-white hover:bg-brand-deepNavy transition-colors"
              >
                <span>Explore {selectedCountry.name} Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
