"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TICKER_ITEMS_DATA } from "@/data/ticker";
import { ChevronRight, Pause, Play } from "lucide-react";

export default function BreakingTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <aside
      aria-label="Breaking News Ticker"
      aria-live="polite"
      className="border-b border-brand-border bg-white text-xs w-full"
    >
      <div className="w-full flex items-center px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Breaking Badge */}
        <div className="flex shrink-0 items-center gap-1.5 border-r border-brand-border py-1.5 pr-3 font-bold text-red-600">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600"></span>
          </span>
          <span className="tracking-wider uppercase text-[11px]">BREAKING</span>
        </div>

        {/* Scrolling News items */}
        <div
          className="relative flex-1 overflow-hidden py-1.5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`flex whitespace-nowrap gap-6 ${
              isPaused ? "" : "animate-[tickerScroll_45s_linear_infinite]"
            }`}
            style={{ width: "max-content" }}
          >
            {[...TICKER_ITEMS_DATA, ...TICKER_ITEMS_DATA].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.link}
                className="group inline-flex items-center gap-1.5 text-brand-darkText hover:text-brand-electric transition-colors"
              >
                <span className="rounded bg-brand-softBlue px-1.5 py-0.5 text-[9px] font-semibold text-brand-electric">
                  {item.country}
                </span>
                <span className="font-medium group-hover:underline text-xs">{item.headline}</span>
                <span className="text-[10px] text-brand-slate">({item.timeAgo})</span>
                <span className="text-slate-300">/</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick controls */}
        <div className="hidden sm:flex shrink-0 items-center gap-2 border-l border-brand-border py-1.5 pl-3">
          <button
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Play news ticker" : "Pause news ticker"}
            className="rounded p-1 text-brand-slate hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
            title={isPaused ? "Resume ticker" : "Pause ticker"}
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
          <Link
            href="/news"
            className="flex items-center gap-0.5 text-[11px] font-semibold text-brand-electric hover:underline"
          >
            <span>All Updates</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
