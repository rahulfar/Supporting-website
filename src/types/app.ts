export type AppCategory =
  | "Live Streaming & Party"
  | "Video Chat & Social"
  | "Live Entertainment"
  | "Voice & Video Social";

export type VerificationLabel =
  | "Verified from official listing"
  | "Verified from official policy"
  | "Check current platform policy"
  | "Not independently verified";

export interface SourceReference {
  label: string;
  url: string;
  type: "official_website" | "play_store" | "app_store" | "help_center" | "agency_info";
}

export interface VerifiedField {
  value: string;
  status: VerificationLabel;
  note?: string;
}

export interface StreamingApp {
  id: string;
  name: string;
  shortName: string;
  alternateNames: string[];
  slug: string; // e.g. "vone-app-review"
  compareKey: string; // e.g. "vone"
  logo: string;
  tagline: string;
  description: string;
  category: AppCategory;
  developer: string;
  officialWebsite: string | null;
  playStoreUrl: string | null;
  appStoreUrl: string | null;
  supportedCountries: string;
  indiaAvailability: VerifiedField;
  hostEligibility: VerifiedField;
  earningModel: VerifiedField;
  giftSystem: VerifiedField;
  withdrawalMethods: VerifiedField;
  minimumWithdrawal: VerifiedField;
  agencyAvailability: VerifiedField;
  safetyInformation: VerifiedField;
  /** Always null unless independently verified from a live primary source */
  verifiedRating: number | null;
  ratingLabel: string;
  /** Editorial review rank order for India focus (transparently based on documentation & accessibility, not fabricated income) */
  editorialRank: number;
  livengageHubPath: string | null;
  livengageSupported: boolean;
  howToJoinSlug: string | null;
  keyFeatures: string[];
  advantages: string[];
  disadvantages: string[];
  userSuitability: string[];
  sourceReferences: SourceReference[];
  lastUpdated: string; // ISO date e.g. "2026-11-27"
}

export interface CTASettings {
  siteName: string;
  livengageBaseUrl: string;
  whatsappNumber: string;
  supportEmail: string;
  defaultHostPath: string;
  defaultAgentPath: string;
}
