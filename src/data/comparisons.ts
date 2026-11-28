import type { ComparisonPair } from "@/types/comparison";
import { getAppByCompareKey, getAppById } from "./apps";

export const FEATURED_COMPARISONS: ComparisonPair[] = [
  {
    slug: "vone-vs-chill-chat",
    appAId: "vone",
    appBId: "chill-chat",
    title: "Vone vs Chill Chat: Full Comparison for Indian Hosts",
    seoTitle: "Vone vs Chill Chat: Features, Host Earnings, Payouts & Safety Compared",
    seoDescription:
      "Compare Vone (Poppo Live) vs Chill Chat (Chamet) side by side. Explore live broadcasting vs 1-on-1 video chat, store verification, host eligibility, and India agency options.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "Vone (Poppo Live) and Chill Chat (Chamet) are two of the most frequently compared platforms among prospective live-streaming hosts in India. Both rely on mobile virtual gifting economies and 18+ identity-verified host accounts, yet they differ noticeably in core interaction format and storefront clarity.",
      "This side-by-side comparison pulls directly from our centralized verified app database so you can compare format, safety controls, agency support, and verification checklists without hype or fabricated income claims.",
    ],
    beginnerVerdict:
      "For most complete beginners in India, Vone (Poppo Live) is often easier to start with because multi-guest audio/video party rooms let new hosts practice speaking on-air alongside others without immediately jumping into 1-on-1 private video calls, and its Google Play package (com.love.vone) is straightforward to verify.",
    indianHostVerdict:
      "Both Vone and Chill Chat have strong awareness across Indian agency ecosystems (including Livengage's host onboarding hubs). Indian hosts who prefer public live shows and party rooms tend to prefer Vone, while hosts comfortable with 1-on-1 video calls often investigate Chill Chat / Chamet—provided they verify the exact official Play Store developer before installing.",
    finalVerdict: [
      "Choose Vone (Poppo Live) if you want clearer Google Play publisher verification in India, multi-seat party rooms, and PK live-broadcast formats.",
      "Explore Chill Chat (Chamet) only after checking the official store publisher and confirming that 1-on-1 video chat aligns with your personal privacy boundaries.",
    ],
    faqs: [
      {
        question: "Which pays more: Vone or Chill Chat?",
        answer:
          "Neither app publishes a guaranteed fixed host wage, and LiveAppCompare does not fabricate payout figures. Your earnings on either platform depend on viewer gifts, streaming consistency, and current in-app conversion policies.",
      },
      {
        question: "Are both Vone and Chill Chat free to join?",
        answer:
          "Yes—downloading official apps and applying for host onboarding should not require an upfront joining fee. Walk away from anyone demanding registration money.",
      },
      {
        question: "Can I get onboarding guidance for Vone or Chill Chat?",
        answer:
          "Yes. Independent agencies such as Livengage provide free registration guidance for both Vone and Chill Chat hosts in India via WhatsApp and web registration forms.",
      },
    ],
    featured: true,
  },
  {
    slug: "chill-chat-vs-niki-live",
    appAId: "chill-chat",
    appBId: "niki-live",
    title: "Chill Chat vs Niki Live: Which Live Streaming App Fits You Better?",
    seoTitle: "Chill Chat vs Niki Live: Host Format, Safety & India Onboarding Compared",
    seoDescription:
      "Detailed comparison of Chill Chat (Chamet) vs Niki Live for Indian creators. Compare 1-on-1 calls vs party rooms, Android store verification, and agency registration.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "Hosts comparing Chill Chat (Chamet) and Niki Live are usually deciding between a 1-on-1 video-chat-heavy format and a party-room / public live-broadcast environment.",
      "Both platforms appear across Indian host recruitment portals, making it essential to compare publisher verification, moderation controls, and host suitability objectively.",
    ],
    beginnerVerdict:
      "Niki Live offers a simpler Google Play verification path (com.nikilive.app, niki.live) and a public party-room layout that many first-time broadcasters find less intimidating than 1-on-1 video calls.",
    indianHostVerdict:
      "Indian Android hosts looking for emerging live-streaming rooms with less crowd saturation often shortlist Niki Live, whereas hosts who prefer 1-on-1 interactive conversations research Chill Chat / Chamet.",
    finalVerdict: [
      "Choose Niki Live if you prefer group party rooms, public live video streams, and a single verified Android store listing.",
      "Choose Chill Chat (Chamet) only if you specifically want 1-on-1 video chat features and verify the authentic store listing first.",
    ],
    faqs: [
      {
        question: "Is Niki Live safer than Chill Chat?",
        answer:
          "Safety on any live-streaming app depends heavily on publisher authenticity and your personal privacy habits. Niki Live has a single clear Google Play package (com.nikilive.app), while Chamet/Chill Chat naming overlap requires extra care during download.",
      },
      {
        question: "Can Indian hosts register on both platforms?",
        answer:
          "Hosts should check each platform's current exclusivity or agency contract rules before streaming on multiple apps simultaneously.",
      },
    ],
    featured: true,
  },
  {
    slug: "vone-vs-bigo-live",
    appAId: "vone",
    appBId: "bigo-live",
    title: "Vone vs Bigo Live: India Accessibility, Features & Creator Economy",
    seoTitle: "Vone vs Bigo Live: Features, Beans/Gifts & India Host Comparison",
    seoDescription:
      "Compare Vone (Poppo Live) and Bigo Live side by side. Review global scale, Diamonds-to-Beans mechanics, India store availability, and beginner host suitability.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "Bigo Live is one of the most established global live-streaming networks, while Vone (Poppo Live) has become a primary choice for Indian creators seeking accessible party rooms and local agency guidance.",
      "Comparing the two highlights a classic trade-off: massive global infrastructure and gaming categories versus India-centric onboarding accessibility.",
    ],
    beginnerVerdict:
      "Vone is generally more approachable for Indian beginners because its room culture and local onboarding guides are tailored to new hosts, whereas Bigo Live's large international broadcaster base creates steeper competition.",
    indianHostVerdict:
      "Indian hosts must first check Bigo Live's current official store availability and regional compliance in India. Vone maintains an active Google Play listing (com.love.vone) and widespread Indian agency support.",
    finalVerdict: [
      "Choose Vone if you are starting from India and want straightforward Android access plus active local agency support.",
      "Consider Bigo Live if it is officially accessible in your region and you bring established entertainment, music, or gaming performance skills for a global audience.",
    ],
    faqs: [
      {
        question: "Does Bigo Live use the same gift currency as Vone?",
        answer:
          "Both use virtual gifting economies, though Bigo Live formally documents a Diamonds (viewer) to Beans (host) model while Vone's exact point/coin ratios must be checked inside the Vone host wallet.",
      },
      {
        question: "Which app has stricter age verification?",
        answer:
          "Both platforms require hosts to be 18+ and complete identity/facial verification before withdrawing earnings.",
      },
    ],
    featured: true,
  },
  {
    slug: "poppo-live-vs-tango",
    appAId: "vone",
    appBId: "tango",
    title: "Poppo Live (Vone) vs Tango: Global Creator Payouts & Host Comparison",
    seoTitle: "Poppo Live (Vone) vs Tango: Host Monetization, Payouts & Safety Compared",
    seoDescription:
      "Side-by-side comparison of Poppo Live (Vone) vs Tango. Compare Coins-to-Diamonds payouts, web + mobile streaming, Help Center transparency, and India host fit.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "Creators comparing Poppo Live (accessed in India on Android via Vone) with Tango are weighing an agency-friendly mobile party-room platform against an independent global live-streaming network with both web and mobile support.",
      "Below we compare verified store details, payout infrastructure, and beginner friendliness.",
    ],
    beginnerVerdict:
      "Poppo Live (Vone) is often simpler for beginners who want step-by-step agency coaching, whereas Tango suits self-directed creators comfortable managing international payout wallets like Payoneer independently.",
    indianHostVerdict:
      "For Indian hosts, check both active withdrawal methods and currency conversion costs. Tango documents international payout providers via help.tango.me, while Vone hosts typically verify Indian wallet options inside the app or with an onboarding agency.",
    finalVerdict: [
      "Choose Poppo Live (Vone) for party-room community formats and India-focused agency support.",
      "Choose Tango if you value a public online Help Center, web-browser streaming access, and independent creator onboarding.",
    ],
    faqs: [
      {
        question: "Why does Poppo Live link to Vone in this comparison?",
        answer:
          "In India, Android users typically access the Poppo Live creator ecosystem via the Vone Play Store app (com.love.vone), while iOS listings globally use Poppo Live. See our Vone and Poppo Live explainer guide for full details.",
      },
      {
        question: "Is Tango available on both Android and iOS in India?",
        answer:
          "Tango is listed on Google Play (com.sgiggle.production) and tango.me on the web; iOS App Store availability varies by country and should be checked directly.",
      },
    ],
    featured: true,
  },
  {
    slug: "niki-live-vs-streamkar",
    appAId: "niki-live",
    appBId: "streamkar",
    title: "Niki Live vs StreamKar: South Asian Live Streaming Compared",
    seoTitle: "Niki Live vs StreamKar: Features, Talent Programs & India Suitability",
    seoDescription:
      "Compare Niki Live vs StreamKar for Indian broadcasters. Examine party rooms, Gems-to-Beans talent quotas, safety policies, and beginner suitability.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "Both Niki Live and StreamKar appeal strongly to South Asian live-streaming audiences, yet they have different community dynamics. StreamKar is known for structured talent competitions and Gems-to-Beans quotas, while Niki Live centers on accessible live video and group party rooms.",
    ],
    beginnerVerdict:
      "Beginners testing live streaming casually often prefer Niki Live's lower-pressure room environment before committing to competitive talent quotas.",
    indianHostVerdict:
      "Performers (singers, comedians, talk hosts) who thrive on South Asian leaderboard events may enjoy StreamKar, while newer Android hosts looking for Livengage onboarding support often start with Niki Live.",
    finalVerdict: [
      "Choose Niki Live for straightforward party-room onboarding and agency guidance.",
      "Choose StreamKar if you are a performance-focused entertainer aiming for structured South Asian talent events.",
    ],
    faqs: [
      {
        question: "Are both Niki Live and StreamKar available on Google Play in India?",
        answer:
          "Yes, both maintain official Google Play listings (com.nikilive.app for Niki Live and com.thankyo.hwgame for StreamKar).",
      },
    ],
    featured: false,
  },
  {
    slug: "mico-vs-superlive",
    appAId: "mico",
    appBId: "superlive",
    title: "MICO vs SuperLive: Social Discovery vs Pure Live Streaming",
    seoTitle: "MICO vs SuperLive: App Features, Store Support & Host Comparison",
    seoDescription:
      "Compare MICO and SuperLive for live-streaming creators. Explore Android & iOS availability, real-time translation, safety rules, and payout verification.",
    authorSlug: "editorial-research-desk",
    lastUpdated: "2026-11-27",
    intro: [
      "MICO and SuperLive both focus on international live video broadcasting with virtual gifting, though MICO adds social-feed moments and multi-platform iOS/Android store support.",
    ],
    beginnerVerdict:
      "MICO offers broader device flexibility (both Google Play and Apple App Store) and built-in chat translation, while SuperLive offers a simpler broadcast-only layout.",
    indianHostVerdict:
      "Neither platform publishes complete static INR payout tables publicly, so Indian hosts should inspect in-app wallet options before investing significant streaming time.",
    finalVerdict: [
      "Choose MICO if you use iOS or want social discovery features alongside live broadcasts.",
      "Choose SuperLive if you prefer a lightweight, broadcast-centered Android streaming interface.",
    ],
    faqs: [
      {
        question: "Do MICO and SuperLive require 18+ verification?",
        answer:
          "Yes, both enforce 18+ age eligibility and identity checks before allowing creators to cash out virtual gifts.",
      },
    ],
    featured: false,
  },
];

export function resolveComparisonBySlug(slug: string): ComparisonPair | null {
  const exact = FEATURED_COMPARISONS.find((c) => c.slug === slug);
  if (exact) return exact;

  // Dynamic fallback for any "<appA>-vs-<appB>" combination
  const parts = slug.split("-vs-");
  if (parts.length !== 2) return null;

  const appA = getAppByCompareKey(parts[0]);
  const appB = getAppByCompareKey(parts[1]);
  if (!appA || !appB || appA.id === appB.id) return null;

  return {
    slug: `${appA.compareKey}-vs-${appB.compareKey}`,
    appAId: appA.id,
    appBId: appB.id,
    title: `${appA.name} vs ${appB.name}: Side-by-Side Comparison`,
    seoTitle: `${appA.shortName} vs ${appB.shortName}: Features, Host Eligibility & Safety Compared`,
    seoDescription: `Compare ${appA.name} and ${appB.name} using verified official store data, earning models, safety controls, and Indian host suitability.`,
    authorSlug: "editorial-research-desk",
    lastUpdated: appA.lastUpdated,
    intro: [
      `This dynamic comparison places ${appA.name} and ${appB.name} side by side using LiveAppCompare's centralized app database. Every verified field is labeled transparently, and unverified payout figures are clearly flagged so you can check current in-app policies directly.`,
    ],
    beginnerVerdict:
      appA.editorialRank < appB.editorialRank
        ? `${appA.name} currently offers a clearer documented onboarding path for Indian beginners compared with ${appB.name}, though your choice should depend on whether you prefer ${appA.category.toLowerCase()} or ${appB.category.toLowerCase()}.`
        : `${appB.name} currently offers a clearer documented onboarding path for Indian beginners compared with ${appA.name}, though your choice should depend on whether you prefer ${appB.category.toLowerCase()} or ${appA.category.toLowerCase()}.`,
    indianHostVerdict: `Indian hosts should verify both current Google Play / App Store availability and active INR withdrawal rails inside ${appA.shortName} and ${appB.shortName} before committing to a schedule.`,
    finalVerdict: [
      `Choose ${appA.name} if ${appA.keyFeatures[0].toLowerCase()} matches your broadcasting goals.`,
      `Choose ${appB.name} if ${appB.keyFeatures[0].toLowerCase()} is a better fit for your audience style.`,
    ],
    faqs: [
      {
        question: `Which is better for Indian hosts: ${appA.shortName} or ${appB.shortName}?`,
        answer: `The right choice depends on your preferred format (${appA.category} vs ${appB.category}), device availability, and active in-app payout methods in India. Always confirm current wallet rules inside each app.`,
      },
      {
        question: `Are ${appA.shortName} and ${appB.shortName} free to download?`,
        answer: `Downloading legitimate live-streaming apps from official app stores is free. Never pay an upfront registration fee to become a host.`,
      },
    ],
    featured: false,
  };
}

export function getComparisonApps(pair: ComparisonPair) {
  return {
    appA: getAppById(pair.appAId)!,
    appB: getAppById(pair.appBId)!,
  };
}
