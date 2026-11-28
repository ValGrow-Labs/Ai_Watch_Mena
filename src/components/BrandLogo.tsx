"use strict";
import Link from "next/link";
import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
}

export default function BrandLogo({
  variant = "dark",
  className = "",
  showTagline = false,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`group inline-flex flex-col transition-opacity hover:opacity-95 ${className}`}
      aria-label="AI WATCH MENA - Home"
    >
      <div className="flex items-center gap-2.5">
        {/* Minimal AI-inspired symbol / signal-wave icon */}
        <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-electric to-brand-midnight shadow-sm">
          <svg
            className="h-5 w-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Wave & Signal Nodes */}
            <path d="M2 12h3l2.5-6 4 12 3.5-9 2 5 2-2h3" />
            <circle cx="11.5" cy="18" r="1.5" fill="currentColor" />
            <circle cx="15" cy="9" r="1.5" fill="currentColor" />
          </svg>
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-brightBlue opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-brightBlue"></span>
          </span>
        </div>

        {/* Text Logo: AI WATCH (Primary) + MENA (Secondary) */}
        <div className="flex items-baseline tracking-tight">
          <span
            className={`font-sans text-xl font-black tracking-wider ${
              isLight ? "text-white" : "text-brand-midnight"
            }`}
          >
            AI<span className="font-light tracking-wide text-brand-electric">WATCH</span>
          </span>
          <span className="ml-1.5 rounded bg-brand-electric/15 px-1.5 py-0.5 text-[11px] font-extrabold tracking-widest text-brand-electric">
            MENA
          </span>
        </div>
      </div>

      {showTagline && (
        <span
          className={`mt-1 text-[11px] font-medium tracking-normal ${
            isLight ? "text-slate-400" : "text-brand-slate"
          }`}
        >
          Tracking Artificial Intelligence Across the Middle East.
        </span>
      )}
    </Link>
  );
}
