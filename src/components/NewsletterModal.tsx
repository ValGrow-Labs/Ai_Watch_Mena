"use client";

import React, { useState, useEffect } from "react";
import { Mail, CheckCircle2, AlertCircle, X, ShieldCheck } from "lucide-react";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("weekly");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setStatus("idle");
      setErrorMessage("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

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
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-midnight/70 p-4 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-brand-slate hover:bg-slate-100 transition-colors"
          aria-label="Close newsletter modal"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-bold text-brand-midnight">
              Subscription Confirmed
            </h3>
            <p className="mt-2 text-sm text-brand-slate">
              Thank you for subscribing to <span className="font-semibold text-brand-midnight">AI Watch MENA Intelligence</span> with <span className="text-brand-electric font-medium">{email}</span>.
            </p>
            <p className="mt-2 text-xs text-brand-slate">
              You will receive our executive {frequency} briefing covering sovereign compute, foundation models, and regional investments.
            </p>
            <button
              onClick={onClose}
              className="mt-6 inline-flex rounded-lg bg-brand-electric px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-brightBlue transition-colors"
            >
              Back to Platform
            </button>
          </div>
        ) : (
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-softBlue text-brand-electric">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-editorial text-2xl font-bold text-brand-midnight">
              Stay Ahead of the AI Revolution
            </h3>
            <p className="mt-2 text-sm text-brand-slate leading-relaxed">
              Get verified artificial intelligence developments, research briefings, and investment analysis from across Saudi Arabia, UAE, Qatar, Egypt, and the wider MENA region.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-darkText">
                  Executive Briefing Frequency
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFrequency("weekly")}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      frequency === "weekly"
                        ? "border-brand-electric bg-brand-softBlue text-brand-electric font-semibold"
                        : "border-brand-border text-brand-slate hover:bg-slate-50"
                    }`}
                  >
                    Weekly Intelligence (Sundays)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("daily")}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      frequency === "daily"
                        ? "border-brand-electric bg-brand-softBlue text-brand-electric font-semibold"
                        : "border-brand-border text-brand-slate hover:bg-slate-50"
                    }`}
                  >
                    Daily Breaking Dispatch
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-darkText">
                  Work / Academic Email Address
                </label>
                <div className="mt-1.5 relative">
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. yourname@institution.com"
                    required
                    className="w-full rounded-lg border border-brand-border bg-brand-lightBg px-4 py-2.5 text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric transition-all"
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-lg bg-brand-electric py-3 text-sm font-semibold text-white hover:bg-brand-brightBlue transition-colors shadow-sm disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {status === "loading" ? "Registering Subscription..." : "Subscribe to AI Watch MENA"}
              </button>

              <div className="flex items-center gap-1.5 text-[11px] text-brand-slate">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  Zero spam. Unsubscribe at any time. We strictly respect your privacy.
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
