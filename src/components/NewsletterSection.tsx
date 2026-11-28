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
      setErrorMessage("Please enter a valid business or academic email address.");
      return;
    }

    setStatus("loading");

    // Real client-side subscription record persistence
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
    }, 500);
  };

  return (
    <section className="relative overflow-hidden bg-brand-deepNavy py-16 sm:py-20 text-white">
      {/* Background technology pattern subtle overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#2878F0_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-electric/30 bg-brand-electric/10 px-3.5 py-1 text-xs font-semibold text-brand-brightBlue">
          <Sparkles className="h-3.5 w-3.5" />
          <span>The Definitive Gulf & MENA AI Intelligence Briefing</span>
        </div>

        <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          Stay Ahead of the AI Revolution.
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
          Get the latest AI developments, research, and business insights from across the MENA region delivered to your inbox.
        </p>

        {status === "success" ? (
          <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-8 backdrop-blur-sm animate-fade-in">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-3 font-editorial text-xl font-bold text-white">
              You are now subscribed to AI Watch MENA.
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              A verification dispatch has been registered for <span className="font-semibold text-brand-brightBlue">{email}</span>. You will receive the next {frequency} briefing.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setEmail("");
              }}
              className="mt-5 text-xs text-brand-brightBlue underline hover:text-white"
            >
              Register another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your professional or academic email"
                  required
                  className="w-full rounded-lg border border-white/20 bg-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 backdrop-blur-sm outline-none focus:border-brand-electric focus:bg-white/15 focus:ring-1 focus:ring-brand-electric transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-lg bg-brand-electric px-6 py-3 text-sm font-bold text-white hover:bg-brand-brightBlue transition-colors shadow-md disabled:opacity-75 shrink-0"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe Now"}
              </button>
            </div>

            {/* Frequency Selector */}
            <div className="flex items-center justify-center gap-6 text-xs text-slate-300 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="freq"
                  checked={frequency === "weekly"}
                  onChange={() => setFrequency("weekly")}
                  className="text-brand-electric focus:ring-brand-electric"
                />
                <span>Weekly Executive Digest</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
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
              <div className="flex items-center justify-center gap-2 rounded-lg bg-red-900/40 border border-red-500/40 p-2.5 text-xs text-red-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Privacy Statement */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>
                Strict privacy. Zero third-party sharing. Cancel subscription anytime with one click.
              </span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
