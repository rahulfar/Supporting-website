import type { SourceReference } from "./app";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  shortBio: string;
  bio: string[];
  expertise: string[];
  methodologyNote: string;
  lastUpdated: string;
}

export interface AppReviewContent {
  appId: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  targetKeywords: string[];
  authorSlug: string;
  lastUpdated: string;
  introduction: string[];
  whatIsApp: string[];
  howItWorks: string[];
  howHostsEarn: string[];
  giftAndCoinSystem: string[];
  agencyRequirementsDetail: string[];
  safetyAndPrivacyDetail: string[];
  finalVerdict: string[];
  faqs: FAQItem[];
  relatedComparisonSlugs: string[];
}

export type GuideCategory =
  | "Name Change & Rebrand"
  | "Safety & Legitimacy"
  | "Payouts & Withdrawals"
  | "Privacy & Eligibility";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
    tone: "info" | "warning" | "neutral";
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  category: GuideCategory;
  authorSlug: string;
  lastUpdated: string;
  readingTime: string;
  excerpt: string;
  intro: string[];
  sections: GuideSection[];
  faqs: FAQItem[];
  relatedAppSlugs: string[];
  relatedGuideSlugs: string[];
  sources: SourceReference[];
  livengageHubPath?: string;
}

export interface RoundupPageData {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  authorSlug: string;
  lastUpdated: string;
  intro: string[];
  appIds: string[];
  rankingNotes: Record<string, string>;
  eligibilitySummary: string[];
  earningModelOverview: string[];
  payoutGuidance: string[];
  selectionGuide: { title: string; detail: string }[];
  faqs: FAQItem[];
  relatedLinks: { label: string; href: string }[];
}

export interface HowToJoinGuide {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  appId: string | null;
  authorSlug: string;
  lastUpdated: string;
  intro: string[];
  steps: { title: string; detail: string }[];
  requiredDocuments: string[];
  hostEligibility: string[];
  independentVsAgency: {
    independent: string[];
    agency: string[];
  };
  commonProblems: { problem: string; resolution: string }[];
  safetyReminders: string[];
  livengageHubPath: string;
  faqs: FAQItem[];
  sources: SourceReference[];
}
