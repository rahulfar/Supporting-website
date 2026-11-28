import Link from "next/link";
import { ArrowRight, UserCheck } from "lucide-react";
import { HOW_TO_JOIN_GUIDES } from "@/data/how-to-join";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "How to Join Live Streaming Apps as a Host or Agent (India Guides)",
  description:
    "Step-by-step registration guides for Vone (Poppo Live), Chill Chat (Chamet), Niki Live, and live-streaming agency onboarding in India.",
  path: "/how-to-join",
});

export default function HowToJoinIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "How to Join Guides", path: "/how-to-join" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
          <UserCheck className="h-3.5 w-3.5" />
          Step-by-Step Onboarding
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          How to Join Live Streaming Apps as a Host or Agent
        </h1>
        <p className="mt-3 text-base text-[#475467]">
          Clear registration walkthroughs covering verified store downloads,
          18+ eligibility, independent vs. agency onboarding, and common
          troubleshooting fixes.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {HOW_TO_JOIN_GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 transition hover:border-[#7357F5]/40 hover:shadow-md"
          >
            <div>
              <p className="text-xs font-semibold text-[#667085]">
                Updated {formatDisplayDate(guide.lastUpdated)} ·{" "}
                {guide.steps.length} Verified Steps
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#111827]">
                <Link
                  href={`/how-to-join/${guide.slug}`}
                  className="hover:text-[#5B3DF5]"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                {guide.intro[0]}
              </p>
            </div>
            <div className="mt-5 border-t border-[#F2F4F7] pt-3">
              <Link
                href={`/how-to-join/${guide.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
              >
                Open Registration Checklist
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Want Free Host or Agency Onboarding Support?"
          description="Reach out to Livengage via web registration or WhatsApp for guided India onboarding with zero joining fees."
          sourcePage="/how-to-join"
          campaign="how_to_join_hub_bottom"
        />
      </div>
    </div>
  );
}
