import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getExtraCmsArticles, toCardArticle } from "@/lib/news";

// The header's search includes Central CMS articles, so every page regenerates at most every 60 s.
export const revalidate = 60;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#101B2D",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aiwatchmena.com"),
  title: {
    default: "AI WATCH MENA — Tracking Artificial Intelligence Across the Middle East",
    template: "%s | AI WATCH MENA",
  },
  description:
    "The premier independent news and research platform tracking sovereign artificial intelligence, Arabic foundation models, clean-energy compute infrastructure, and venture investments across Saudi Arabia, UAE, Qatar, Egypt, and the MENA region.",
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
  creator: "AI Watch MENA",
  publisher: "AI Watch MENA",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://aiwatchmena.com",
  },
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Central CMS articles for the header search ([] when the CMS is off or unreachable)
  const cmsSearchArticles = (await getExtraCmsArticles()).map(toCardArticle);

  // Global Schema.org JSON-LD
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://aiwatchmena.com/#website",
        url: "https://aiwatchmena.com",
        name: "AI WATCH MENA",
        description: "Tracking Artificial Intelligence Across the Middle East",
        potentialAction: [
          {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: "https://aiwatchmena.com/news?q={search_term_string}",
            },
            "query-input": "required name=search_term_string",
          },
        ],
      },
      {
        "@type": "NewsMediaOrganization",
        "@id": "https://aiwatchmena.com/#organization",
        name: "AI WATCH MENA",
        url: "https://aiwatchmena.com",
        logo: {
          "@type": "ImageObject",
          url: "https://aiwatchmena.com/logo.png",
          caption: "AI WATCH MENA Logo",
        },
        sameAs: [
          "https://x.com",
          "https://linkedin.com",
          "https://youtube.com",
        ],
      },
    ],
  };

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-lightBg text-brand-darkText antialiased">
        <Header cmsArticles={cmsSearchArticles} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
