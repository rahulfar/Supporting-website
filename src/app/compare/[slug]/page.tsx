import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { STREAMING_APPS } from "@/data/apps";
import {
  FEATURED_COMPARISONS,
  getComparisonApps,
  resolveComparisonBySlug,
} from "@/data/comparisons";
import { getAuthorBySlug } from "@/data/authors";
import { buildComparisonMatrix } from "@/lib/comparison";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { HeadToHeadPicker } from "@/components/comparison/HeadToHeadPicker";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export function generateStaticParams() {
  return FEATURED_COMPARISONS.map((pair) => ({ slug: pair.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = resolveComparisonBySlug(slug);
  if (!pair) return {};

  return buildMetadata({
    title: pair.seoTitle,
    description: pair.seoDescription,
    path: `/compare/${slug}`,
    type: "article",
    modifiedTime: pair.lastUpdated,
  });
}

export default async function HeadToHeadComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = resolveComparisonBySlug(slug);
  if (!pair) {
    notFound();
  }

  const { appA, appB } = getComparisonApps(pair);
  const author = getAuthorBySlug(pair.authorSlug);
  const matrix = buildComparisonMatrix(appA, appB);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Comparisons", path: "/compare" },
    { name: `${appA.shortName} vs ${appB.shortName}`, path: `/compare/${slug}` },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          headline: pair.title,
          description: pair.seoDescription,
          path: `/compare/${slug}`,
          dateModified: pair.lastUpdated,
          authorName: author?.name || "LiveAppCompare Editorial Research Desk",
          authorUrl: `/author/${author?.slug || "editorial-research-desk"}`,
        })}
      />
      <JsonLd data={faqSchema(pair.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <header className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3">
            <Image
              src={appA.logo}
              alt={`${appA.name} icon`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl"
            />
            <span className="rounded-full bg-[#111827] px-3 py-1 text-xs font-extrabold text-white">
              VS
            </span>
            <Image
              src={appB.logo}
              alt={`${appB.name} icon`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl"
            />
          </div>
          <span className="text-xs font-medium text-[#667085]">
            Updated {formatDisplayDate(pair.lastUpdated)} ·{" "}
            <Link
              href={`/author/${author?.slug || "editorial-research-desk"}`}
              className="font-semibold text-[#111827] hover:text-[#5B3DF5]"
            >
              {author?.name}
            </Link>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          {pair.title}
        </h1>
        <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-[#475467] sm:text-base">
          {pair.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-6">
          <HeadToHeadPicker
            apps={STREAMING_APPS}
            initialA={appA.compareKey}
            initialB={appB.compareKey}
            sourcePage={`/compare/${slug}`}
          />
        </div>
      </header>

      {/* Side-by-Side Table */}
      <section className="mt-10" aria-labelledby="comparison-table-heading">
        <h2
          id="comparison-table-heading"
          className="text-2xl font-bold text-[#111827]"
        >
          Complete Side-by-Side Comparison Table
        </h2>
        <div className="table-scroll mt-4 overflow-x-auto rounded-3xl border border-[#E4E7EC] bg-white shadow-sm">
          <table className="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E7EC] bg-[#F7F8FC]">
                <th className="w-48 p-4 text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Comparison Criteria
                </th>
                <th className="w-1/2 p-4">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={appA.logo}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-lg"
                    />
                    <div>
                      <p className="font-bold text-[#111827]">{appA.name}</p>
                      <Link
                        href={`/apps/${appA.slug}`}
                        className="text-xs font-semibold text-[#5B3DF5] hover:underline"
                      >
                        Full review →
                      </Link>
                    </div>
                  </div>
                </th>
                <th className="w-1/2 p-4">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={appB.logo}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-lg"
                    />
                    <div>
                      <p className="font-bold text-[#111827]">{appB.name}</p>
                      <Link
                        href={`/apps/${appB.slug}`}
                        className="text-xs font-semibold text-[#5B3DF5] hover:underline"
                      >
                        Full review →
                      </Link>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F4F7]">
              {matrix.map((row) => (
                <tr key={row.key} className="align-top">
                  <th
                    scope="row"
                    className="p-4 text-xs font-bold uppercase tracking-wide text-[#475467]"
                  >
                    {row.label}
                  </th>
                  <td className="p-4">
                    <p className="leading-relaxed text-[#182230]">
                      {row.appAValue}
                    </p>
                    <div className="mt-2">
                      <VerificationBadge status={row.appAStatus} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="leading-relaxed text-[#182230]">
                      {row.appBValue}
                    </p>
                    <div className="mt-2">
                      <VerificationBadge status={row.appBStatus} compact />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* App Overview & Feature Comparison */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {[appA, appB].map((app) => (
          <div
            key={app.id}
            className="rounded-2xl border border-[#E4E7EC] bg-white p-6"
          >
            <div className="flex items-center gap-3">
              <Image
                src={app.logo}
                alt={`${app.name} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl"
              />
              <div>
                <h2 className="text-xl font-bold text-[#111827]">
                  {app.name} Overview & Features
                </h2>
                <p className="text-xs text-[#667085]">{app.category}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475467]">
              {app.description}
            </p>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-[#667085]">
              Key Features
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-[#344054]">
              {app.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7357F5]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Pros
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#344054]">
              {app.advantages.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A36A]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-rose-700">
              Cons
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#344054]">
              {app.disadvantages.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[#F2F4F7] pt-4">
              <Link
                href={`/apps/${app.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
              >
                Read complete {app.shortName} review
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Beginner & Indian Host Verdicts */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
          <h2 className="text-xl font-bold text-[#111827]">
            Which App Is Better for Beginners?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#344054] sm:text-base">
            {pair.beginnerVerdict}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
          <h2 className="text-xl font-bold text-[#111827]">
            Which App Is More Suitable for Indian Hosts?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#344054] sm:text-base">
            {pair.indianHostVerdict}
          </p>
        </div>
      </section>

      {/* Final Comparison Verdict */}
      <section className="mt-10 rounded-3xl border border-[#7357F5]/25 bg-[#F2EFFF]/60 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#111827]">
          Final Comparison Verdict
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#182230] sm:text-base">
          {pair.finalVerdict.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-[#111827]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={pair.faqs} />
      </section>

      {/* CTA */}
      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline={`Ready to Register on ${appA.shortName} or ${appB.shortName}?`}
          description="Get free India onboarding guidance from Livengage—compare agency support options, clarify eligibility, and start with zero joining fees."
          sourcePage={`/compare/${slug}`}
          campaign={`compare_${slug}`}
          comparisonSlug={slug}
          livengageHubPath={appA.livengageHubPath || appB.livengageHubPath}
          whatsappMessage={`Hello Livengage! I compared ${appA.name} vs ${appB.name} on LiveAppCompare and would like free host registration guidance.`}
        />
      </div>
    </article>
  );
}
