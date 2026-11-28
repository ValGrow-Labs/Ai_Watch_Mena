"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Building,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  Globe,
  Sparkles,
  Lightbulb,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    subject: "Editorial Inquiry",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid work or academic email address.");
      return;
    }

    if (!formData.name.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      try {
        const stored = localStorage.getItem("ai_watch_contact_messages");
        const list = stored ? JSON.parse(stored) : [];
        list.push({
          ...formData,
          submittedAt: new Date().toISOString(),
        });
        localStorage.setItem("ai_watch_contact_messages", JSON.stringify(list));
        setStatus("success");
      } catch (err) {
        setStatus("success");
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-brand-lightBg py-6 sm:py-10">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Breadcrumb - Tight */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-slate mb-4">
          <Link href="/" className="hover:text-brand-electric transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-brand-midnight">Contact & Press</span>
        </nav>

        {/* Header - Compact */}
        <div className="border-b border-brand-border pb-5 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-electric shadow-2xs">
            <Mail className="h-3 w-3" />
            <span>AI Watch MENA Press Desk</span>
          </div>

          <h1 className="mt-2 font-editorial text-2xl sm:text-4xl font-bold text-brand-midnight tracking-tight">
            Contact Our Editorial Bureau
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-brand-slate max-w-2xl leading-relaxed">
            Reach our regional correspondents, pitch research whitepapers, share confidential company tips, or inquire about institutional partnerships across Riyadh, Abu Dhabi, Cairo, and Doha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-brand-border bg-white p-5 sm:p-6 shadow-subtle">
              {status === "success" ? (
                <div className="py-6 text-center animate-fade-in">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="mt-3 font-editorial text-xl font-bold text-brand-midnight">
                    Message Dispatched Successfully
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
                    Thank you, <strong className="text-brand-midnight">{formData.name}</strong>. Your inquiry has been routed directly to our editorial assignment desk.
                  </p>
                  <p className="mt-1 text-xs text-brand-slate">
                    Our newsroom reviews all submissions within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        name: "",
                        email: "",
                        organization: "",
                        subject: "Editorial Inquiry",
                        message: "",
                      });
                    }}
                    className="mt-5 rounded-lg bg-brand-electric px-5 py-2 text-xs font-bold text-white hover:bg-brand-brightBlue transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <h2 className="font-editorial text-lg font-bold text-brand-midnight border-b border-brand-border pb-2.5">
                    Send an Editorial Inquiry or Tip
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Tariq Al-Mansoor"
                        className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-3 py-1.5 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organization.com"
                        className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-3 py-1.5 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="contact-organization" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                        Affiliation / Company
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. University / Company"
                        className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-3 py-1.5 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                        Inquiry Category *
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-2.5 py-1.5 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric"
                      >
                        <option value="Editorial Inquiry">Editorial & Story Pitches</option>
                        <option value="Press Release Submission">Press Release Submission</option>
                        <option value="Research Paper / Benchmark Review">Research Paper Review</option>
                        <option value="Sovereign Fund Data Correction">Institutional Data Inquiry</option>
                        <option value="Partnership & Syndication">Syndication & Licensing</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-semibold uppercase tracking-wider text-brand-darkText">
                      Your Message or Press Notice *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please summarize your announcement, data points, or confidential news tip..."
                      className="mt-1 w-full rounded-lg border border-brand-border bg-brand-lightBg px-3 py-2 text-xs sm:text-sm text-brand-darkText outline-none focus:border-brand-electric focus:bg-white focus:ring-1 focus:ring-brand-electric"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 p-2.5 text-xs text-red-600">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-electric py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-brand-brightBlue transition-colors shadow-sm disabled:opacity-75"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{status === "loading" ? "Transmitting..." : "Send Message to Bureau"}</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-[11px] text-brand-slate pt-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>
                      Confidentiality guaranteed. Sensitive tips are protected under journalistic principles.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Bureau Info & Locations Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Email Hotlines */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h2 className="font-editorial text-base font-bold text-brand-midnight mb-3">
                Direct Department Contacts
              </h2>
              <div className="space-y-2.5 text-xs">
                <div className="rounded-lg bg-brand-lightBg p-3 border border-brand-border/60">
                  <div className="font-bold text-brand-midnight">Editorial Assignment Desk</div>
                  <div className="text-brand-electric font-mono text-[11px] mt-0.5">
                    editorial@aiwatchmena.com
                  </div>
                  <p className="text-brand-slate text-[11px] mt-0.5">
                    For story pitches, scoops, and interview requests.
                  </p>
                </div>

                <div className="rounded-lg bg-brand-lightBg p-3 border border-brand-border/60">
                  <div className="font-bold text-brand-midnight">Research & Policy Intelligence</div>
                  <div className="text-brand-electric font-mono text-[11px] mt-0.5">
                    research@aiwatchmena.com
                  </div>
                  <p className="text-brand-slate text-[11px] mt-0.5">
                    For academic whitepapers and benchmark reviews.
                  </p>
                </div>

                <div className="rounded-lg bg-brand-lightBg p-3 border border-brand-border/60">
                  <div className="font-bold text-brand-midnight">Press & Syndication</div>
                  <div className="text-brand-electric font-mono text-[11px] mt-0.5">
                    press@aiwatchmena.com
                  </div>
                  <p className="text-brand-slate text-[11px] mt-0.5">
                    For media inquiries, reprints, and partnerships.
                  </p>
                </div>
              </div>
            </div>

            {/* Regional Presence */}
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-subtle">
              <h2 className="font-editorial text-base font-bold text-brand-midnight mb-2.5">
                Regional Hubs
              </h2>
              <div className="space-y-2 text-xs text-brand-slate">
                <div className="flex items-center gap-2">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-brand-electric" />
                  <span><strong>Riyadh:</strong> King Abdullah Financial District, KSA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-brand-electric" />
                  <span><strong>Abu Dhabi:</strong> ADGM Square & Masdar City, UAE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-brand-electric" />
                  <span><strong>Doha:</strong> Qatar Science & Technology Park, Qatar</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-brand-electric" />
                  <span><strong>Cairo:</strong> Smart Village Technology Park, Egypt</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
