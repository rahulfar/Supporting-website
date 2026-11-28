import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
} from "lucide-react";
import { GUIDE_ARTICLES, getGuideBySlug } from "@/data/guides";
import { getAppBySlug } from "@/data/apps";
import { getAuthorBySlug } from "@/data/authors";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDisplayDate, cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    type: "article",
    modifiedTime: guide.lastUpdated,
  });
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const author = getAuthorBySlug(guide.authorSlug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.shortTitle, path: `/guides/${guide.slug}` },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          headline: guide.title,
          description: guide.seoDescription,
          path: `/guides/${guide.slug}`,
          dateModified: guide.lastUpdated,
          authorName: author?.name || "Platform Safety & Payout Policy Desk",
          authorUrl: `/author/${author?.slug || "policy-verification-desk"}`,
        })}
      />
      <JsonLd data={faqSchema(guide.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="editorial-prose lg:col-span-8">
          <header className="border-b border-[#E4E7EC] pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-[#F2EFFF] px-3 py-1 font-bold text-[#5B3DF5]">
                {guide.category}
              </span>
              <span className="text-[#667085]">{guide.readingTime}</span>
              <span className="text-[#667085]">
                Last updated {formatDisplayDate(guide.lastUpdated)}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              {guide.title}
            </h1>
            <p className="mt-3 text-xs text-[#667085]">
              Compiled by{" "}
              <Link
                href={`/author/${author?.slug || "policy-verification-desk"}`}
                className="font-semibold text-[#111827] hover:text-[#5B3DF5]"
              >
                {author?.name}
              </Link>{" "}
              ·{" "}
              <Link href="/editorial-policy" className="underline">
                Verification methodology
              </Link>
            </p>
          </header>

          <div className="mt-6 space-y-4">
            {guide.intro.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-[#344054]">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-[#111827]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#344054] sm:text-base"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#7357F5]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div
                    className={cn(
                      "rounded-2xl border p-5 text-sm leading-relaxed",
                      section.callout.tone === "warning"
                        ? "border-amber-200 bg-amber-50 text-amber-950"
                        : "border-[#7357F5]/25 bg-[#F2EFFF]/70 text-[#182230]"
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      {section.callout.tone === "warning" ? (
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                      ) : (
                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#5B3DF5]" />
                      )}
                      <div>
                        <p className="font-bold">{section.callout.title}</p>
                        <p className="mt-1">{section.callout.body}</p>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* FAQs */}
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-bold text-[#111827]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={guide.faqs} />
          </section>

          {/* Sources */}
          <section className="mt-10 rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
              Referenced Official Sources
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guide.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#5B3DF5] hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <LivengageCTA
              variant="compact"
              headline="Need Verified Onboarding Guidance?"
              description="Speak with Livengage's India team for free registration assistance across supported streaming platforms."
              sourcePage={`/guides/${guide.slug}`}
              campaign={`guide_sidebar_${guide.slug}`}
              livengageHubPath={guide.livengageHubPath}
              whatsappMessage={`Hello Livengage! I read "${guide.title}" on LiveAppCompare and have a question about safe host registration.`}
            />

            {guide.relatedAppSlugs.length > 0 && (
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Related App Reviews
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm font-semibold text-[#111827]">
                  {guide.relatedAppSlugs.map((appSlug) => {
                    const app = getAppBySlug(appSlug);
                    if (!app) return null;
                    return (
                      <li key={appSlug}>
                        <Link
                          href={`/apps/${app.slug}`}
                          className="flex items-center justify-between hover:text-[#5B3DF5]"
                        >
                          <span>{app.name} Review</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {guide.relatedGuideSlugs.length > 0 && (
              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Related Guides
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#111827]">
                  {guide.relatedGuideSlugs.map((gSlug) => {
                    const rel = getGuideBySlug(gSlug);
                    if (!rel) return null;
                    return (
                      <li key={gSlug}>
                        <Link
                          href={`/guides/${rel.slug}`}
                          className="hover:text-[#5B3DF5]"
                        >
                          {rel.shortTitle} →
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Join Through Livengage and Get Registration Guidance"
          description="Skip the confusion around app verification and agency onboarding—connect with Livengage for free host or sub-agent support in India."
          sourcePage={`/guides/${guide.slug}`}
          campaign={`guide_bottom_${guide.slug}`}
          livengageHubPath={guide.livengageHubPath}
        />
      </div>
    </article>
  );
}
