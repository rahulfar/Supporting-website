import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LivengageCTA } from "@/components/ui/LivengageCTA";

export const metadata = buildMetadata({
  title: "About LiveAppCompare — Independent Live Streaming App Research for India",
  description:
    "Learn why LiveAppCompare was created, how we research live-streaming apps for Indian creators, and how our editorial publication supports safe onboarding with Livengage.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold text-[#5B3DF5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
          About Publication
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Clarity and Transparency for India&apos;s Live-Streaming Creators
        </h1>
        <div className="editorial-prose mt-4 space-y-4 text-base">
          <p>
            Searching for live-streaming host opportunities in India often leads
            to contradictory claims: shifting app names, exaggerated daily salary
            promises, unverified APK links, and confusing agency terms.
            <strong> LiveAppCompare</strong> was built as a dedicated editorial
            comparison publication to fix that information gap.
          </p>
          <p>
            We maintain a centralized, source-checked catalog of 10 prominent
            live-streaming and social video-chat apps—including Vone (Poppo Live),
            Chill Chat (Chamet), Niki Live, Bigo Live, Tango, MICO, Azaar, Hiyo,
            SuperLive, and StreamKar—alongside interactive comparison tools,
            downloadable CSV datasets, name-change explainers, and safety
            guides.
          </p>
          <p>
            For creators who decide they want guided, zero-fee onboarding help
            or want to explore building a sub-agency in India, we provide clear,
            disclosed referral pathways to <strong>Livengage</strong> alongside
            direct official app store links for independent sign-ups.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/editorial-policy"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7357F5]"
          >
            Read Our Editorial Policy
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/live-streaming-app-comparison"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5]"
          >
            Explore Comparison Table
          </Link>
        </div>
      </div>

      <div className="mt-12">
        <LivengageCTA
          variant="banner"
          headline="Looking to Start as a Host or Agent?"
          description="Connect with Livengage for free India onboarding support on supported live-streaming platforms."
          sourcePage="/about"
          campaign="about_page_cta"
        />
      </div>
    </div>
  );
}
