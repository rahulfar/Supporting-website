import { STREAMING_APPS } from "@/data/apps";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DataComparisonTableClient } from "@/components/comparison/DataComparisonTableClient";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "Live Streaming App Comparison Table (India) — Filter, Sort & Export CSV",
  description:
    "Searchable, sortable, downloadable CSV comparison database of 10 live-streaming apps in India covering earning models, gift systems, payout verification, 18+ eligibility, and safety.",
  path: "/live-streaming-app-comparison",
});

export default async function DataComparisonTablePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    {
      name: "Live Streaming App Comparison Table",
      path: "/live-streaming-app-comparison",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mb-8 max-w-3xl">
        <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
          Open Comparison Dataset · CSV Downloadable
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Live Streaming App Comparison Table (India)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475467]">
          Filter, sort, and export structured data across all 10 reviewed
          applications. Every cell displays its exact verification status—no
          fabricated payout figures or invented ratings.
        </p>
      </div>

      <DataComparisonTableClient
        apps={STREAMING_APPS}
        initialQuery={typeof q === "string" ? q : ""}
      />

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Need Personal Guidance Selecting a Platform?"
          description="Our referral partner Livengage helps Indian hosts and sub-agents get started safely with free onboarding support."
          sourcePage="/live-streaming-app-comparison"
          campaign="data_table_bottom"
        />
      </div>
    </div>
  );
}
