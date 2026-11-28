"use client";

import React from "react";
import Link from "next/link";
import { IndustryProfile } from "@/types";
import {
  Activity,
  DollarSign,
  Building2,
  Zap,
  GraduationCap,
  Truck,
  Landmark,
  Wrench,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

interface IndustryCardProps {
  industry: IndustryProfile;
}

export default function IndustryCard({ industry }: IndustryCardProps) {
  // Map icon names
  const renderIcon = () => {
    const props = { className: "h-6 w-6 text-brand-electric" };
    switch (industry.iconName) {
      case "Activity":
        return <Activity {...props} />;
      case "DollarSign":
        return <DollarSign {...props} />;
      case "Building2":
        return <Building2 {...props} />;
      case "Zap":
        return <Zap {...props} />;
      case "GraduationCap":
        return <GraduationCap {...props} />;
      case "Truck":
        return <Truck {...props} />;
      case "Landmark":
        return <Landmark {...props} />;
      case "Wrench":
        return <Wrench {...props} />;
      default:
        return <TrendingUp {...props} />;
    }
  };

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-brand-border bg-white p-6 shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all duration-200">
      <div>
        {/* Header Icon & Title */}
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-softBlue group-hover:scale-105 transition-transform">
            {renderIcon()}
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            {industry.arabicTitle}
          </span>
        </div>

        <Link href={`/industry/${industry.slug}`} className="mt-4 block">
          <h3 className="font-editorial text-xl font-bold text-brand-midnight group-hover:text-brand-electric transition-colors">
            {industry.title}
          </h3>
        </Link>

        <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
          {industry.shortDescription}
        </p>

        {/* Highlighted Regional Case Study */}
        {industry.keyUseCases[0] && (
          <div className="mt-4 rounded-lg bg-brand-lightBg p-3 border border-brand-border/60">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-electric block">
              Regional Frontline Example
            </span>
            <p className="mt-1 text-xs font-semibold text-brand-midnight">
              {industry.keyUseCases[0].title}
            </p>
            <p className="text-[11px] text-brand-slate mt-0.5">
              {industry.keyUseCases[0].regionalExample}
            </p>
          </div>
        )}
      </div>

      {/* Footer Link */}
      <div className="mt-6 border-t border-brand-border pt-4 flex items-center justify-between">
        <span className="text-[11px] text-brand-slate font-medium">
          {industry.marketSizeProjection ? "30% 5Y CAGR" : "High Growth"}
        </span>
        <Link
          href={`/industry/${industry.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-electric group-hover:translate-x-1 transition-transform"
        >
          <span>Explore Sector</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
