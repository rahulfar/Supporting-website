import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitCompareArrows,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { STREAMING_APPS, getAppBySlug } from "@/data/apps";
import { getReviewBySlug } from "@/data/reviews";
import { getAuthorBySlug } from "@/data/authors";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";
import {
  ReviewVisitTracker,
  TrackedExternalLink,
} from "@/components/ui/TrackedLink";

export function generateStaticParams() {
  return STREAMING_APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  const review = getReviewBySlug(slug);
  if (!app || !review) return {};

  return buildMetadata({
    title: review.seoTitle,
    description: review.seoDescription,
    path: `/apps/${app.slug}`,
    type: "article",
    modifiedTime: review.lastUpdated,
    keywords: review.targetKeywords,
  });
}

export default async function AppReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  const review = getReviewBySlug(slug);

  if (!app || !review) {
    notFound();
  }

  const author = getAuthorBySlug(review.authorSlug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "App Reviews", path: "/apps" },
    { name: app.name, path: `/apps/${app.slug}` },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ReviewVisitTracker appSlug={app.slug} sourcePage={`/apps/${app.slug}`} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          headline: review.seoTitle,
          description: review.seoDescription,
          path: `/apps/${app.slug}`,
          dateModified: review.lastUpdated,
          authorName: author?.name || "LiveAppCompare Editorial Research Desk",
          authorUrl: `/author/${author?.slug || "editorial-research-desk"}`,
        })}
      />
      <JsonLd data={faqSchema(review.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      {/* Editorial Header */}
      <header className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4 sm:gap-5">
            <Image
              src={app.logo}
              alt={`${app.name} icon`}
              width={72}
              height={72}
              className="h-16 w-16 shrink-0 rounded-2xl shadow-sm sm:h-20 sm:w-20"
              priority
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold text-[#5B3DF5]">
                  {app.category}
                </span>
                <span className="text-xs font-medium text-[#667085]">
                  Last updated {formatDisplayDate(app.lastUpdated)}
                </span>
              </div>
              <h1 className="mt-2.5 text-2xl font-extrabold text-[#111827] sm:text-4xl">
                {app.name} Review: Real or Fake, Host Earnings & Safety Guide
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475467] sm:text-base">
                {app.tagline}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#667085]">
                <span>
                  Reviewed by{" "}
                  <Link
                    href={`/author/${author?.slug || "editorial-research-desk"}`}
                    className="font-semibold text-[#111827] underline decoration-[#7357F5]/50 underline-offset-2 hover:text-[#5B3DF5]"
                  >
                    {author?.name || "LiveAppCompare Editorial Research Desk"}
                  </Link>
                </span>
                <span>Developer: {app.developer}</span>
                <span>
                  Rating:{" "}
                  <strong>
                    {app.verifiedRating !== null
                      ? `${app.verifiedRating}/5`
                      : app.ratingLabel}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:flex-col lg:min-w-[210px]">
            {app.playStoreUrl && (
              <TrackedExternalLink
                href={app.playStoreUrl}
                eventName="outbound_app_link"
                sourcePage={`/apps/${app.slug}`}
                appSlug={app.slug}
                ctaLocation="review_header_playstore"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7357F5]"
              >
                <span>Official Google Play</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </TrackedExternalLink>
            )}
            {app.officialWebsite && (
              <TrackedExternalLink
                href={app.officialWebsite}
                eventName="outbound_app_link"
                sourcePage={`/apps/${app.slug}`}
                appSlug={app.slug}
                ctaLocation="review_header_website"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition hover:border-[#7357F5]"
              >
                <span>Official Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </TrackedExternalLink>
            )}
            <Link
              href={
                app.compareKey === "vone"
                  ? "/compare/vone-vs-chill-chat"
                  : `/compare/vone-vs-${app.compareKey}`
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#7357F5]/30 bg-[#F2EFFF] px-4 py-2.5 text-xs font-semibold text-[#5B3DF5] transition hover:bg-[#7357F5] hover:text-white"
            >
              <GitCompareArrows className="h-3.5 w-3.5" />
              <span>Compare This App</span>
            </Link>
          </div>
        </div>

        {/* Structured Fact Box */}
        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E4E7EC] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "India Availability", field: app.indiaAvailability },
            { label: "Minimum Withdrawal", field: app.minimumWithdrawal },
            { label: "Payout Methods", field: app.withdrawalMethods },
            { label: "Host Eligibility", field: app.hostEligibility },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E4E7EC] bg-white p-4"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#182230]">
                {item.field.value}
              </p>
              <div className="mt-2.5">
                <VerificationBadge status={item.field.status} compact />
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="editorial-prose space-y-10 lg:col-span-8">
          {/* 1. Introduction */}
          <section id="introduction">
            <h2 className="text-2xl font-bold text-[#111827]">
              1. {app.shortName} App Introduction
            </h2>
            <div className="mt-3 space-y-4">
              {review.introduction.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 2. What is this app? */}
          <section id="what-is-app">
            <h2 className="text-2xl font-bold text-[#111827]">
              2. What Is {app.name}?
            </h2>
            <div className="mt-3 space-y-4">
              {review.whatIsApp.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 3. Main features */}
          <section id="features">
            <h2 className="text-2xl font-bold text-[#111827]">
              3. Main Features
            </h2>
            <ul className="mt-4 space-y-2.5">
              {app.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#344054] sm:text-base"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#7357F5]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. How the app works */}
          <section id="how-it-works">
            <h2 className="text-2xl font-bold text-[#111827]">
              4. How {app.shortName} Works
            </h2>
            <div className="mt-3 space-y-4">
              {review.howItWorks.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 5. How hosts earn money */}
          <section id="how-hosts-earn">
            <h2 className="text-2xl font-bold text-[#111827]">
              5. How Hosts Earn Money on {app.shortName}
            </h2>
            <div className="mt-3 space-y-4">
              {review.howHostsEarn.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 6. Gift and coin system */}
          <section id="gift-system">
            <h2 className="text-2xl font-bold text-[#111827]">
              6. Gift and Coin System
            </h2>
            <div className="mt-3 space-y-4">
              {review.giftAndCoinSystem.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="pt-1">
                <VerificationBadge status={app.giftSystem.status} />
              </div>
            </div>
          </section>

          {/* 7 & 8. Minimum withdrawal & Available payout methods */}
          <section
            id="withdrawals-payouts"
            className="grid grid-cols-1 gap-5 rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:grid-cols-2"
          >
            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                7. Minimum Withdrawal
              </h2>
              <p className="mt-2 text-sm text-[#344054]">
                {app.minimumWithdrawal.value}
              </p>
              {app.minimumWithdrawal.note && (
                <p className="mt-1.5 text-xs text-[#667085]">
                  {app.minimumWithdrawal.note}
                </p>
              )}
              <div className="mt-3">
                <VerificationBadge status={app.minimumWithdrawal.status} compact />
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                8. Available Payout Methods
              </h2>
              <p className="mt-2 text-sm text-[#344054]">
                {app.withdrawalMethods.value}
              </p>
              {app.withdrawalMethods.note && (
                <p className="mt-1.5 text-xs text-[#667085]">
                  {app.withdrawalMethods.note}
                </p>
              )}
              <div className="mt-3">
                <VerificationBadge status={app.withdrawalMethods.status} compact />
              </div>
            </div>
          </section>

          {/* 9. Host eligibility */}
          <section id="eligibility">
            <h2 className="text-2xl font-bold text-[#111827]">
              9. Host Eligibility
            </h2>
            <p className="mt-3">{app.hostEligibility.value}</p>
            <p className="mt-2 text-sm text-[#475467]">
              Read our full{" "}
              <Link
                href="/guides/live-streaming-app-age-requirements"
                className="font-semibold text-[#5B3DF5] underline"
              >
                Live Streaming App Age & KYC Requirements Guide
              </Link>{" "}
              before uploading identity documents.
            </p>
          </section>

          {/* 10. Agency requirements */}
          <section id="agency">
            <h2 className="text-2xl font-bold text-[#111827]">
              10. Agency Requirements & Support Options
            </h2>
            <div className="mt-3 space-y-4">
              {review.agencyRequirementsDetail.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {app.howToJoinSlug && (
              <div className="mt-4">
                <Link
                  href={`/how-to-join/${app.howToJoinSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2EFFF] px-4 py-2.5 text-sm font-semibold text-[#5B3DF5] transition hover:bg-[#7357F5] hover:text-white"
                >
                  Read Step-by-Step {app.shortName} Registration Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </section>

          {/* 11. Safety and privacy */}
          <section id="safety">
            <h2 className="text-2xl font-bold text-[#111827]">
              11. Safety and Privacy Assessment
            </h2>
            <div className="mt-3 space-y-4">
              {review.safetyAndPrivacyDetail.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <p>
                  <strong>Security Reminder:</strong> Download {app.shortName}{" "}
                  only from verified store pages, never pay upfront host
                  activation fees, and keep personal contact details off stream.
                </p>
              </div>
            </div>
          </section>

          {/* 12 & 13. Advantages & Disadvantages */}
          <section
            id="pros-cons"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#111827]">
                <ShieldCheck className="h-5 w-5 text-[#16A36A]" />
                12. Advantages
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#344054]">
                {app.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A36A]" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#111827]">
                <XCircle className="h-5 w-5 text-rose-600" />
                13. Disadvantages
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#344054]">
                {app.disadvantages.map((dis) => (
                  <li key={dis} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{dis}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 14. User suitability */}
          <section id="suitability">
            <h2 className="text-2xl font-bold text-[#111827]">
              14. Who Should Use {app.shortName}?
            </h2>
            <ul className="mt-3 space-y-2">
              {app.userSuitability.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#344054] sm:text-base"
                >
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#7357F5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 15. Final verdict */}
          <section
            id="verdict"
            className="rounded-2xl border border-[#7357F5]/25 bg-[#F2EFFF]/60 p-6"
          >
            <h2 className="text-2xl font-bold text-[#111827]">
              15. Final Editorial Verdict
            </h2>
            <div className="mt-3 space-y-3">
              {review.finalVerdict.map((p, i) => (
                <p key={i} className="text-sm sm:text-base">
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* 16. FAQs */}
          <section id="faq">
            <h2 className="mb-4 text-2xl font-bold text-[#111827]">
              16. Frequently Asked Questions
            </h2>
            <FaqAccordion items={review.faqs} />
          </section>

          {/* 17. Related app comparisons */}
          <section id="related-comparisons">
            <h2 className="text-2xl font-bold text-[#111827]">
              17. Related App Comparisons
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {review.relatedComparisonSlugs.map((compSlug) => (
                <Link
                  key={compSlug}
                  href={`/compare/${compSlug}`}
                  className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white p-4 text-sm font-semibold capitalize text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
                >
                  <span>{compSlug.replace(/-vs-/g, " vs ").replace(/-/g, " ")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </section>

          {/* Sources */}
          <section
            id="sources"
            className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-5"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#667085]">
              Source References & Verification Links
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {app.sourceReferences.map((src) => (
                <li key={src.url}>
                  <TrackedExternalLink
                    href={src.url}
                    eventName="outbound_app_link"
                    sourcePage={`/apps/${app.slug}`}
                    appSlug={app.slug}
                    ctaLocation="source_reference"
                    className="inline-flex items-center gap-1.5 font-medium text-[#5B3DF5] hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </TrackedExternalLink>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#667085]">
              Last verified on {formatDisplayDate(app.lastUpdated)}. See our{" "}
              <Link href="/editorial-policy" className="underline">
                Editorial Policy
              </Link>{" "}
              for how we audit platform data.
            </p>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <LivengageCTA
              variant="compact"
              headline={`Interested in Hosting on ${app.shortName}?`}
              description={
                app.livengageSupported
                  ? `Livengage provides free host registration guidance and India support for ${app.shortName} and peer streaming apps.`
                  : `Want help comparing ${app.shortName} with India-supported agency platforms like Vone, Chill Chat, and Niki Live? Talk to Livengage for free guidance.`
              }
              sourcePage={`/apps/${app.slug}`}
              campaign={`review_sidebar_${app.id}`}
              appSlug={app.slug}
              livengageHubPath={app.livengageHubPath}
              whatsappMessage={`Hello Livengage! I just read the ${app.name} review on LiveAppCompare and would like guidance on host registration.`}
            />

            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                On This Page
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#475467]">
                <li>
                  <a href="#what-is-app" className="hover:text-[#5B3DF5]">
                    What is {app.shortName}?
                  </a>
                </li>
                <li>
                  <a href="#how-hosts-earn" className="hover:text-[#5B3DF5]">
                    How Hosts Earn Money
                  </a>
                </li>
                <li>
                  <a href="#withdrawals-payouts" className="hover:text-[#5B3DF5]">
                    Withdrawals & Payouts
                  </a>
                </li>
                <li>
                  <a href="#agency" className="hover:text-[#5B3DF5]">
                    Agency Requirements
                  </a>
                </li>
                <li>
                  <a href="#safety" className="hover:text-[#5B3DF5]">
                    Safety & Privacy
                  </a>
                </li>
                <li>
                  <a href="#pros-cons" className="hover:text-[#5B3DF5]">
                    Advantages & Disadvantages
                  </a>
                </li>
                <li>
                  <a href="#verdict" className="hover:text-[#5B3DF5]">
                    Final Verdict
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                Essential Reading
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#111827]">
                <li>
                  <Link
                    href="/guides/live-streaming-app-payout-methods"
                    className="hover:text-[#5B3DF5]"
                  >
                    Live Streaming Payout Methods in India →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/live-streaming-app-withdrawal"
                    className="hover:text-[#5B3DF5]"
                  >
                    Minimum Withdrawal Rules Explained →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/live-streaming-app-privacy"
                    className="hover:text-[#5B3DF5]"
                  >
                    Host Privacy & Security Checklist →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* 18. Bottom Livengage Registration CTA */}
      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline={`Join ${app.livengageSupported ? app.shortName : "Top Live Streaming Apps"} With Guided Registration`}
          description="Apply as a host or explore sub-agency opportunities through Livengage with zero joining fee and India-based WhatsApp support."
          sourcePage={`/apps/${app.slug}`}
          campaign={`review_bottom_${app.id}`}
          appSlug={app.slug}
          livengageHubPath={app.livengageHubPath}
          whatsappMessage={`Hello Livengage! I read the ${app.name} review on LiveAppCompare and want to know my host/agent registration options.`}
        />
      </div>
    </article>
  );
}
