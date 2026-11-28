import Link from "next/link";
import { FileSpreadsheet } from "lucide-react";
import { STREAMING_APPS } from "@/data/apps";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MultiAppCompareClient } from "@/components/comparison/MultiAppCompareClient";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "Compare Live Streaming Apps Side by Side — Interactive Tool",
  description:
    "Select 2 to 4 live-streaming apps in India to compare earning models, gift systems, payout methods, 18+ eligibility, agency opportunities, and safety controls side by side.",
  path: "/compare-apps",
});

export default function CompareAppsToolPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Compare Apps Tool", path: "/compare-apps" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
            Interactive Data Tool
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Compare Live Streaming Apps Side by Side
          </h1>
          <p className="mt-2 text-base text-[#475467]">
            Powered by LiveAppCompare&apos;s centralized verified dataset. Pick
            up to 4 apps to evaluate features, earning mechanics, payout
            verification status, and safety policies together.
          </p>
        </div>

        <Link
          href="/live-streaming-app-comparison"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5]"
        >
          <FileSpreadsheet className="h-4 w-4 text-[#7357F5]" />
          <span>Switch to Full CSV Table</span>
        </Link>
      </div>

      <MultiAppCompareClient apps={STREAMING_APPS} />

      <div className="mt-14">
        <LivengageCTA
          variant="banner"
          headline="Still Unsure Which App Fits Your Profile?"
          description="Message Livengage's onboarding desk on WhatsApp or apply online for free advice on choosing between Vone, Chill Chat, Niki Live, and peer platforms."
          sourcePage="/compare-apps"
          campaign="compare_tool_bottom"
        />
      </div>
    </div>
  );
}
