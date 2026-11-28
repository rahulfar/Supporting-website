import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { AUTHORS } from "@/data/authors";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/config";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Editorial Policy & App Verification Methodology",
  description:
    "How LiveAppCompare reviews live-streaming apps, verifies official store listings and policies, handles unknown payout figures, determines rankings, and discloses its relationship with Livengage.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Editorial Policy", path: "/editorial-policy" },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="border-b border-[#E4E7EC] pb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold text-[#5B3DF5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
          <span>Trust & Transparency Standard</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Editorial Policy & Verification Methodology
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          Last audited {formatDisplayDate(SITE_CONFIG.lastGlobalAuditDate)}
        </p>
      </header>

      <div className="editorial-prose mt-8 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-[#111827]">
            1. How Apps Are Reviewed
          </h2>
          <p className="mt-3">
            LiveAppCompare evaluates live-streaming and live video-chat
            applications using a structured, centralized data schema covering
            storefront authenticity, developer identity, broadcasting format,
            virtual gifting mechanics, 18+ KYC requirements, agency availability,
            and safety controls. Every review follows the same 18-point editorial
            template so readers can compare platforms consistently.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#111827]">
            2. How App Data & Payout Information Are Verified
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#344054] sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#16A36A]" />
              <span>
                <strong>Primary Sources First:</strong> We verify package IDs,
                developer names, and official policies from Google Play, Apple
                App Store, official developer domains, and official Help Centers.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#16A36A]" />
              <span>
                <strong>Zero Fabricated Numbers:</strong> We never invent star
                ratings, monthly earnings claims, coin-to-INR conversion rates,
                minimum withdrawal thresholds, or agency commission percentages.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#16A36A]" />
              <span>
                <strong>Explicit Verification Labels:</strong> Any payout method
                or threshold that is only visible inside an authenticated host
                wallet is clearly labeled <em>&quot;Check current platform policy&quot;</em>{" "}
                or <em>&quot;Not independently verified.&quot;</em>
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#111827]">
            3. How Editorial Rankings Are Determined
          </h2>
          <p className="mt-3">
            Our India roundup rankings weigh four qualitative factors: (1)
            clarity of official store listings in India, (2) versatility of
            broadcasting formats (such as party rooms vs. solo or 1-on-1 calls),
            (3) transparency of 18+ safety and moderation documentation, and (4)
            accessibility of onboarding support for Indian creators. Rankings are
            editorial assessments—not guarantees of income.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#111827]">
            4. Corrections & Update Cadence
          </h2>
          <p className="mt-3">
            App names, Google Play availability, and withdrawal gateways change
            frequently in India. Every article displays a visible last-updated
            date and source links. Readers or developers who notice an outdated
            store link or policy update can notify us via our{" "}
            <Link href="/contact" className="font-semibold text-[#5B3DF5] underline">
              Contact page
            </Link>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-[#7357F5]/25 bg-[#F2EFFF]/60 p-6">
          <h2 className="text-xl font-bold text-[#111827]">
            5. Agency & Referral Relationship Disclosure
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#344054] sm:text-base">
            LiveAppCompare operates as an independent supporting publication that
            provides referral links and WhatsApp contact paths to{" "}
            <strong>Livengage</strong> for readers who want agency-assisted host
            or sub-agent onboarding. We do not claim that Livengage holds an
            exclusive official corporate partnership with any app publisher, and
            we clearly explain both independent registration and agency-assisted
            options on every onboarding guide.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#111827]">
            6. Editorial Desks
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {AUTHORS.map((author) => (
              <Link
                key={author.slug}
                href={`/author/${author.slug}`}
                className="rounded-2xl border border-[#E4E7EC] bg-white p-5 transition hover:border-[#7357F5]"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                  {author.role}
                </p>
                <h3 className="mt-1 text-base font-bold text-[#111827]">
                  {author.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475467]">
                  {author.shortBio}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
