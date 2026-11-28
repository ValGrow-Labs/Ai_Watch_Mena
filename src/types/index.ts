export type NewsCategory =
  | "AI Innovation"
  | "Government & Policy"
  | "AI Startups"
  | "Technology"
  | "Investment"
  | "Research & Development";

export type MenaCountry =
  | "Saudi Arabia"
  | "United Arab Emirates"
  | "Qatar"
  | "Bahrain"
  | "Kuwait"
  | "Oman"
  | "Egypt"
  | "Jordan"
  | "Regional";

export type IndustrySector =
  | "Healthcare AI"
  | "Financial Technology"
  | "Smart Cities"
  | "Energy & Oil"
  | "Education"
  | "Transportation"
  | "Government & Public Services"
  | "Manufacturing";

export interface ArticleAuthor {
  name: string;
  role: string;
  avatar?: string;
  location?: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  category: NewsCategory;
  country: MenaCountry;
  industry?: IndustrySector;
  author: ArticleAuthor;
  publishDate: string;
  readTime: string;
  imageUrl: string;
  imageCaption?: string;
  inSimpleTerms?: string;
  isHeroFeatured?: boolean;
  isTopStory?: boolean;
  isTrending?: boolean;
  tags: string[];
  relatedSlugs?: string[];
}

export interface ResearchReport {
  id: string;
  slug: string;
  title: string;
  category: "Industry Report" | "Government Strategy" | "Market Analysis" | "Investment Trends" | "Regional Adoption";
  summary: string;
  executiveSummary: string[];
  keyFindings: {
    stat: string;
    label: string;
    context: string;
  }[];
  methodology: string;
  publishDate: string;
  pages: number;
  readTime: string;
  leadAuthor: string;
  coverImage: string;
  downloadFilename: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface CountryProfile {
  id: string;
  slug: string;
  name: string;
  arabicName: string;
  flagCode: string;
  capital: string;
  heroTagline: string;
  overview: string;
  coordinates: {
    x: number; // percentage on regional map
    y: number;
  };
  nationalStrategy: {
    title: string;
    yearLaunched: string;
    leadAgency: string;
    primaryGoals: string[];
  };
  keyInitiatives: {
    title: string;
    organization: string;
    description: string;
  }[];
  topInstitutions: {
    name: string;
    type: "Academic" | "Government Hub" | "Research Lab" | "Accelerator";
    focus: string;
  }[];
  featuredSectors: string[];
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
}

export interface IndustryProfile {
  id: string;
  slug: string;
  title: string;
  arabicTitle: string;
  shortDescription: string;
  fullOverview: string;
  regionalTransformation: string;
  iconName: string;
  marketSizeProjection?: string;
  keyUseCases: {
    title: string;
    description: string;
    regionalExample: string;
  }[];
  leadingInitiatives: string[];
  challengesAndOutlook: string;
}

export interface InvestmentDeal {
  id: string;
  companyName: string;
  sector: string;
  country: MenaCountry;
  fundingRound: string;
  amount: string;
  leadInvestors: string[];
  headline: string;
  summary: string;
  date: string;
}

export interface TickerItem {
  id: string;
  headline: string;
  category: string;
  country: string;
  timeAgo: string;
  link: string;
}
