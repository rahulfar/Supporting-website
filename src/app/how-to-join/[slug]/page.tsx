import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { HOW_TO_JOIN_GUIDES, getHowToJoinBySlug } from "@/data/how-to-join";
import { getAppById } from "@/data/apps";
import { getAuthorBySlug } from "@/data/authors";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export function generateStaticParams() {
  return HOW_TO_JOIN_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getHowToJoinBySlug(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/how-to-join/${guide.slug}`,
    type: "article",
    modifiedTime: guide.lastUpdated,
  });
}

export default async function HowToJoinGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getHowToJoinBySlug(slug);
  if (!guide) notFound();

  const app = guide.appId ? getAppById(guide.appId) : null;
  const author = getAuthorBySlug(guide.authorSlug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "How to Join", path: "/how-to-join" },
    { name: guide.title, path: `/how-to-join/${guide.slug}` },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          headline: guide.title,
          description: guide.seoDescription,
          path: `/how-to-join/${guide.slug}`,
          dateModified: guide.lastUpdated,
          authorName: author?.name || "LiveAppCompare Editorial Research Desk",
          authorUrl: `/author/${author?.slug || "editorial-research-desk"}`,
        })}
      />
      <JsonLd data={faqSchema(guide.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <header className="border-b border-[#E4E7EC] pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-[#F2EFFF] px-3 py-1 font-bold text-[#5B3DF5]">
                Registration Walkthrough
              </span>
              <span className="text-[#667085]">
                Updated {formatDisplayDate(guide.lastUpdated)}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              {guide.title}
            </h1>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475467] sm:text-base">
              {guide.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </header>

          {/* Step-by-Step Process */}
          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              Step-by-Step Joining Process
            </h2>
            <ol className="mt-5 space-y-4">
              {guide.steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7357F5] text-sm font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#111827]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Required Documents & Eligibility */}
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
              <h2 className="text-lg font-bold text-[#111827]">
                Required Documents & Checks
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#344054]">
                {guide.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7357F5]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
              <h2 className="text-lg font-bold text-[#111827]">
                Eligibility Requirements
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#344054]">
                {guide.hostEligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16A36A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Independent vs Agency */}
          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              Joining Independently vs. Joining Through an Agency
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                <h3 className="text-base font-bold text-[#111827]">
                  Independent Registration
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#475467]">
                  {guide.independentVsAgency.independent.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#667085]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#7357F5]/30 bg-[#F2EFFF]/50 p-5">
                <h3 className="text-base font-bold text-[#111827]">
                  Agency-Supported Registration (e.g., Livengage)
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#344054]">
                  {guide.independentVsAgency.agency.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5B3DF5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Common Registration Problems */}
          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              Common Registration Problems & Fixes
            </h2>
            <div className="mt-4 space-y-3">
              {guide.commonProblems.map((item) => (
                <div
                  key={item.problem}
                  className="rounded-2xl border border-[#E4E7EC] bg-white p-5"
                >
                  <h3 className="text-sm font-bold text-[#111827] sm:text-base">
                    Issue: {item.problem}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475467]">
                    <strong>Recommended fix:</strong> {item.resolution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Safety Reminders */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-amber-950">
              <AlertTriangle className="h-5 w-5 text-amber-700" />
              Important Safety & Disclosure Notice
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-amber-950">
              {guide.safetyReminders.map((rem) => (
                <li key={rem}>• {rem}</li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="mb-4 text-2xl font-bold text-[#111827]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={guide.faqs} />
          </section>

          {/* Sources */}
          <section className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
              Official Sources & Onboarding Links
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

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <LivengageCTA
              variant="compact"
              headline="Register With Free Agency Guidance"
              description="Get step-by-step WhatsApp assistance from Livengage's onboarding desk in India—zero registration fee."
              sourcePage={`/how-to-join/${guide.slug}`}
              campaign={`join_sidebar_${guide.slug}`}
              appSlug={app?.slug}
              livengageHubPath={guide.livengageHubPath}
              whatsappMessage={`Hello Livengage! I read the "${guide.title}" guide on LiveAppCompare and would like free registration assistance.`}
            />

            {app && (
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Full Platform Review
                </h3>
                <p className="mt-2 text-sm text-[#475467]">
                  Want to compare {app.shortName}&apos;s features, pros/cons, and
                  safety profile before signing up?
                </p>
                <Link
                  href={`/apps/${app.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
                >
                  Read {app.name} Review <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Want to Start Earning as a Live Streaming Host or Agent?"
          description="Connect with Livengage on WhatsApp or register online for free, step-by-step onboarding support in India."
          sourcePage={`/how-to-join/${guide.slug}`}
          campaign={`join_bottom_${guide.slug}`}
          appSlug={app?.slug}
          livengageHubPath={guide.livengageHubPath}
          whatsappMessage={`Hello Livengage! I want to start registration after reading "${guide.title}" on LiveAppCompare.`}
        />
      </div>
    </article>
  );
}
