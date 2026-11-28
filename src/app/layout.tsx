import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI WATCH MENA — Tracking Artificial Intelligence Across the Middle East",
  description:
    "The premier news and research intelligence platform tracking sovereign artificial intelligence, Arabic foundation models, compute infrastructure, and venture investments across Saudi Arabia, UAE, Qatar, Egypt, and the MENA region.",
  keywords: [
    "AI Watch MENA",
    "Middle East Artificial Intelligence",
    "MENA AI News",
    "Saudi AI PIF SDAIA",
    "UAE Falcon LLM G42",
    "Qatar QCRI Fanar",
    "Arabic Large Language Models",
    "Sovereign Compute MENA",
    "GCC AI Investments",
  ],
  authors: [{ name: "AI Watch MENA Editorial Intelligence Unit" }],
  openGraph: {
    title: "AI WATCH MENA — Tracking Artificial Intelligence Across the Middle East",
    description:
      "Tracking artificial intelligence developments, sovereign policies, research breakthroughs, and venture investments across Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, and Jordan.",
    url: "https://aiwatchmena.com",
    siteName: "AI WATCH MENA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI WATCH MENA — Tracking Artificial Intelligence Across the Middle East",
    description:
      "The definitive publication for artificial intelligence policies, research benchmarks, and business adoption across MENA.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-lightBg text-brand-darkText antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
