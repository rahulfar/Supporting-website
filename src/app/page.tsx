import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Coins,
  FileSpreadsheet,
  GitCompareArrows,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { STREAMING_APPS } from "@/data/apps";
import { GUIDE_ARTICLES } from "@/data/guides";
import { HOW_TO_JOIN_GUIDES } from "@/data/how-to-join";
import { FEATURED_COMPARISONS } from "@/data/comparisons";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { LIVENGAGE_CONFIG, SITE_CONFIG, buildLivengageUrl } from "@/lib/config";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSearch } from "@/components/home/HeroSearch";
import { FeaturedAppsGrid } from "@/components/home/FeaturedAppsGrid";
import { HomeComparisonWidget } from "@/components/home/HomeComparisonWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";
import { TrackedExternalLink } from "@/components/ui/TrackedLink";

export const metadata = buildMetadata({
  title:
    "LiveAppCompare — Best Live Streaming Apps in India: Verified Reviews & Comparisons",
  description:
    "Compare live-streaming apps in India including Vone (Poppo Live), Chill Chat (Chamet), Niki Live, Bigo Live, Tango, and StreamKar. Understand host earnings, payout methods, and safety policies.",
  path: "/",
  keywords: [
    "Best live streaming apps in India",
    "Best online earning apps in India 2026",
    "Vone app review",
    "Chill Chat app review",
    "Vone vs Chill Chat",
    "Live streaming app without investment",
  ],
});

export default function HomePage() {
  const rankedApps = STREAMING_APPS.slice(0, 5);
  const featuredGuides = GUIDE_ARTICLES.slice(0, 6);
  const hostCtaUrl = buildLivengageUrl(LIVENGAGE_CONFIG.paths.becomeHost, {
    campaign: "homepage_hero",
    content: "hero_become_host",
  });

  return (
    <>
      <JsonLd data={faqSchema(HOMEPAGE_FAQS)} />

      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E4E7EC] bg-[#F7F8FC] editorial-grid-bg">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7357F5]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5B3DF5] shadow-xs">
                <ShieldCheck className="h-4 w-4 text-[#16A36A]" />
                <span>
                  Independent India Editorial Index · Audited{" "}
                  {formatDisplayDate(SITE_CONFIG.lastGlobalAuditDate)}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl">
                Find the Best Live Streaming Apps to Start Earning Online
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
                Compare live-streaming apps, understand host earnings, explore
                payout methods, and discover the right platform for your
                journey.
              </p>

              <HeroSearch apps={STREAMING_APPS} />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="#featured-apps"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7357F5] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5B3DF5]"
                >
                  <span>Explore Apps</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/compare-apps"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
                >
                  <GitCompareArrows className="h-4 w-4 text-[#7357F5]" />
                  <span>Compare Apps</span>
                </Link>
                <TrackedExternalLink
                  href={hostCtaUrl}
                  eventName="host_registration_click"
                  sourcePage="/"
                  ctaLocation="homepage_hero"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#172554]"
                >
                  <span>Become a Host</span>
                  <ArrowUpRight className="h-4 w-4" />
                </TrackedExternalLink>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#475467]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  10 Apps Audited from Official Listings
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Zero Fabricated Payout Promises
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  18+ Safety & KYC Verified Policies
                </span>
              </div>
            </div>

            {/* Editorial Visual Panel: Top Featured App Cards & Verification Snapshot */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E4E7EC] bg-white p-5 shadow-xl shadow-[#111827]/5 sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#F2F4F7] pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                      India Spotlight Desk
                    </p>
                    <h2 className="text-base font-bold text-[#111827]">
                      Most Compared Host Platforms
                    </h2>
                  </div>
                  <Link
                    href="/live-streaming-app-comparison"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFFF] px-2.5 py-1 text-xs font-semibold text-[#5B3DF5] hover:bg-[#7357F5] hover:text-white"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    CSV Data
                  </Link>
                </div>

                <div className="space-y-3">
                  {STREAMING_APPS.slice(0, 4).map((app, index) => (
                    <Link
                      key={app.id}
                      href={`/apps/${app.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F2F4F7] bg-[#F7F8FC] p-3.5 transition hover:border-[#7357F5]/40 hover:bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-extrabold text-[#475467]">
                          0{index + 1}
                        </span>
                        <Image
                          src={app.logo}
                          alt={`${app.name} icon`}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-xl"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#111827] group-hover:text-[#5B3DF5]">
                            {app.name}
                          </p>
                          <p className="text-xs text-[#667085]">
                            {app.category}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3DF5]">
                        Review
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                  <strong>Methodology guarantee:</strong> Unknown withdrawal
                  thresholds and unverified star ratings are never invented—they
                  are clearly labeled so you can verify live in-app rules.{" "}
                  <Link
                    href="/editorial-policy"
                    className="font-semibold underline"
                  >
                    Read policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED LIVE STREAMING APPS */}
      <section id="featured-apps" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
              Centralized App Directory
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              Featured Live Streaming Apps Reviewed for India
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#475467] sm:text-base">
              Explore structured reviews of all 10 major live-streaming and
              social video-chat apps—covering verified store listings, virtual
              gifting models, 18+ eligibility, and safety checks.
            </p>
          </div>
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
          >
            View full directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <FeaturedAppsGrid apps={STREAMING_APPS} />
      </section>

      {/* 3. BEST LIVE STREAMING APPS IN INDIA (RANKED EDITORIAL SECTION) */}
      <section className="border-y border-[#E4E7EC] bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                Editorial Rankings · No Paid Placements
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Best Live Streaming Apps in India
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#475467] sm:text-base">
                Ranked by storefront clarity, broadcasting format versatility,
                safety documentation, and accessibility for Indian creators.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/best-live-streaming-apps-india"
                className="rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7357F5]"
              >
                Full India Roundup →
              </Link>
              <Link
                href="/best-online-earning-apps-india"
                className="rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition hover:border-[#7357F5]"
              >
                2026 Earning Apps Guide
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {rankedApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col gap-5 rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white">
                    #{app.editorialRank}
                  </div>
                  <Image
                    src={app.logo}
                    alt={`${app.name} emblem`}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-xl"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-[#111827]">
                        <Link
                          href={`/apps/${app.slug}`}
                          className="hover:text-[#5B3DF5]"
                        >
                          {app.name}
                        </Link>
                      </h3>
                      <span className="rounded-full bg-[#F2EFFF] px-2.5 py-0.5 text-xs font-semibold text-[#5B3DF5]">
                        {app.category}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475467]">
                      {app.description}
                    </p>
                    <p className="mt-2 text-xs text-[#667085]">
                      <strong className="text-[#344054]">Earning Model:</strong>{" "}
                      {app.earningModel.value}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-col lg:min-w-[170px]">
                  <Link
                    href={`/apps/${app.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7357F5] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5B3DF5]"
                  >
                    Read Full Review
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {app.howToJoinSlug && (
                    <Link
                      href={`/how-to-join/${app.howToJoinSlug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition hover:border-[#7357F5]"
                    >
                      How to Join Guide
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Best Live Streaming Apps India",
                href: "/best-live-streaming-apps-india",
              },
              {
                title: "Best Online Earning Apps 2026",
                href: "/best-online-earning-apps-india",
              },
              {
                title: "Apps Without Investment",
                href: "/best-live-streaming-apps-without-investment",
              },
              {
                title: "Best Apps for Beginners",
                href: "/best-live-streaming-apps-for-beginners",
              },
            ].map((roundup) => (
              <Link
                key={roundup.href}
                href={roundup.href}
                className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
              >
                <span>{roundup.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW LIVE STREAMING EARNINGS WORK */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
            Creator Economy Fundamentals
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
            How Live Streaming Earnings Actually Work
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475467] sm:text-base">
            Before downloading any app or joining an agency, understand the six
            mechanics that determine whether and how hosts receive real payouts.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: "1. Host Earnings Are Audience-Driven",
              body: "Live-streaming platforms pay hosts based on active audience interaction—not passive sign-ups. Consistency, engaging conversation, and compliance with rules drive sustainable gift volume.",
            },
            {
              icon: Coins,
              title: "2. Gifts, Coins & Beans/Diamonds",
              body: "Viewers buy virtual coins or diamonds to send animated gifts. Platforms convert received gifts into creator balances (beans, points, gems, or diamonds) after retaining their platform fee.",
            },
            {
              icon: Users,
              title: "3. Agency Commissions & Support",
              body: "Agencies help recruit and train hosts and earn platform-side incentives based on team activity. Legitimate agencies never charge hosts upfront registration fees or take your password.",
            },
            {
              icon: Wallet,
              title: "4. Withdrawal Systems in India",
              body: "Depending on the app, verified 18+ hosts cash out via Indian bank transfer, regional wallet rails, or international services such as Payoneer. Always match your bank name with your KYC.",
            },
            {
              icon: FileSpreadsheet,
              title: "5. Minimum Payout Thresholds",
              body: "Every app enforces a minimum redeemable balance and settlement schedule (daily, weekly, or monthly). Check the live Cash-Out menu inside your authenticated wallet before targeting a quota.",
            },
            {
              icon: ShieldCheck,
              title: "6. Platform-Specific Earning Rules",
              body: "Exclusivity rules, valid broadcast hours, face-check compliance, and PK event bonuses differ sharply across Vone, Chill Chat, Niki Live, Bigo Live, Tango, and StreamKar.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E7EC] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EFFF] text-[#5B3DF5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE COMPARE APPS SECTION */}
      <section className="border-y border-[#E4E7EC] bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                Interactive Comparison Engine
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Compare Live Streaming Apps Side by Side
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#475467] sm:text-base">
                Pick any two apps from our centralized database to compare
                earning models, India availability, eligibility, and safety
                controls instantly.
              </p>
            </div>
            <Link
              href="/live-streaming-app-comparison"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#7357F5]" />
              <span>Full Table & CSV Export</span>
            </Link>
          </div>

          <HomeComparisonWidget apps={STREAMING_APPS} />

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#667085]">
              Popular Matchups:
            </span>
            {FEATURED_COMPARISONS.filter((c) => c.featured).map((pair) => (
              <Link
                key={pair.slug}
                href={`/compare/${pair.slug}`}
                className="rounded-full border border-[#E4E7EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#344054] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
              >
                {pair.slug.replace(/-vs-/g, " vs ").replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW TO BECOME A HOST + LIVENGAGE AGENCY OPTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
              Host Onboarding Blueprint
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              How to Become a Live Streaming Host in India
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475467] sm:text-base">
              Whether you join an app independently or choose guided agency
              onboarding, following these four steps keeps your account safe and
              payout-ready.
            </p>

            <ol className="mt-6 space-y-4">
              {[
                {
                  step: "01",
                  title: "Shortlist the Right Format & Verify Store Listing",
                  detail:
                    "Decide between multi-guest party rooms (e.g., Vone, Niki Live) and 1-on-1 video chat, then install strictly from Google Play or the Apple App Store.",
                },
                {
                  step: "02",
                  title: "Complete 18+ Identity & Face Verification In-App",
                  detail:
                    "Register with your own phone number and complete live facial/KYC checks inside the official app settings—never over personal chat.",
                },
                {
                  step: "03",
                  title: "Choose Independent Hosting or Agency Support",
                  detail:
                    "Beginners who want onboarding walkthroughs and troubleshooting often apply through an agency like Livengage (free to join; zero upfront fees).",
                },
                {
                  step: "04",
                  title: "Confirm Wallet Payout Rules & Stream Consistently",
                  detail:
                    "Inspect current Indian withdrawal rails inside your wallet, follow community guidelines, and build a predictable live schedule.",
                },
              ].map((item) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2EFFF] text-xs font-extrabold text-[#5B3DF5]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475467]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
              <h3 className="text-base font-bold text-[#111827]">
                Step-by-Step Joining Guides
              </h3>
              <p className="mt-1 text-sm text-[#475467]">
                Read app-specific host and agency onboarding checklists before
                you register:
              </p>
              <ul className="mt-4 space-y-2.5">
                {HOW_TO_JOIN_GUIDES.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/how-to-join/${guide.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
                    >
                      <span>{guide.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <LivengageCTA
              variant="compact"
              headline="Need Help Choosing the Right App?"
              description="Livengage is a live-streaming agency offering free host and agent onboarding guidance in India for platforms including Vone, Chill Chat, and Niki Live."
              sourcePage="/"
              campaign="homepage_onboarding_box"
            />
          </div>
        </div>
      </section>

      {/* 7. LATEST REVIEWS & GUIDES */}
      <section className="border-t border-[#E4E7EC] bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                Editorial Guides & Safety Checks
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Latest Reviews, Name-Change Explainers & Payout Guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
            >
              Browse all guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <article
                key={guide.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 transition hover:border-[#7357F5]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#F2EFFF] px-2.5 py-0.5 font-semibold text-[#5B3DF5]">
                      {guide.category}
                    </span>
                    <span className="text-[#667085]">{guide.readingTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#111827]">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="hover:text-[#5B3DF5]"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F2F4F7] pt-3 text-xs text-[#667085]">
                  <span>Updated {formatDisplayDate(guide.lastUpdated)}</span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#5B3DF5]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Guide
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
            Common Questions
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#475467] sm:text-base">
            Clear answers on virtual gifting, minimum withdrawals, app name
            changes, and agency safety.
          </p>
        </div>

        <FaqAccordion items={HOMEPAGE_FAQS} />
      </section>

      {/* 9. PREMIUM CONVERSION CTA */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <LivengageCTA
          variant="banner"
          headline="Ready to Start Your Live Streaming Journey?"
          description="Whether you want free step-by-step guidance to become a host or want to launch your own live-streaming sub-agency in India, connect with Livengage's onboarding team today."
          sourcePage="/"
          campaign="homepage_bottom_banner"
        />
      </div>
    </>
  );
}
