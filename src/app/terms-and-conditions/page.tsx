import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/config";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: `Terms and Conditions governing the use of ${SITE_CONFIG.name}, informational disclaimers, trademark ownership, and affiliate/agency referral disclosures.`,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="text-3xl font-extrabold text-[#111827] sm:text-4xl">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-xs text-[#667085]">
        Last updated: {formatDisplayDate(SITE_CONFIG.lastGlobalAuditDate)}
      </p>

      <div className="editorial-prose mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            1. Informational Purpose Only
          </h2>
          <p className="mt-2">
            All app reviews, comparisons, CSV datasets, and onboarding guides
            published on {SITE_CONFIG.name} are provided for general educational
            and informational purposes only. Nothing on this site constitutes
            legal, financial, taxation, or employment advice, nor a guarantee of
            host or agency earnings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            2. Platform Policy Changes & User Responsibility
          </h2>
          <p className="mt-2">
            Live-streaming applications change payout rails, minimum withdrawal
            limits, regional store access, and eligibility terms without advance
            public notice. Users must verify current rules directly inside each
            official application before registering or streaming.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            3. Trademarks & Independence
          </h2>
          <p className="mt-2">
            All third-party application names (including Vone, Poppo Live,
            Chamet, Chill Chat, Niki Live, Bigo Live, Tango, MICO, Azar, Hiyo,
            SuperLive, and StreamKar) are the property of their respective
            owners. {SITE_CONFIG.name} is an independent review publication and
            is not owned by or officially endorsed by those app publishers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            4. Agency Referral Disclosure
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.name} contains referral links to Livengage for readers
            seeking host or sub-agent onboarding support. See our{" "}
            <Link
              href="/editorial-policy"
              className="font-semibold text-[#5B3DF5] underline"
            >
              Editorial Policy
            </Link>{" "}
            for full disclosures.
          </p>
        </section>
      </div>
    </article>
  );
}
