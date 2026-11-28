"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, ShieldCheck, Sparkles } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [frequency, setFrequency] = useState<"weekly" | "daily">("weekly");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid work or academic email address.");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      try {
        const stored = localStorage.getItem("ai_watch_subscribers");
        const list = stored ? JSON.parse(stored) : [];
        if (!list.includes(email.toLowerCase())) {
          list.push(email.toLowerCase());
          localStorage.setItem("ai_watch_subscribers", JSON.stringify(list));
        }
        setStatus("success");
      } catch (err) {
        setStatus("success");
      }
    }, 450);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden bg-brand-deepNavy py-10 sm:py-14 text-white border-t border-white/10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-electric/30 bg-brand-electric/15 px-3 py-0.5 text-xs font-semibold text-brand-brightBlue">
          <Sparkles className="h-3 w-3" />
          <span>The Regional AI Intelligence Briefing</span>
        </div>

        <h2
          id="newsletter-heading"
          className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug"
        >
          Stay Ahead of the AI Revolution.
        </h2>

        <p className="mt-2.5 max-w-xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed">
          Get the latest AI developments, research, and business insights from across the MENA region delivered straight to your inbox.
        </p>

        {status === "success" ? (
          <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-6 backdrop-blur-sm animate-fade-in">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-2.5 font-editorial text-lg font-bold text-white">
              Subscription Confirmed
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              You are registered with <span className="font-semibold text-brand-brightBlue">{email}</span>. You will receive the next {frequency} briefing.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setEmail("");
              }}
              className="mt-3 text-xs text-brand-brightBlue underline hover:text-white"
            >
              Subscribe another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 max-w-lg mx-auto space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full rounded-lg border border-white/20 bg-white/10 pl-9 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 backdrop-blur-sm outline-none focus:border-brand-electric focus:bg-white/15 focus:ring-1 focus:ring-brand-electric transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-lg bg-brand-electric px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-brand-brightBlue transition-colors shadow-sm disabled:opacity-75 shrink-0"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe Free"}
              </button>
            </div>

            {/* Frequency Selector */}
            <div className="flex items-center justify-center gap-5 text-xs text-slate-300 pt-0.5">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="freq"
                  checked={frequency === "weekly"}
                  onChange={() => setFrequency("weekly")}
                  className="text-brand-electric focus:ring-brand-electric"
                />
                <span>Weekly Executive Digest</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="freq"
                  checked={frequency === "daily"}
                  onChange={() => setFrequency("daily")}
                  className="text-brand-electric focus:ring-brand-electric"
                />
                <span>Daily Breaking Alerts</span>
              </label>
            </div>

            {status === "error" && (
              <div className="flex items-center justify-center gap-2 rounded-lg bg-red-900/40 border border-red-500/40 p-2 text-xs text-red-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Privacy Statement */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>
                Zero spam. Strict privacy. Unsubscribe anytime with one click.
              </span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
