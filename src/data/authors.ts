import type { AuthorProfile } from "@/types/review";

export const AUTHORS: AuthorProfile[] = [
  {
    slug: "editorial-research-desk",
    name: "LiveAppCompare Editorial Research Desk",
    role: "Platform Documentation & Market Research Team",
    shortBio:
      "Compiles structured, source-backed comparisons of live-streaming applications available to Indian creators using official store listings, published platform policies, and verifiable agency documentation.",
    bio: [
      "The LiveAppCompare Editorial Research Desk maintains our centralized database of live-streaming apps, feature comparisons, and India-focused onboarding guides. Rather than publishing anonymous star ratings or unverified income claims, our desk relies strictly on primary sources such as Google Play and Apple App Store listings, official developer websites, published Terms of Service, and official help centers.",
      "Whenever a platform does not publicly disclose exact withdrawal thresholds, host commission rates, or regional payout rails outside authenticated accounts, our team explicitly labels those fields as 'Check current platform policy' or 'Not independently verified' so prospective hosts can make informed decisions.",
    ],
    expertise: [
      "Live-streaming app catalog & store verification",
      "Virtual gifting and creator economy mechanics",
      "India regional app naming & storefront tracking",
      "Independent vs. agency host onboarding workflows",
    ],
    methodologyNote:
      "Every page is reviewed against our Editorial Policy and stamped with a last-updated date. We do not publish fabricated first-hand earnings screenshots or unverified testimonials.",
    lastUpdated: "2026-11-27",
  },
  {
    slug: "policy-verification-desk",
    name: "Platform Safety & Payout Policy Desk",
    role: "Compliance, Privacy & Withdrawal Policy Analysis",
    shortBio:
      "Focuses on 18+ age eligibility, KYC verification rules, personal privacy controls, payment processor safety, and red-flag detection across live-streaming apps in India.",
    bio: [
      "The Platform Safety & Payout Policy Desk audits safety guidelines, community standards, age restrictions, and withdrawal mechanics across social live-streaming apps. Our goal is to help prospective Indian hosts protect their personal identity, avoid lookalike APK downloads, and recognize misleading income promises.",
      "All safety and payout guides reference official help centers and platform terms wherever available, and clearly flag areas where policies vary by country or change without advance notice.",
    ],
    expertise: [
      "18+ age verification and KYC compliance",
      "Personal privacy & broadcast safety practices",
      "Payment rail verification and anti-scam checklists",
      "Agency contract transparency & disclosures",
    ],
    methodologyNote:
      "Safety articles are informational guides based on published platform documentation and are not legal or financial advice.",
    lastUpdated: "2026-11-27",
  },
];

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}
