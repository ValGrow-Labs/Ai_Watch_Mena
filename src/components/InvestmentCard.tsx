"use client";

import React from "react";
import Link from "next/link";
import { InvestmentDeal } from "@/types";
import { TrendingUp, Landmark, ShieldCheck, ArrowUpRight } from "lucide-react";

interface InvestmentCardProps {
  deal: InvestmentDeal;
}

export default function InvestmentCard({ deal }: InvestmentCardProps) {
  return (
    <div className="group flex flex-col justify-between rounded-xl border border-brand-border bg-white p-5 shadow-subtle hover:shadow-cardHover hover:border-brand-electric/50 transition-all">
      <div>
        {/* Deal Header */}
        <div className="flex items-center justify-between border-b border-brand-border pb-3 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-brand-electric">
            <span className="rounded bg-brand-softBlue px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
              {deal.fundingRound}
            </span>
          </div>
          <span className="text-[11px] font-medium text-brand-slate">{deal.country}</span>
        </div>

        {/* Valuation / Amount Highlight */}
        <div className="mt-4 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-slate">
              Transaction Volume
            </span>
            <div className="text-2xl font-black text-brand-midnight">
              {deal.amount}
            </div>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-brand-slate">
            {deal.sector}
          </span>
        </div>

        {/* Headline & Summary */}
        <h4 className="mt-3 font-editorial text-base font-bold text-brand-midnight group-hover:text-brand-electric transition-colors leading-snug">
          {deal.headline}
        </h4>

        <p className="mt-2 text-xs text-brand-slate leading-relaxed">
          {deal.summary}
        </p>

        {/* Lead Investors */}
        <div className="mt-4 rounded-lg bg-slate-50 p-2.5 text-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            Lead Investors & Partners
          </span>
          <div className="mt-1 flex flex-wrap gap-1">
            {deal.leadInvestors.map((inv, idx) => (
              <span
                key={idx}
                className="font-medium text-brand-darkText"
              >
                {inv}{idx < deal.leadInvestors.length - 1 ? " • " : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-5 border-t border-brand-border pt-3 flex items-center justify-between text-xs text-brand-slate">
        <span>Verified Institutional Filing</span>
        <span className="font-medium text-brand-darkText">{deal.date}</span>
      </div>
    </div>
  );
}
