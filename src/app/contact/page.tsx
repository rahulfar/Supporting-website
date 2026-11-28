import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { LIVENGAGE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildMetadata({
  title: "Contact LiveAppCompare & Livengage Onboarding Desk",
  description:
    "Report outdated live-streaming app policies, submit editorial corrections, or connect directly with Livengage's India host and agent support team via WhatsApp or email.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  const directWaUrl = buildWhatsAppUrl(
    "Hello Livengage! I have a question from LiveAppCompare's Contact page.",
    "contact_page_direct"
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mb-10 max-w-3xl">
        <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
          Editorial & Onboarding Support
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-base text-[#475467]">
          Need host or sub-agency registration guidance, or spotted an official
          platform policy change we should audit? Use the validated form below
          or connect directly via Livengage&apos;s verified channels.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-6">
            <h2 className="text-lg font-bold text-[#111827]">
              Direct Verified Livengage Channels
            </h2>
            <p className="mt-1.5 text-sm text-[#475467]">
              For fastest host and agency onboarding assistance in India:
            </p>
            <div className="mt-5 space-y-3">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#16A36A]/30 bg-white p-4 text-sm font-semibold text-[#111827] transition hover:border-[#16A36A]"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#16A36A]" />
                <div>
                  <p>WhatsApp Support Desk</p>
                  <p className="text-xs font-normal text-[#667085]">
                    +{LIVENGAGE_CONFIG.whatsappNumber}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${LIVENGAGE_CONFIG.supportEmail}`}
                className="flex items-center gap-3 rounded-xl border border-[#E4E7EC] bg-white p-4 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5]"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#5B3DF5]" />
                <div>
                  <p>Support Email</p>
                  <p className="text-xs font-normal text-[#667085]">
                    {LIVENGAGE_CONFIG.supportEmail}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p>
                <strong>Safety reminder:</strong> Never share your app account
                password, SMS OTP, or bank PIN over email or WhatsApp. Host and
                agent onboarding through Livengage is free.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
