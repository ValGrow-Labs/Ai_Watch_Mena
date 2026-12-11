"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import BreakingTicker from "@/components/BreakingTicker";
import SearchModal from "@/components/SearchModal";
import NewsletterModal from "@/components/NewsletterModal";
import { NewsArticle } from "@/types";
import { Search, Menu, X, Mail, Globe } from "lucide-react";

interface HeaderProps {
  /** Central CMS articles for the search modal (from server code). */
  cmsArticles?: NewsArticle[];
}

export default function Header({ cmsArticles = [] }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Latest News", href: "/news" },
    { name: "AI Research", href: "/research" },
    { name: "Countries", href: "/countries" },
    { name: "Industry", href: "/industry" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top micro bar - Full width with edge padding */}
      <div className="bg-brand-midnight text-white text-[11px] font-medium border-b border-white/10 hidden md:block">
        <div className="w-full flex items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16 py-1">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Globe className="h-3 w-3 text-brand-electric" />
              Edition: Middle East & North Africa (MENA)
            </span>
            <span className="text-white/20">|</span>
            <span className="text-slate-400">
              Tracking: Saudi Arabia • UAE • Qatar • Bahrain • Kuwait • Oman • Egypt • Jordan
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-300">
            <span className="text-slate-400">
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="text-white/20">|</span>
            <button
              onClick={() => setSearchOpen(true)}
              className="hover:text-white transition-colors flex items-center gap-1 text-[11px]"
              aria-label="Open search dialog"
            >
              <kbd className="bg-white/10 px-1 py-0.5 rounded text-[10px]">Ctrl+K</kbd> Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header - Full width edge to edge */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white border-b border-brand-border ${
          isScrolled ? "shadow-header py-2" : "py-2.5 sm:py-3"
        }`}
      >
        <div className="w-full flex items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Logo on the Left */}
          <div className="flex items-center">
            <BrandLogo />
          </div>

          {/* Navigation Menu in the Centre (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors rounded-md ${
                    isActive
                      ? "text-brand-electric font-bold bg-brand-softBlue/60"
                      : "text-brand-darkText hover:text-brand-electric hover:bg-slate-50"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-electric rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border text-brand-darkText hover:border-brand-electric hover:bg-brand-softBlue hover:text-brand-electric transition-colors"
              aria-label="Search articles and research"
              title="Search AI Watch MENA (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            {/* Subscribe Button */}
            <button
              onClick={() => setNewsletterOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-brand-electric px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-brand-brightBlue transition-colors"
              aria-label="Subscribe to intelligence briefing"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Subscribe</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border text-brand-darkText hover:bg-slate-100 lg:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 text-brand-midnight" />
              ) : (
                <Menu className="h-4 w-4 text-brand-midnight" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-brand-border bg-white px-4 sm:px-8 py-3 lg:hidden animate-fade-in shadow-xl">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-softBlue text-brand-electric"
                        : "text-brand-darkText hover:bg-slate-50"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-electric" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-brand-border flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setNewsletterOpen(true);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-electric py-2 text-xs font-bold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Subscribe to Intelligence Briefing</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-border py-1.5 text-xs font-semibold text-brand-darkText"
              >
                <Search className="h-3 w-3" />
                <span>Search Coverage</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Breaking News Ticker (Full width directly below Navigation) */}
      <BreakingTicker />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        cmsArticles={cmsArticles}
      />

      {/* Newsletter Modal */}
      <NewsletterModal
        isOpen={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
      />
    </>
  );
}
