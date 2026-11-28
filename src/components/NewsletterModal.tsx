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
    }, 500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Subscribe to AI Watch MENA"
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-midnight/70 p-3.5 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 rounded-full p-1 text-brand-slate hover:bg-slate-100 transition-colors"
          aria-label="Close newsletter modal"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "success" ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-3 font-editorial text-xl font-bold text-brand-midnight">
              Subscription Confirmed
            </h3>
            <p className="mt-1.5 text-xs text-brand-slate">
              Thank you for subscribing with <span className="text-brand-electric font-semibold">{email}</span>.
            </p>
            <p className="mt-1 text-[11px] text-brand-slate">
              You will receive our executive {frequency} briefing.
            </p>
            <button
              onClick={onClose}
              className="mt-4 inline-flex rounded-lg bg-brand-electric px-5 py-2 text-xs font-semibold text-white hover:bg-brand-brightBlue transition-colors"
            >
              Back to Platform
            </button>
          </div>
        ) : (
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-softBlue text-brand-electric">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-3 font-editorial text-xl font-bold text-brand-midnight">
              Stay Ahead of the AI Revolution
            </h3>
            <p className="mt-1.5 text-xs text-brand-slate leading-relaxed">
              Verified artificial intelligence developments, research briefings, and investment analysis from across Saudi Arabia, UAE, Qatar, Egypt, and the MENA region.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                  Briefing Frequency
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFrequency("weekly")}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      frequency === "weekly"
                        ? "border-brand-electric bg-brand-softBlue text-brand-electric font-semibold"
                        : "border-brand-border text-brand-slate hover:bg-slate-50"
                    }`}
                  >
                    Weekly Digest (Sundays)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("daily")}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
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
                <label htmlFor="modal-email-input" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                  Email Address
                </label>
                <input
                  id="modal-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  required
                  className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-3 py-2 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric transition-all"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-1.5 rounded-lg bg-red-50 p-2 text-xs text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-lg bg-brand-electric py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-brand-brightBlue transition-colors shadow-sm disabled:opacity-70 flex items-center justify-center gap-1.5"
              >
                {status === "loading" ? "Registering..." : "Subscribe to AI Watch MENA"}
              </button>

              <div className="flex items-center gap-1 text-[11px] text-brand-slate pt-0.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>
                  Zero spam. Unsubscribe anytime with one click.
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
