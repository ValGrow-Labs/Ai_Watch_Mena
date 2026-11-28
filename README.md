# AI WATCH MENA — Professional AI News & Research Platform

> **Domain:** [aiwatchmena.com](https://aiwatchmena.com)  
> **Tagline:** *"Tracking Artificial Intelligence Across the Middle East."*

AI Watch MENA is an editorial news and research publication tracking artificial intelligence policy, sovereign compute infrastructure, foundation models, and venture investments across Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, and Jordan.

---

## 🏛️ Brand Identity & Color Palette

- **Midnight Navy:** `#101B2D` — Primary branding, header, dark sections
- **Deep Navy:** `#17263C` — Section contrast & visual depth
- **Electric Blue:** `#2878F0` — Primary interactive accent, highlights, CTAs
- **Bright Blue:** `#3B82F6` — Signal nodes, badges, hover accents
- **White:** `#FFFFFF` — Editorial content cards and article typography
- **Light Background:** `#F4F7FB` — Clean editorial canvas
- **Slate Grey:** `#64748B` — Sub-labels, reading times, metadata
- **Border Grey:** `#E2E8F0` — Minimal borders
- **Soft Blue:** `#EAF2FF` — Pill badges and callout highlights
- **Dark Text:** `#182438` — High-contrast editorial body text

---

## 🌐 Platform Architecture

Built with modern **Next.js (App Router)**, **React 18**, **TypeScript**, and **Tailwind CSS**.

### Main Navigation & Layout
- **Brand Logo:** Modern text-based logo (`AI WATCH` + `MENA` pill + signal-wave node with pulse animation).
- **Navigation Menu:** Home, Latest News, AI Research, Countries, Industry, About Us, Contact.
- **Sticky Header:** Compact on scroll with global edition indicator.
- **Breaking News Ticker:** Real-time ticker with pause/play controls, country badges, and direct links.
- **Global Search Modal:** Instant search (`Ctrl+K` / `Cmd+K`) across articles, research reports, countries, and industries.
- **Newsletter Subscription:** Interactive stateful subscription with daily/weekly briefing options, email validation, and local persistence.
- **Footer:** Editorial charter, links, 8 country pills, 8 industry verticals, and legal policies.

---

## 📰 Homepage Sections

1. **Hero Section:** "Tracking the Future of AI Across MENA" with digital regional map, animated connection arcs, live regional radar snapshot, and prominent CTAs.
2. **Top Stories:** Lead dispatch + 3 smaller editorial cards with consistent dimensions, category labels, reading times, and authors.
3. **Latest AI Developments:** Interactive category tabs (`AI Innovation`, `Government & Policy`, `AI Startups`, `Technology`, `Investment`, `Research & Development`) with live filtering.
4. **MENA Country Watch:** Interactive regional SVG map with country nodes and real-time inspector for all 8 nations.
5. **AI Research & Insights:** Featured flagship study, whitepaper previews, executive summaries, empirical metrics, and downloadable briefings.
6. **Industry Spotlight:** 8 macroeconomic sectors (`Healthcare AI`, `Financial Technology`, `Smart Cities`, `Energy & Oil`, `Education`, `Transportation`, `Government & Public Services`, `Manufacturing`).
7. **AI Business & Investment:** Financial-news-style transaction cards for verified sovereign funds, venture rounds, and corporate JVs.
8. **Newsletter Subscription:** Executive briefing signup with instant confirmation.
9. **Dark Navy Footer:** Complete editorial links and ethical disclosures.

---

## 📄 Dedicated Functional Pages

- **`/news`**: News Listing with live search, country filter, category tabs, and Load More pagination.
- **`/news/[slug]`**: Full editorial article with drop cap, byline, reading time, executive takeaways callout, and related coverage.
- **`/research`**: Research Hub with category filters, demonstration notices, and briefing downloads.
- **`/research/[slug]`**: Deep dive report page with executive summary, empirical benchmark statistics, methodology, and direct text/PDF briefing download.
- **`/countries`**: Regional Watch hub covering all 8 MENA economies with interactive radar map.
- **`/countries/[slug]`**: Dedicated country dossier (Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Egypt, Jordan) featuring national AI strategies (SDAIA, UAE AI Strategy 2031, etc.), key initiatives, academic hubs, and local news.
- **`/industry`**: Industry hub for 8 sectors.
- **`/industry/[slug]`**: Detailed industry deep-dive with regional transformation analyses, use case patterns, and flagship initiatives.
- **`/about`**: Editorial charter, mission, code of ethics, regional bureaus (Riyadh, Abu Dhabi/Dubai, Doha, Cairo).
- **`/contact`**: Interactive editorial contact form with category selection, press desk emails, and bureau locations.
- **`/privacy` & `/terms`**: Comprehensive legal and data protection policies.

---

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```
