"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COUNTRIES_DATA } from "@/data/countries";
import { CountryProfile } from "@/types";
import {
  Globe,
  ArrowRight,
  Landmark,
  Cpu,
  Building,
  CheckCircle,
  Lightbulb,
} from "lucide-react";

interface MenaInteractiveMapProps {
  onCountrySelect?: (country: CountryProfile) => void;
}

export default function MenaInteractiveMap({ onCountrySelect }: MenaInteractiveMapProps) {
  const [selectedCountryId, setSelectedCountryId] = useState<string>("saudi-arabia");

  const selectedCountry =
    COUNTRIES_DATA.find((c) => c.id === selectedCountryId) || COUNTRIES_DATA[0];

  const handleSelect = (country: CountryProfile) => {
    setSelectedCountryId(country.id);
    if (onCountrySelect) onCountrySelect(country);
  };

  return (
    <div className="rounded-xl border border-brand-border bg-white shadow-subtle overflow-hidden">
      {/* Top Bar with Country Tabs - Compact & Clean */}
      <div className="border-b border-brand-border bg-slate-50/80 px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-electric">
            <Globe className="h-3.5 w-3.5" />
            <span>Interactive Regional Radar: 8 Monitored Nations</span>
          </div>
          <span className="text-[11px] text-brand-slate hidden sm:inline">
            Click any country to explore its AI initiatives
          </span>
        </div>

        {/* Scrollable Country Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {COUNTRIES_DATA.map((country) => {
            const isSelected = country.id === selectedCountryId;
            return (
              <button
                key={country.id}
                onClick={() => handleSelect(country)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-brand-midnight text-white shadow-sm ring-2 ring-brand-electric"
                    : "border border-brand-border bg-white text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric"
                }`}
                aria-pressed={isSelected}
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
        <div className="relative lg:col-span-6 bg-brand-midnight p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          {/* Subtle Grid Matrix Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:18px_18px] opacity-20 pointer-events-none" />

          {/* Glowing Radial Accent */}
          <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-brand-electric/15 blur-2xl pointer-events-none" />

          {/* Header over map */}
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-300 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="flex h-2 w-2 rounded-full bg-brand-brightBlue animate-ping" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-brand-brightBlue font-bold">
                MENA AI COMPUTE MESH
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              CLICK A CITY NODE
            </span>
          </div>

          {/* SVG Map Projection with Connection Arcs & Pulse Nodes - Tight 360 viewBox */}
          <div className="relative z-10 my-2 flex-1 flex items-center justify-center">
            <svg
              viewBox="0 0 600 360"
              className="w-full h-auto max-h-[320px] select-none"
              style={{ filter: "drop-shadow(0 0 8px rgba(40,120,240,0.15))" }}
            >
              <defs>
                <linearGradient id="mapArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2878F0" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* Regional Landmass Outlines */}
              {/* Egypt */}
              <path
                d="M 120 160 L 220 150 L 230 230 L 140 235 Z"
                fill="#17263C"
                stroke="#2878F0"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {/* Levant / Jordan */}
              <path
                d="M 220 150 L 255 125 L 280 165 L 245 185 Z"
                fill="#17263C"
                stroke="#2878F0"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {/* Arabian Peninsula */}
              <path
                d="M 255 125 L 340 115 L 420 160 L 485 220 L 460 300 L 370 320 L 280 280 L 230 230 L 245 185 Z"
                fill="#142136"
                stroke="#2878F0"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />

              {/* Connection Arcs */}
              <path d="M 360 215 Q 405 190 445 210" fill="none" stroke="url(#mapArcGrad)" strokeWidth="2" strokeDasharray="4 3" />
              <path d="M 175 175 Q 260 160 360 215" fill="none" stroke="url(#mapArcGrad)" strokeWidth="2" strokeDasharray="4 3" />
              <path d="M 250 145 Q 300 170 360 215" fill="none" stroke="url(#mapArcGrad)" strokeWidth="1.8" strokeDasharray="3 3" />
              <path d="M 420 205 Q 432 200 445 210" fill="none" stroke="#3B82F6" strokeWidth="2" />
              <path d="M 445 210 Q 470 220 490 240" fill="none" stroke="url(#mapArcGrad)" strokeWidth="2" strokeDasharray="4 3" />
              <path d="M 370 155 Q 395 165 410 185" fill="none" stroke="url(#mapArcGrad)" strokeWidth="1.5" />

              {/* Interactive City Nodes */}
              {/* Cairo */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "egypt")!)}>
                <circle cx="175" cy="175" r="12" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="175" cy="175" r="5" fill={selectedCountryId === "egypt" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="2" />
                <text x="175" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">Cairo</text>
              </g>

              {/* Amman */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "jordan")!)}>
                <circle cx="250" cy="145" r="10" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="250" cy="145" r="4.5" fill={selectedCountryId === "jordan" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="250" y="133" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Amman</text>
              </g>

              {/* Riyadh */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "saudi-arabia")!)}>
                <circle cx="360" cy="215" r="16" fill="#2878F0" fillOpacity="0.3" className="animate-signal" />
                <circle cx="360" cy="215" r="7" fill={selectedCountryId === "saudi-arabia" ? "#2878F0" : "#3B82F6"} stroke="#FFFFFF" strokeWidth="2" />
                <text x="360" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Riyadh</text>
                <circle cx="270" cy="180" r="3.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <text x="270" y="172" textAnchor="middle" fill="#94A3B8" fontSize="8">NEOM</text>
              </g>

              {/* Kuwait */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "kuwait")!)}>
                <circle cx="370" cy="155" r="9" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="370" cy="155" r="4.5" fill={selectedCountryId === "kuwait" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="370" y="145" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Kuwait</text>
              </g>

              {/* Bahrain */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "bahrain")!)}>
                <circle cx="410" cy="185" r="8" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="410" cy="185" r="4" fill={selectedCountryId === "bahrain" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="410" y="175" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Bahrain</text>
              </g>

              {/* Doha */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "qatar")!)}>
                <circle cx="425" cy="205" r="10" fill="#2878F0" fillOpacity="0.2" className="animate-signal" />
                <circle cx="425" cy="205" r="4.5" fill={selectedCountryId === "qatar" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="425" y="222" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Doha</text>
              </g>

              {/* Abu Dhabi */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "united-arab-emirates")!)}>
                <circle cx="455" cy="210" r="14" fill="#2878F0" fillOpacity="0.3" className="animate-signal" />
                <circle cx="455" cy="210" r="6.5" fill={selectedCountryId === "united-arab-emirates" ? "#2878F0" : "#3B82F6"} stroke="#FFFFFF" strokeWidth="2" />
                <text x="475" y="202" textAnchor="start" fill="#FFFFFF" fontSize="10" fontWeight="700">Abu Dhabi</text>
              </g>

              {/* Muscat */}
              <g className="cursor-pointer" onClick={() => handleSelect(COUNTRIES_DATA.find((c) => c.id === "oman")!)}>
                <circle cx="495" cy="245" r="10" fill="#2878F0" fillOpacity="0.2" />
                <circle cx="495" cy="245" r="4.5" fill={selectedCountryId === "oman" ? "#3B82F6" : "#64748B"} stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="500" y="263" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Muscat</text>
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-400">
            <span>Subsea Cables & Terrestrial Fiber</span>
            <span className="text-brand-brightBlue">8 Monitored Capital Centers</span>
          </div>
        </div>

        {/* Right: Selected Country Profile & Verified Initiatives */}
        <div className="p-4 sm:p-6 lg:col-span-6 flex flex-col justify-between bg-white">
          <div>
            {/* Country Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{selectedCountry.flagCode}</span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-brand-midnight">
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
                <span>Full Dossier</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
              {selectedCountry.overview}
            </p>

            {/* National Strategy Callout */}
            <div className="mt-3.5 rounded-lg border border-brand-border bg-brand-lightBg p-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-midnight">
                <Landmark className="h-3.5 w-3.5 text-brand-electric" />
                <span>{selectedCountry.nationalStrategy.title}</span>
              </div>
              <p className="mt-0.5 text-xs text-brand-slate">
                Lead Authority: <strong className="text-brand-darkText">{selectedCountry.nationalStrategy.leadAgency}</strong> ({selectedCountry.nationalStrategy.yearLaunched})
              </p>
            </div>

            {/* Verified Initiatives */}
            <div className="mt-4">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-brand-slate flex items-center gap-1 mb-2">
                <Cpu className="h-3.5 w-3.5 text-brand-electric" />
                <span>Key Programs & Deployments</span>
              </h4>
              <div className="space-y-1.5">
                {selectedCountry.keyInitiatives.slice(0, 3).map((init, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-brand-border p-2 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-midnight">{init.title}</span>
                      <span className="rounded bg-brand-softBlue px-1.5 py-0.5 text-[9px] font-semibold text-brand-electric">
                        {init.organization}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-brand-slate line-clamp-1">
                      {init.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics & Link */}
          <div className="mt-4 border-t border-brand-border pt-3">
            <div className="grid grid-cols-4 gap-1.5">
              {selectedCountry.stats.map((s, idx) => (
                <div key={idx} className="rounded-lg bg-slate-50 p-1.5 text-center">
                  <div className="text-xs sm:text-sm font-black text-brand-electric">{s.value}</div>
                  <div className="text-[9px] text-brand-slate truncate">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-brand-slate">
                Official government filings verified
              </span>
              <Link
                href={`/countries/${selectedCountry.slug}`}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-midnight px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-deepNavy transition-colors"
              >
                <span>Explore {selectedCountry.name} Hub</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
