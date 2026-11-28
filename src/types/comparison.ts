import type { FAQItem } from "./review";

export interface ComparisonPair {
  slug: string; // e.g. "vone-vs-chill-chat"
  appAId: string;
  appBId: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  authorSlug: string;
  lastUpdated: string;
  intro: string[];
  beginnerVerdict: string;
  indianHostVerdict: string;
  finalVerdict: string[];
  faqs: FAQItem[];
  featured: boolean;
}

export interface ComparisonAttributeRow {
  key: string;
  label: string;
  appAValue: string;
  appAStatus: string;
  appBValue: string;
  appBStatus: string;
}
