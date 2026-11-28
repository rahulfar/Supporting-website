import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG, LIVENGAGE_CONFIG } from "@/lib/config";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} covering analytics, outbound links, contact inquiries, and user privacy practices.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="text-3xl font-extrabold text-[#111827] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[#667085]">
        Effective date: {formatDisplayDate(SITE_CONFIG.lastGlobalAuditDate)}
      </p>

      <div className="editorial-prose mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.name} is an informational editorial publication. We do
            not require user accounts, passwords, government ID uploads, or
            payment details on this website. When Google Analytics 4 is enabled
            via our configured measurement ID, anonymized page-view and click
            interaction metrics (such as outbound link and comparison tool
            interactions) may be recorded to improve content quality.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            2. Third-Party Links & Referral Destinations
          </h2>
          <p className="mt-2">
            Our articles link to official app stores (Google Play, Apple App
            Store), official developer websites, and referral onboarding pages
            operated by Livengage ({LIVENGAGE_CONFIG.baseUrl}) as well as
            WhatsApp. Once you leave {SITE_CONFIG.name}, your interactions are
            governed by the respective destination&apos;s privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">
            3. Age Restriction
          </h2>
          <p className="mt-2">
            Content on {SITE_CONFIG.name} regarding live-streaming host
            registration and agency programs is intended strictly for adults
            aged 18 years and older.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111827]">4. Contact</h2>
          <p className="mt-2">
            For privacy questions regarding this publication, email{" "}
            <a
              href={`mailto:${LIVENGAGE_CONFIG.supportEmail}`}
              className="font-semibold text-[#5B3DF5] underline"
            >
              {LIVENGAGE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
