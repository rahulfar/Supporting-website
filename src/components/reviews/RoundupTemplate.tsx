import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import type { RoundupPageData } from "@/types/review";
import { getAppById } from "@/data/apps";
import { getAuthorBySlug } from "@/data/authors";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

interface RoundupTemplateProps {
  data: RoundupPageData;
}

export function RoundupTemplate({ data }: RoundupTemplateProps) {
  const author = getAuthorBySlug(data.authorSlug);
  const apps = data.appIds
    .map((id) => getAppById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const path = `/${data.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: data.title, path },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          headline: data.title,
          description: data.seoDescription,
          path,
          dateModified: data.lastUpdated,
          authorName: author?.name || "LiveAppCompare Editorial Research Desk",
          authorUrl: `/author/${author?.slug || "editorial-research-desk"}`,
        })}
      />
      <JsonLd data={faqSchema(data.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#F2EFFF] px-3 py-1 font-bold text-[#5B3DF5]">
            {data.badge}
          </span>
          <span className="text-[#667085]">
            Updated {formatDisplayDate(data.lastUpdated)}
          </span>
          <span className="text-[#667085]">
            By{" "}
            <Link
              href={`/author/${author?.slug || "editorial-research-desk"}`}
              className="font-semibold text-[#111827] hover:text-[#5B3DF5]"
            >
              {author?.name}
            </Link>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          {data.title}
        </h1>

        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-[#475467] sm:text-base">
          {data.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* Quick Comparison Table */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-[#111827]">
          Quick Editorial Comparison Table
        </h2>
        <div className="table-scroll mt-4 overflow-x-auto rounded-2xl border border-[#E4E7EC] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E7EC] bg-[#111827] text-xs uppercase tracking-wider text-white">
                <th className="p-4">Rank</th>
                <th className="p-4">App</th>
                <th className="p-4">Category</th>
                <th className="p-4">Earning Model</th>
                <th className="p-4">Minimum Withdrawal</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F4F7]">
              {apps.map((app, index) => (
                <tr key={app.id} className="align-top hover:bg-[#F7F8FC]">
                  <td className="p-4 font-extrabold text-[#5B3DF5]">
                    #{index + 1}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={app.logo}
                        alt={`${app.name} icon`}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg"
                      />
                      <Link
                        href={`/apps/${app.slug}`}
                        className="font-bold text-[#111827] hover:text-[#5B3DF5]"
                      >
                        {app.name}
                      </Link>
                    </div>
                  </td>
                  <td className="p-4 text-xs font-medium text-[#475467]">
                    {app.category}
                  </td>
                  <td className="p-4 text-xs text-[#344054]">
                    {app.earningModel.value}
                  </td>
                  <td className="p-4">
                    <VerificationBadge
                      status={app.minimumWithdrawal.status}
                      compact
                    />
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/apps/${app.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3DF5] hover:underline"
                    >
                      Review <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ranked App List */}
      <section className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-[#111827]">
          Ranked Live Streaming Platforms
        </h2>
        {apps.map((app, index) => (
          <div
            key={app.id}
            className="rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-sm font-extrabold text-white">
                  #{index + 1}
                </span>
                <Image
                  src={app.logo}
                  alt={`${app.name} logo`}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-xl"
                />
                <div>
                  <h3 className="text-xl font-bold text-[#111827]">
                    <Link
                      href={`/apps/${app.slug}`}
                      className="hover:text-[#5B3DF5]"
                    >
                      {app.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5B3DF5]">
                    {data.rankingNotes[app.id] || app.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/apps/${app.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#7357F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B3DF5]"
                >
                  Full Review <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {app.howToJoinSlug && (
                  <Link
                    href={`/how-to-join/${app.howToJoinSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D5DD] px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#7357F5]"
                  >
                    How to Join
                  </Link>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#F2F4F7] pt-5 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Key Advantages
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#344054]">
                  {app.advantages.slice(0, 3).map((adv) => (
                    <li key={adv} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A36A]" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Key Considerations
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#344054]">
                  {app.disadvantages.slice(0, 3).map((dis) => (
                    <li key={dis} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <span>{dis}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Eligibility, Earning Model, Payout Guidance */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
          <h2 className="text-lg font-bold text-[#111827]">
            Host Eligibility Summary
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#475467]">
            {data.eligibilitySummary.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A36A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
          <h2 className="text-lg font-bold text-[#111827]">
            How the Earning Model Works
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#475467]">
            {data.earningModelOverview.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
          <h2 className="text-lg font-bold text-[#111827]">
            Payout Verification Guidance
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#475467]">
            {data.payoutGuidance.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selection Guide */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-[#111827]">
          How to Choose the Right App for You
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.selectionGuide.map((tip) => (
            <div
              key={tip.title}
              className="rounded-2xl border border-[#E4E7EC] bg-white p-5"
            >
              <h3 className="text-base font-bold text-[#111827]">
                {tip.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-[#111827]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={data.faqs} />
      </section>

      {/* Related Internal Links */}
      <section className="mt-10 rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#667085]">
          Explore Related Roundups & Tools
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {data.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E7EC] bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
            >
              <span>{link.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Want Guided Host Registration in India?"
          description="Connect with Livengage to get free, step-by-step onboarding help on Vone (Poppo Live), Chill Chat (Chamet), and Niki Live—or explore launching your own agency."
          sourcePage={path}
          campaign={`roundup_${data.slug}`}
        />
      </div>
    </article>
  );
}
