import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { GUIDE_ARTICLES } from "@/data/guides";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "Safety, Payout, Privacy & Name-Change Guides for Live Streaming Hosts",
  description:
    "Read verified guides covering Chamet vs Chill Chat, Vone vs Poppo Live, Indian payout methods, minimum withdrawals, 18+ age eligibility, and host privacy controls.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ];

  const categories = [
    "Name Change & Rebrand",
    "Safety & Legitimacy",
    "Payouts & Withdrawals",
    "Privacy & Eligibility",
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
          Policy & Safety Desk
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Live Streaming Safety, Payout & Name-Change Guides
        </h1>
        <p className="mt-3 text-base text-[#475467]">
          Objective, source-backed explainers helping Indian creators verify app
          rebrands, protect personal privacy, understand 18+ KYC rules, and
          navigate payouts safely.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {categories.map((cat) => {
          const items = GUIDE_ARTICLES.filter((g) => g.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat}>
              <h2 className="mb-4 text-xl font-bold text-[#111827]">{cat}</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {items.map((guide) => (
                  <article
                    key={guide.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 transition hover:border-[#7357F5]/40 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#667085]">
                        <span className="rounded-full bg-[#F2EFFF] px-2.5 py-0.5 font-semibold text-[#5B3DF5]">
                          {guide.category}
                        </span>
                        <span>{guide.readingTime}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[#111827]">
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
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Have Questions Before Registering as a Host?"
          description="Talk directly with Livengage's India onboarding team on WhatsApp for free guidance."
          sourcePage="/guides"
          campaign="guides_hub_bottom"
        />
      </div>
    </div>
  );
}
