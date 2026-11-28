import Link from "next/link";
import { FileSpreadsheet, GitCompareArrows } from "lucide-react";
import { STREAMING_APPS } from "@/data/apps";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FeaturedAppsGrid } from "@/components/home/FeaturedAppsGrid";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "All Live Streaming App Reviews (India) — Complete Directory",
  description:
    "Browse independent reviews of 10 live-streaming apps in India: Vone (Poppo Live), Chill Chat (Chamet), Niki Live, Bigo Live, Tango, MICO, Azaar, Hiyo, SuperLive, and StreamKar.",
  path: "/apps",
});

export default function AppsDirectoryPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "App Reviews", path: "/apps" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mb-10 flex flex-col gap-5 border-b border-[#E4E7EC] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
            10 Audited Applications
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Live Streaming App Reviews for India
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475467]">
            Every review is built from our centralized, source-checked app
            database. We separate verified store listings and published policies
            from unverified payout numbers so you know exactly what to confirm
            before registering.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/compare-apps"
            className="inline-flex items-center gap-2 rounded-xl bg-[#7357F5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5B3DF5]"
          >
            <GitCompareArrows className="h-4 w-4" />
            Compare Apps
          </Link>
          <Link
            href="/live-streaming-app-comparison"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5]"
          >
            <FileSpreadsheet className="h-4 w-4 text-[#7357F5]" />
            Export CSV Table
          </Link>
        </div>
      </div>

      <FeaturedAppsGrid apps={STREAMING_APPS} />

      <div className="mt-16">
        <LivengageCTA
          variant="banner"
          headline="Want Help Choosing the Right Live Streaming App?"
          description="Talk to Livengage's onboarding desk for free guidance on host registration across Vone, Chill Chat, Niki Live, and more."
          sourcePage="/apps"
          campaign="apps_directory_cta"
        />
      </div>
    </div>
  );
}
