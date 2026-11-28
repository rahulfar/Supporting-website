import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import { STREAMING_APPS } from "@/data/apps";
import { FEATURED_COMPARISONS, getComparisonApps } from "@/data/comparisons";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { HeadToHeadPicker } from "@/components/comparison/HeadToHeadPicker";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "Head-to-Head Live Streaming App Comparisons (India)",
  description:
    "Explore head-to-head live-streaming app matchups including Vone vs Chill Chat, Chill Chat vs Niki Live, Vone vs Bigo Live, and Poppo Live vs Tango.",
  path: "/compare",
});

export default function CompareHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Head-to-Head Comparisons", path: "/compare" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
          Head-to-Head Matchups
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Live Streaming App Head-to-Head Comparisons
        </h1>
        <p className="mt-3 text-base text-[#475467]">
          Pick any two apps below to generate an instant structured comparison
          or browse our editorial matchups for Indian creators.
        </p>
      </div>

      <div className="mt-6">
        <HeadToHeadPicker apps={STREAMING_APPS} sourcePage="/compare" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_COMPARISONS.map((pair) => {
          const { appA, appB } = getComparisonApps(pair);
          return (
            <article
              key={pair.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 transition hover:border-[#7357F5]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-3">
                  <Image
                    src={appA.logo}
                    alt={`${appA.name} logo`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-xl"
                  />
                  <span className="rounded-full bg-[#F2EFFF] px-2.5 py-0.5 text-xs font-extrabold text-[#5B3DF5]">
                    VS
                  </span>
                  <Image
                    src={appB.logo}
                    alt={`${appB.name} logo`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-xl"
                  />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#111827]">
                  <Link
                    href={`/compare/${pair.slug}`}
                    className="hover:text-[#5B3DF5]"
                  >
                    {pair.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-[#475467]">
                  {pair.seoDescription}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#F2F4F7] pt-3">
                <Link
                  href={`/compare/${pair.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3DF5] hover:underline"
                >
                  <GitCompareArrows className="h-4 w-4" />
                  View Full Comparison
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Want Advice Picking Between Two Apps?"
          description="Connect with Livengage on WhatsApp for free host onboarding guidance tailored to Indian creators."
          sourcePage="/compare"
          campaign="compare_hub_bottom"
        />
      </div>
    </div>
  );
}
