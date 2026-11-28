import type { StreamingApp } from "@/types/app";

export const STREAMING_APPS: StreamingApp[] = [
  {
    id: "vone",
    name: "Vone (Poppo Live)",
    shortName: "Vone",
    alternateNames: ["Poppo Live", "Vone Live", "Vone: Live, Video Party & Fun"],
    slug: "vone-app-review",
    compareKey: "vone",
    logo: "/logos/vone.svg",
    tagline: "Live streaming, multi-guest party rooms, and virtual gifting widely used by Indian creators alongside the Poppo Live ecosystem.",
    description:
      "Vone (listed on Google Play as Vone: Live, Video Party & Fun by Vone Team) is an interactive live-broadcast and video party platform commonly associated with the Poppo Live creator ecosystem in India.",
    category: "Live Streaming & Party",
    developer: "Vone Team (Google Play) / Poppo Live (Global iOS listing)",
    officialWebsite: "https://vone.live",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.love.vone",
    appStoreUrl: "https://apps.apple.com/app/poppo-live-live-stream/id1544342502",
    supportedCountries: "India and multiple global regions (varies by store listing)",
    indiaAvailability: {
      value: "Listed for Android in India as Vone; iOS users typically check Poppo Live store availability.",
      status: "Verified from official listing",
      note: "Play Store package com.love.vone is published under Vone Team.",
    },
    hostEligibility: {
      value: "18+ adults with identity/face verification required inside the app before host activation.",
      status: "Verified from official policy",
      note: "Exact regional KYC documents should be checked in-app during onboarding.",
    },
    earningModel: {
      value: "Virtual gifts received during live broadcasts, party rooms, PK battles, and in-app host tasks.",
      status: "Verified from official listing",
      note: "No guaranteed fixed income; earnings depend on viewer gifts and current platform rules.",
    },
    giftSystem: {
      value: "Viewers purchase in-app coins to send animated virtual gifts; hosts accumulate redeemable points/beans.",
      status: "Check current platform policy",
      note: "Conversion rates and host share percentages are set inside the app and can change without notice.",
    },
    withdrawalMethods: {
      value: "Region-dependent payout rails shown inside the host wallet (check current in-app options for India bank/UPI or e-wallets).",
      status: "Check current platform policy",
      note: "Third-party agency hubs mention Indian local rails, but hosts should verify active payout methods in-app.",
    },
    minimumWithdrawal: {
      value: "Check current platform policy inside the in-app wallet.",
      status: "Check current platform policy",
      note: "Thresholds and processing fees are controlled by the platform and were not independently audited.",
    },
    agencyAvailability: {
      value: "Supports agency-linked host onboarding and sub-agent networks via agency ID binding.",
      status: "Verified from official listing",
      note: "Independent agencies such as Livengage list onboarding guidance for Vone hosts and agents.",
    },
    safetyInformation: {
      value: "18+ age gate, in-app moderation, blocking/reporting tools, and mandatory identity checks for broadcasters.",
      status: "Verified from official policy",
      note: "Review the official privacy policy on vone.live before uploading ID documents.",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 1,
    livengageHubPath: "/vone-app-agency",
    livengageSupported: true,
    howToJoinSlug: "vone-host-registration",
    keyFeatures: [
      "Solo live video broadcasting and interactive audience chat",
      "Multi-guest audio and video party rooms",
      "Host-vs-host PK challenges and leaderboard events",
      "Virtual gifting economy with real-time viewer badges",
      "Agency binding workflow for structured host onboarding",
    ],
    advantages: [
      "Widely recognized among Indian live-streaming hosts and agencies",
      "Supports both solo streams and multi-host party rooms for lower-pressure broadcasting",
      "Clear Google Play listing (com.love.vone) with dedicated web portal (vone.live)",
      "Active agency ecosystem offering onboarding guidance for new hosts",
    ],
    disadvantages: [
      "Naming split between Vone (Android/India) and Poppo Live (global/iOS) can confuse new users",
      "Exact gift conversion rates and minimum withdrawal thresholds are not publicly published on a static page",
      "Earnings depend entirely on viewer engagement and virtual gifts with no guaranteed salary",
      "Strict compliance rules mean policy violations can trigger account suspension",
    ],
    userSuitability: [
      "Beginners in India looking for live-streaming and group party-room formats",
      "Creators comfortable with live video/audio hosting who want agency onboarding support",
      "Aspiring sub-agents researching agency-linked streaming platforms",
    ],
    sourceReferences: [
      { label: "Vone Official Website", url: "https://vone.live", type: "official_website" },
      { label: "Vone on Google Play", url: "https://play.google.com/store/apps/details?id=com.love.vone", type: "play_store" },
      { label: "Poppo Live on Apple App Store", url: "https://apps.apple.com/app/poppo-live-live-stream/id1544342502", type: "app_store" },
      { label: "Poppo Live Official Website", url: "https://www.poppolive.com/", type: "official_website" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "chill-chat",
    name: "Chill Chat (Chamet)",
    shortName: "Chill Chat",
    alternateNames: ["Chamet", "ChillChat - Live Chat & Game", "Chamet – Live Chat & Party"],
    slug: "chill-chat-review",
    compareKey: "chill-chat",
    logo: "/logos/chill-chat.svg",
    tagline: "1-on-1 live video chat and party room ecosystem frequently discussed alongside Chamet in India.",
    description:
      "In India, users and streaming agencies frequently discuss Chill Chat alongside Chamet. Independent store verification shows separate developer listings for Chamet (Chamet Team) and ChillChat (Mangostar Team), so hosts should verify the exact publisher and account rules before signing up.",
    category: "Video Chat & Social",
    developer: "Chamet Team (Chamet) / Mangostar Team (ChillChat listing)",
    officialWebsite: "https://www.chamet.com/",
    playStoreUrl: "https://play.google.com/store/search?q=Chamet+Chill+Chat&c=apps",
    appStoreUrl: "https://apps.apple.com/app/chamet-live-chat-party/id1508554903",
    supportedCountries: "Global availability varies by storefront and local regulations",
    indiaAvailability: {
      value: "Regional store availability has fluctuated; verify the current official Play Store / App Store listing in India.",
      status: "Check current platform policy",
      note: "Chamet Team and Mangostar Team appear as separate developer profiles on Google Play.",
    },
    hostEligibility: {
      value: "18+ adults with live facial verification and profile compliance required for host features.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "1-on-1 live video call interactions, party rooms, and virtual gifting mechanics.",
      status: "Check current platform policy",
      note: "Exact per-minute call rates or gift conversion formulas vary by platform rules and are not independently verified.",
    },
    giftSystem: {
      value: "Viewers spend purchased coins/diamonds on virtual gifts and private calls; hosts earn convertible in-app credits/beans.",
      status: "Check current platform policy",
    },
    withdrawalMethods: {
      value: "Wallet-based payout rails (region-dependent payment processors; check current in-app withdrawal screen).",
      status: "Check current platform policy",
      note: "Verify whether direct INR/UPI or third-party payout processors are currently active inside your region.",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current platform policy inside the app wallet.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Agency recruitment networks actively support onboarding for Indian hosts.",
      status: "Check current platform policy",
      note: "Always verify agency ID binding inside the official app rather than sharing passwords externally.",
    },
    safetyInformation: {
      value: "18+ policy, reporting and blocking controls, and automated/human content moderation; verify publisher before installing.",
      status: "Verified from official policy",
      note: "Because multiple apps use similar names, download only from official app stores and check developer details.",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 2,
    livengageHubPath: "/chill-chat-agency",
    livengageSupported: true,
    howToJoinSlug: "chill-chat-host-registration",
    keyFeatures: [
      "1-on-1 live video calls and random social matching",
      "Multi-user party rooms and live streaming sessions",
      "In-app real-time translation tools for cross-border conversations",
      "Virtual gifts and host activity milestones",
      "Host profile verification and moderation controls",
    ],
    advantages: [
      "Strong focus on 1-on-1 video chat in addition to group party rooms",
      "High recognition among Indian streaming communities and agencies",
      "Real-time translation features help hosts converse with international viewers",
      "Accessible onboarding workflow via mobile smartphones",
    ],
    disadvantages: [
      "Storefront naming confusion between Chamet and ChillChat requires careful publisher verification",
      "Unverified third-party APKs pose serious security risks if downloaded outside official stores",
      "Payout thresholds, call rates, and regional withdrawal rails change frequently",
      "1-on-1 video formats require strong personal privacy boundaries",
    ],
    userSuitability: [
      "Hosts who prefer 1-on-1 interactive conversations over large broadcast rooms",
      "Creators who verify official store listings and want structured agency guidance",
      "Adults (18+) comfortable with strict on-camera community guidelines",
    ],
    sourceReferences: [
      { label: "Chamet Official Website", url: "https://www.chamet.com/", type: "official_website" },
      { label: "Chamet on Apple App Store", url: "https://apps.apple.com/app/chamet-live-chat-party/id1508554903", type: "app_store" },
      { label: "Google Play Search Verification", url: "https://play.google.com/store/search?q=Chamet&c=apps", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "niki-live",
    name: "Niki Live",
    shortName: "Niki Live",
    alternateNames: ["Niki Live - Live Stream & Party"],
    slug: "niki-live-review",
    compareKey: "niki-live",
    logo: "/logos/niki-live.svg",
    tagline: "Social live-streaming and party-room application with creator hosting and agency onboarding options.",
    description:
      "Niki Live is a live-streaming and social entertainment app (published on Google Play under com.nikilive.app) where creators broadcast live video, host multi-guest party rooms, and interact with audiences through virtual gifts.",
    category: "Live Streaming & Party",
    developer: "Niki Live (niki.live)",
    officialWebsite: "https://www.niki.live",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.nikilive.app",
    appStoreUrl: null,
    supportedCountries: "India and international markets (check local store listing)",
    indiaAvailability: {
      value: "Available on Android via Google Play; check current iOS App Store listing for India.",
      status: "Verified from official listing",
    },
    hostEligibility: {
      value: "18+ adults subject to in-app identity verification and community guidelines.",
      status: "Check current platform policy",
    },
    earningModel: {
      value: "Virtual gifting during live broadcasts, party rooms, and platform-defined host engagement events.",
      status: "Verified from official listing",
    },
    giftSystem: {
      value: "Viewers send paid virtual gifts in live rooms; hosts collect convertible in-app balances.",
      status: "Check current platform policy",
    },
    withdrawalMethods: {
      value: "Check current platform policy inside the Niki Live host wallet for active Indian payout methods.",
      status: "Check current platform policy",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current in-app wallet threshold.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Agency-based host registration is available through external live-streaming agencies.",
      status: "Check current platform policy",
    },
    safetyInformation: {
      value: "Standard in-app user blocking, reporting, and community guidelines; verify privacy policy on niki.live.",
      status: "Verified from official listing",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 3,
    livengageHubPath: "/niki-live-agency",
    livengageSupported: true,
    howToJoinSlug: "niki-live-host-registration",
    keyFeatures: [
      "Live video streaming and real-time text chat",
      "Multi-seat voice and video party rooms",
      "Virtual gifts, effects, and room rankings",
      "Host discovery feeds and social matching",
      "Agency-assisted onboarding workflows",
    ],
    advantages: [
      "Official web presence (niki.live) and dedicated Google Play package",
      "Combines live video broadcasting with group party rooms",
      "Lower competition compared with older mega-platforms may help new hosts stand out",
      "Supported by Indian agency onboarding resources",
    ],
    disadvantages: [
      "Publicly documented payout policies and withdrawal minimums are limited outside the app",
      "Smaller global audience than long-established apps like Bigo Live",
      "iOS availability requires direct regional App Store verification",
    ],
    userSuitability: [
      "Android creators in India exploring growing live-streaming communities",
      "Hosts who enjoy casual group party rooms and interactive gifting",
      "New broadcasters seeking agency support during early onboarding",
    ],
    sourceReferences: [
      { label: "Niki Live Official Website", url: "https://www.niki.live", type: "official_website" },
      { label: "Niki Live on Google Play", url: "https://play.google.com/store/apps/details?id=com.nikilive.app", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "bigo-live",
    name: "Bigo Live",
    shortName: "Bigo Live",
    alternateNames: ["BIGO LIVE - Live Stream, Live Games"],
    slug: "bigo-live-review",
    compareKey: "bigo-live",
    logo: "/logos/bigo-live.svg",
    tagline: "Major global live-streaming platform with Diamonds-to-Beans creator economy, gaming streams, and agency programs.",
    description:
      "Bigo Live (bigo.tv) is one of the largest global social live-streaming platforms, supporting talent broadcasts, multi-guest rooms, PK battles, and mobile gaming streams with a structured Diamonds-and-Beans virtual economy.",
    category: "Live Entertainment",
    developer: "BIGO TECHNOLOGY PTE. LTD.",
    officialWebsite: "https://www.bigo.tv",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.bigo.live",
    appStoreUrl: "https://apps.apple.com/app/bigo-live-live-stream-live-games/id1077138953",
    supportedCountries: "150+ countries globally (regional availability in India subject to local compliance)",
    indiaAvailability: {
      value: "Verify current regional storefront availability in India before registering.",
      status: "Check current platform policy",
      note: "Regulatory status and regional store access in India can change; always check official Google Play / App Store listings.",
    },
    hostEligibility: {
      value: "Strictly 18+ with mandatory government ID and facial verification required to cash out.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "Viewers send gifts bought with Diamonds; broadcasters accumulate Beans, plus optional agency host contracts.",
      status: "Verified from official policy",
    },
    giftSystem: {
      value: "Dual-currency economy: viewers purchase Diamonds to send virtual gifts; creators receive convertible Beans.",
      status: "Verified from official policy",
      note: "Check official in-app Bean exchange rate and weekly limits prior to withdrawing.",
    },
    withdrawalMethods: {
      value: "Bank transfer and supported regional payout processors shown inside the Bigo Live wallet.",
      status: "Check current platform policy",
    },
    minimumWithdrawal: {
      value: "Check current platform policy inside the Bigo Live Wallet (minimum Bean thresholds apply).",
      status: "Check current platform policy",
      note: "Third-party guides cite historic thresholds, but official limits vary by region and payout method.",
    },
    agencyAvailability: {
      value: "Well-established global official host and agency program with audition and target structures.",
      status: "Verified from official policy",
    },
    safetyInformation: {
      value: "Strict 18+ policy, AI + human moderation, in-app reporting, and official Help Center on bigo.tv.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 4,
    livengageHubPath: "/bigo-live-agency",
    livengageSupported: true,
    howToJoinSlug: null,
    keyFeatures: [
      "Global live video broadcasting and talent showcases",
      "Multi-guest live rooms (up to multi-seat panels) and audio rooms",
      "Live gaming streams and interactive PK battles",
      "Structured Diamonds-to-Beans virtual economy",
      "In-app Help Center and creator analytics dashboard",
    ],
    advantages: [
      "Large global audience and mature broadcasting infrastructure",
      "Clearly documented Diamonds-to-Beans system and 18+ KYC rules",
      "Supports diverse niches including music, talk shows, and mobile gaming",
      "Established agency ecosystem for experienced broadcasters",
    ],
    disadvantages: [
      "Regional availability and compliance rules in India must be verified before starting",
      "High competition makes organic discovery harder for complete beginners",
      "Agency contracts often carry monthly streaming hour and Bean targets",
    ],
    userSuitability: [
      "Experienced live-streamers, musicians, gamers, and entertainers",
      "Creators targeting international audiences where Bigo Live is officially accessible",
      "Hosts ready to commit to consistent streaming schedules",
    ],
    sourceReferences: [
      { label: "Bigo Live Official Website", url: "https://www.bigo.tv", type: "official_website" },
      { label: "Bigo Live on Google Play", url: "https://play.google.com/store/apps/details?id=com.bigo.live", type: "play_store" },
      { label: "Bigo Live on Apple App Store", url: "https://apps.apple.com/app/bigo-live-live-stream-live-games/id1077138953", type: "app_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "tango",
    name: "Tango",
    shortName: "Tango",
    alternateNames: ["Tango Live", "Tango: Live Stream, Video Chat"],
    slug: "tango-review",
    compareKey: "tango",
    logo: "/logos/tango.svg",
    tagline: "Global live-streaming and creator monetization network using Coins and redeemable Diamonds.",
    description:
      "Tango (tango.me) is a long-running global social live-streaming platform where creators go live, host dual broadcasts and battles, and earn redeemable Diamonds from audience gifts.",
    category: "Live Entertainment",
    developer: "TangoMe, Inc.",
    officialWebsite: "https://www.tango.me",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sgiggle.production",
    appStoreUrl: null,
    supportedCountries: "Global availability (iOS App Store availability varies by region)",
    indiaAvailability: {
      value: "Accessible via official Google Play listing and tango.me web platform; check local iOS availability.",
      status: "Verified from official listing",
    },
    hostEligibility: {
      value: "Strictly 18+ with mandatory identity verification (KYC) prior to cashing out Diamonds.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "Live stream virtual gifts, VIP/fan club subscriptions, and creator battle events.",
      status: "Verified from official policy",
    },
    giftSystem: {
      value: "Viewers buy Coins to send gifts; creators accumulate Diamonds redeemable via integrated payout providers.",
      status: "Verified from official policy",
    },
    withdrawalMethods: {
      value: "Integrated payout providers such as Payoneer, PayPal, or bank transfer depending on country.",
      status: "Verified from official policy",
      note: "Check Tango Help Center (help.tango.me) for payout providers currently supported in India.",
    },
    minimumWithdrawal: {
      value: "Check current platform policy on help.tango.me.",
      status: "Check current platform policy",
    },
    agencyAvailability: {
      value: "Supports independent creators as well as partner agencies.",
      status: "Verified from official policy",
    },
    safetyInformation: {
      value: "18+ mandatory age rule, KYC verification, dedicated Help Center (help.tango.me), and moderation tools.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 5,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "Public live video broadcasts and dual-host battles",
      "Mobile + web browser viewing and streaming support",
      "Coins-to-Diamonds creator monetization model",
      "Dedicated online Help Center (help.tango.me)",
      "Integrated global payout provider connections",
    ],
    advantages: [
      "Transparent official documentation and searchable Help Center",
      "Both mobile and web presence (tango.me)",
      "Supports direct independent creator onboarding without requiring an agency",
      "Established international user base",
    ],
    disadvantages: [
      "iOS App Store availability has been region-restricted at times",
      "International payout providers (e.g., Payoneer) may involve cross-border conversion fees for Indian hosts",
      "Competitive global feed requires strong English or international engagement",
    ],
    userSuitability: [
      "Independent creators comfortable setting up international payout providers",
      "Streamers seeking an international audience across mobile and web",
      "Experienced hosts comparing non-agency and agency-managed options",
    ],
    sourceReferences: [
      { label: "Tango Official Website", url: "https://www.tango.me", type: "official_website" },
      { label: "Tango Help Center", url: "https://help.tango.me", type: "help_center" },
      { label: "Tango on Google Play", url: "https://play.google.com/store/apps/details?id=com.sgiggle.production", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "mico",
    name: "MICO",
    shortName: "MICO",
    alternateNames: ["MICO Live", "MICO: Live Streaming & Meet"],
    slug: "mico-review",
    compareKey: "mico",
    logo: "/logos/mico.svg",
    tagline: "Social discovery and live-streaming app combining nearby matching, voice rooms, and live video broadcasts.",
    description:
      "MICO (micoworld.net) is a global social networking and live-streaming platform offering live video shows, multi-guest chat rooms, instant translation, and virtual gift monetization.",
    category: "Live Streaming & Party",
    developer: "MICO WORLD",
    officialWebsite: "https://www.micoworld.net",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.mico.live",
    appStoreUrl: "https://apps.apple.com/app/mico-make-friends-go-live/id933923360",
    supportedCountries: "Global availability across Android and iOS",
    indiaAvailability: {
      value: "Verify current regional availability in India via official Google Play and Apple App Store listings.",
      status: "Check current platform policy",
    },
    hostEligibility: {
      value: "18+ adults with identity verification required for official host status and payouts.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "Virtual gifts received during live broadcasts, group chat rooms, and agency-managed host programs.",
      status: "Verified from official listing",
    },
    giftSystem: {
      value: "Viewers purchase coins to send virtual gifts; broadcasters earn redeemable credits/beans.",
      status: "Check current platform policy",
    },
    withdrawalMethods: {
      value: "Region-dependent payment gateways configured inside the MICO host wallet.",
      status: "Check current platform policy",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current platform policy inside the app.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Supports agency-managed host contracts in multiple regions.",
      status: "Check current platform policy",
    },
    safetyInformation: {
      value: "18+ age restriction, in-app moderation, blocking/reporting, and customer support tab.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 6,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "Live video streaming and talent rooms",
      "Multi-guest video and voice party chats",
      "Real-time chat translation for international audiences",
      "Social discovery feeds and moments sharing",
      "Available on both Google Play and Apple App Store",
    ],
    advantages: [
      "Available across both Android and iOS official app stores",
      "Combines social discovery posts with live video and voice rooms",
      "Built-in translation supports cross-regional interaction",
    ],
    disadvantages: [
      "Payout methods and minimum withdrawal thresholds are only visible inside authenticated host accounts",
      "Agency terms vary significantly across countries and agencies",
      "Requires consistent audience retention to generate meaningful gift volume",
    ],
    userSuitability: [
      "Creators who use iOS or Android and want social-feed discovery alongside live streams",
      "Hosts interested in bilingual or international chat communities",
    ],
    sourceReferences: [
      { label: "MICO Official Website", url: "https://www.micoworld.net", type: "official_website" },
      { label: "MICO on Google Play", url: "https://play.google.com/store/apps/details?id=com.mico.live", type: "play_store" },
      { label: "MICO on Apple App Store", url: "https://apps.apple.com/app/mico-make-friends-go-live/id933923360", type: "app_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "azaar",
    name: "Azaar (Azar)",
    shortName: "Azaar",
    alternateNames: ["Azar", "Azar - Video Chat & Livestream"],
    slug: "azaar-review",
    compareKey: "azaar",
    logo: "/logos/azaar.svg",
    tagline: "Global 1-on-1 video discovery and Azar Live streaming platform built by Hyperconnect.",
    description:
      "Often searched in India as Azaar, Azar (azarlive.com, developed by Hyperconnect) is a global video chat and live-streaming app featuring instant swipe-based video matching, real-time voice/text translation, and Azar Live broadcasts.",
    category: "Video Chat & Social",
    developer: "Hyperconnect LLC",
    officialWebsite: "https://azarlive.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.hyperconnect.azar",
    appStoreUrl: "https://apps.apple.com/app/azar-video-chat-make-friends/id929968501",
    supportedCountries: "Global availability on Android, iOS, and Web",
    indiaAvailability: {
      value: "Listed on Google Play and Apple App Store in India; verify Azar Live creator monetization eligibility by country.",
      status: "Verified from official listing",
      note: "Live creator monetization features may be restricted to specific countries or invite programs.",
    },
    hostEligibility: {
      value: "18+ adults; creator live-streaming monetization availability depends on region and official approval.",
      status: "Check current platform policy",
    },
    earningModel: {
      value: "Azar Live virtual gifting where creator monetization is enabled; primarily a social video discovery app.",
      status: "Check current platform policy",
    },
    giftSystem: {
      value: "Viewers send in-app virtual gifts on Azar Live; check official regional eligibility for creator cash-out.",
      status: "Check current platform policy",
    },
    withdrawalMethods: {
      value: "Not independently verified for India — check official Azar Live creator terms.",
      status: "Not independently verified",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current platform policy.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Not independently verified — verify directly with Azar Live official channels.",
      status: "Not independently verified",
    },
    safetyInformation: {
      value: "AI-based safety blur/monitoring, strict 18+ policy, reporting tools, and published safety center on azarlive.com.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 7,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "Instant 1-on-1 global video discovery and matching",
      "Azar Live public broadcasting rooms",
      "Real-time message translation and video filters",
      "AI-assisted visual moderation and safety blur features",
      "Cross-platform access on Android, iOS, and web",
    ],
    advantages: [
      "Backed by a well-known developer (Hyperconnect) with transparent safety documentation",
      "Available natively across Android, iOS, and web browsers",
      "Proactive AI safety monitoring and content blur controls",
    ],
    disadvantages: [
      "Primarily positioned as a social video-chat app rather than an India host-earning platform",
      "Creator monetization and Indian payout availability are not broadly documented",
      "Spelling confusion ('Azaar' vs official 'Azar') can lead users to lookalike apps",
    ],
    userSuitability: [
      "Users prioritizing established developer transparency and AI safety controls",
      "Social video chat users exploring global conversations rather than agency-based hosting",
    ],
    sourceReferences: [
      { label: "Azar Official Website", url: "https://azarlive.com", type: "official_website" },
      { label: "Azar on Google Play", url: "https://play.google.com/store/apps/details?id=com.hyperconnect.azar", type: "play_store" },
      { label: "Azar on Apple App Store", url: "https://apps.apple.com/app/azar-video-chat-make-friends/id929968501", type: "app_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "hiyo",
    name: "Hiyo",
    shortName: "Hiyo",
    alternateNames: ["Hiyo: Live Video Call", "Hiya (Voice Chat & Party)", "HIYAK"],
    slug: "hiyo-review",
    compareKey: "hiyo",
    logo: "/logos/hiyo.svg",
    tagline: "Social video-call and voice-party app category in India — verify exact publisher before downloading.",
    description:
      "Searches for 'Hiyo' in India surface multiple similarly named social apps on Google Play, including Hiyo live video-call apps and Hiya voice-chat & game party rooms. Because multiple developers operate under similar names, prospective hosts must verify the exact package, developer, and payout terms inside the store listing.",
    category: "Voice & Video Social",
    developer: "Multiple distinct listings on Google Play (verify publisher in-store)",
    officialWebsite: null,
    playStoreUrl: "https://play.google.com/store/search?q=Hiyo+live+video+chat&c=apps",
    appStoreUrl: null,
    supportedCountries: "Regional availability varies by specific app listing",
    indiaAvailability: {
      value: "Multiple similarly named apps (Hiyo / Hiya) appear on Google Play India; verify developer before installing.",
      status: "Verified from official listing",
    },
    hostEligibility: {
      value: "18+ adults; specific host onboarding requirements vary by app publisher.",
      status: "Check current platform policy",
    },
    earningModel: {
      value: "Virtual gifts during 1-on-1 calls or voice/game party rooms, depending on the specific app.",
      status: "Not independently verified",
    },
    giftSystem: {
      value: "In-app virtual gifting; exact conversion rates are not independently verified.",
      status: "Not independently verified",
    },
    withdrawalMethods: {
      value: "Not independently verified — check inside the specific app's official wallet.",
      status: "Not independently verified",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current platform policy.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Not independently verified — confirm directly inside the app before sharing personal details.",
      status: "Not independently verified",
    },
    safetyInformation: {
      value: "Exercise caution with lookalike app names; inspect Google Play Data Safety declarations and developer contact info.",
      status: "Check current platform policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 8,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "1-on-1 live video calls (Hiyo video listings) or group voice rooms & casual games (Hiya listings)",
      "Interest-based matching and social icebreakers",
      "Virtual gifting and room-based social interactions",
      "Mobile-first Android accessibility",
    ],
    advantages: [
      "Offers both voice-first party room alternatives (Hiya) and video-call formats (Hiyo)",
      "Voice-room variants can appeal to creators who prefer audio-only hosting",
    ],
    disadvantages: [
      "Significant naming overlap (Hiyo, Hiiyo, Hiya, HIYAK) increases risk of installing the wrong app",
      "Lack of a single centralized official host documentation portal",
      "Payout policies, withdrawal minimums, and agency legitimacy are not independently verifiable",
    ],
    userSuitability: [
      "Users researching voice-room vs video-call formats who are willing to verify publisher credentials carefully",
      "Beginners comparing smaller social apps against better-documented platforms like Vone or Bigo Live",
    ],
    sourceReferences: [
      { label: "Google Play Search: Hiyo Live Video", url: "https://play.google.com/store/search?q=Hiyo+live+video+chat&c=apps", type: "play_store" },
      { label: "Google Play Search: Hiya Voice Chat", url: "https://play.google.com/store/search?q=Hiya+voice+chat+party&c=apps", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "superlive",
    name: "SuperLive",
    shortName: "SuperLive",
    alternateNames: ["SuperLive - Live Stream & Chat"],
    slug: "superlive-review",
    compareKey: "superlive",
    logo: "/logos/superlive.svg",
    tagline: "Social live-streaming application for real-time broadcasting, audience interaction, and virtual gifts.",
    description:
      "SuperLive (superlivechat.tv, published on Google Play under air.com.superlive.app) is a mobile live-streaming app designed for creators to broadcast live video, chat with global viewers, and receive virtual gifts.",
    category: "Live Entertainment",
    developer: "SuperLive (superlivechat.tv)",
    officialWebsite: "https://superlivechat.tv",
    playStoreUrl: "https://play.google.com/store/apps/details?id=air.com.superlive.app",
    appStoreUrl: null,
    supportedCountries: "Global markets via Google Play and web presence",
    indiaAvailability: {
      value: "Listed on Google Play; verify regional host payout availability in India inside the app.",
      status: "Verified from official listing",
    },
    hostEligibility: {
      value: "18+ adults with identity verification required before cash-out.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "Virtual gifting from viewers during live video broadcasts.",
      status: "Verified from official listing",
    },
    giftSystem: {
      value: "Viewers buy virtual items/coins to send gifts; broadcasters accumulate redeemable credits.",
      status: "Check current platform policy",
    },
    withdrawalMethods: {
      value: "Local or international payout gateways displayed in the authenticated creator wallet.",
      status: "Check current platform policy",
    },
    minimumWithdrawal: {
      value: "Not independently verified — check current platform policy inside SuperLive.",
      status: "Not independently verified",
    },
    agencyAvailability: {
      value: "Check current platform policy inside the SuperLive app.",
      status: "Check current platform policy",
    },
    safetyInformation: {
      value: "18+ age gate, in-app moderation, user blocking/reporting, and customer support tab inside settings.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 9,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "One-tap mobile live video streaming",
      "Real-time viewer chat and animated virtual gifts",
      "Multi-stream discovery feeds and host leaderboards",
      "In-app moderation and customer support tools",
    ],
    advantages: [
      "Clean, straightforward live-streaming interface focused on video broadcasts",
      "Dedicated official website (superlivechat.tv) and Play Store package",
      "Enforces 18+ age verification for broadcasters",
    ],
    disadvantages: [
      "Limited publicly published documentation on Indian INR payout methods",
      "Smaller Indian agency support network compared with Vone or Chill Chat",
      "Minimum withdrawal and exchange rates must be checked inside the app",
    ],
    userSuitability: [
      "Solo live-streamers looking for a straightforward broadcast interface",
      "Creators willing to verify international payout methods in-app before committing",
    ],
    sourceReferences: [
      { label: "SuperLive Official Website", url: "https://superlivechat.tv", type: "official_website" },
      { label: "SuperLive on Google Play", url: "https://play.google.com/store/apps/details?id=air.com.superlive.app", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
  {
    id: "streamkar",
    name: "StreamKar",
    shortName: "StreamKar",
    alternateNames: ["SK", "StreamKar - Live Stream & Chat"],
    slug: "streamkar-review",
    compareKey: "streamkar",
    logo: "/logos/streamkar.svg",
    tagline: "South Asia-focused live-streaming and talent platform with Gems-to-Beans rewards and agency talent programs.",
    description:
      "StreamKar (streamkar.com, published on Google Play under com.thankyo.hwgame) is a well-known South Asian live-streaming and social entertainment app where hosts perform talent shows, join audio/video party rooms, and earn Gems convertible to Beans.",
    category: "Live Streaming & Party",
    developer: "Tipping Points Technology Ltd. (streamkar.com)",
    officialWebsite: "https://www.streamkar.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.thankyo.hwgame",
    appStoreUrl: null,
    supportedCountries: "Strong South Asia & India focus plus international users",
    indiaAvailability: {
      value: "Listed on Google Play with dedicated South Asian / Indian community programming.",
      status: "Verified from official listing",
    },
    hostEligibility: {
      value: "18+ adults; official talent/host status typically requires verification and meeting program terms.",
      status: "Verified from official policy",
    },
    earningModel: {
      value: "Viewer virtual gifts generating Gems/Beans, plus agency-managed official talent target structures.",
      status: "Verified from official policy",
    },
    giftSystem: {
      value: "Viewers top up coins/diamonds to send gifts; talents accumulate Gems that convert into redeemable Beans.",
      status: "Verified from official policy",
    },
    withdrawalMethods: {
      value: "Payout options managed through official wallet or approved agency settlement channels — check current policy.",
      status: "Check current platform policy",
    },
    minimumWithdrawal: {
      value: "Check current platform policy on streamkar.com and inside the talent wallet.",
      status: "Check current platform policy",
    },
    agencyAvailability: {
      value: "Structured official talent and agency recruitment model across South Asia.",
      status: "Verified from official policy",
    },
    safetyInformation: {
      value: "18+ age rule, active moderation, official support email (feedback@streamkar.com), and community rules on streamkar.com.",
      status: "Verified from official policy",
    },
    verifiedRating: null,
    ratingLabel: "Not independently verified",
    editorialRank: 10,
    livengageHubPath: null,
    livengageSupported: false,
    howToJoinSlug: null,
    keyFeatures: [
      "Live talent broadcasting (singing, comedy, talk shows, dance)",
      "Multi-guest audio and video party rooms",
      "PK battles, squad events, and seasonal leaderboards",
      "Gems-to-Beans virtual economy for official talents",
      "South Asian regional events and community contests",
    ],
    advantages: [
      "Strong cultural relevance and audience familiarity across India and South Asia",
      "Official web portal (streamkar.com) with dedicated FAQ and support contact",
      "Well-defined talent & Gems-to-Beans structure",
    ],
    disadvantages: [
      "Official talent targets and quota structures can be demanding for part-time beginners",
      "Exact cash-out conversion ratios and agency terms must be confirmed directly inside the current contract",
      "Highly competitive leaderboard events favor established hosts",
    ],
    userSuitability: [
      "Performers and entertainers (singers, talk hosts, comedians) targeting South Asian viewers",
      "Hosts looking for event-driven community competitions and squad broadcasts",
    ],
    sourceReferences: [
      { label: "StreamKar Official Website", url: "https://www.streamkar.com", type: "official_website" },
      { label: "StreamKar on Google Play", url: "https://play.google.com/store/apps/details?id=com.thankyo.hwgame", type: "play_store" },
    ],
    lastUpdated: "2026-11-27",
  },
];

export function getAppById(id: string): StreamingApp | undefined {
  return STREAMING_APPS.find((app) => app.id === id);
}

export function getAppBySlug(slug: string): StreamingApp | undefined {
  return STREAMING_APPS.find((app) => app.slug === slug);
}

export function getAppByCompareKey(key: string): StreamingApp | undefined {
  const normalized = key.toLowerCase();
  if (normalized === "poppo-live" || normalized === "poppo") {
    return getAppById("vone");
  }
  if (normalized === "chamet") {
    return getAppById("chill-chat");
  }
  if (normalized === "azar") {
    return getAppById("azaar");
  }
  if (normalized === "hiya") {
    return getAppById("hiyo");
  }
  return STREAMING_APPS.find(
    (app) => app.compareKey === normalized || app.id === normalized
  );
}
