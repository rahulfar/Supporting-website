"use client";

import { ArrowUpRight, MessageCircle, ShieldCheck, Users } from "lucide-react";
import {
  LIVENGAGE_CONFIG,
  buildLivengageUrl,
  buildWhatsAppUrl,
} from "@/lib/config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface LivengageCTAProps {
  variant?: "banner" | "inline" | "compact";
  headline?: string;
  description?: string;
  sourcePage: string;
  campaign: string;
  appSlug?: string;
  comparisonSlug?: string;
  livengageHubPath?: string | null;
  whatsappMessage?: string;
  className?: string;
}

export function LivengageCTA({
  variant = "banner",
  headline = "Ready to Start Your Live Streaming Journey?",
  description = "Need step-by-step host registration help or looking to build a live-streaming sub-agency in India? Explore free onboarding guidance through Livengage.",
  sourcePage,
  campaign,
  appSlug,
  comparisonSlug,
  livengageHubPath,
  whatsappMessage = "Hello Livengage! I compared apps on LiveAppCompare and would like free guidance on joining as a host or agent.",
  className,
}: LivengageCTAProps) {
  const hostPath = livengageHubPath || LIVENGAGE_CONFIG.paths.becomeHost;
  const hostUrl = buildLivengageUrl(hostPath, {
    campaign,
    content: `${variant}_host_cta`,
  });
  const agentUrl = buildLivengageUrl(LIVENGAGE_CONFIG.paths.becomeAgent, {
    campaign,
    content: `${variant}_agent_cta`,
  });
  const waUrl = buildWhatsAppUrl(whatsappMessage, campaign);

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-[#7357F5]/20 bg-[#F2EFFF]/70 p-5",
          className
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#5B3DF5] shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
            <span>Free Agency Guidance Option</span>
          </div>
          <h3 className="text-lg font-bold text-[#111827]">{headline}</h3>
          <p className="text-sm leading-relaxed text-[#475467]">{description}</p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={hostUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("host_registration_click", {
                  source_page: sourcePage,
                  app_slug: appSlug,
                  comparison_slug: comparisonSlug,
                  cta_location: "compact_cta",
                  destination_url: hostUrl,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7357F5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5B3DF5]"
            >
              Join as Host
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  source_page: sourcePage,
                  app_slug: appSlug,
                  comparison_slug: comparisonSlug,
                  cta_location: "compact_cta",
                  destination_url: waUrl,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#16A36A]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#16A36A] hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4 text-[#16A36A]" />
              WhatsApp Team
            </a>
          </div>
          <p className="text-[11px] leading-relaxed text-[#667085]">
            Editorial disclosure: Livengage is an independent host and agent onboarding agency referenced by LiveAppCompare. Registration is free; always confirm platform terms inside the official app.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12",
        className
      )}
      aria-label="Livengage Onboarding CTA"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7357F5]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#172554]/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#F2EFFF]">
            <Users className="h-3.5 w-3.5 text-[#16A36A]" />
            <span>Livengage Agency Support Option · Zero Joining Fee</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {headline}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
          <p className="text-xs text-slate-400">
            Transparency note: LiveAppCompare is an independent comparison publication affiliated with Livengage for lead referrals. We do not claim exclusive official corporate partnerships with any app publisher.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[240px]">
          <a
            href={hostUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("host_registration_click", {
                source_page: sourcePage,
                app_slug: appSlug,
                comparison_slug: comparisonSlug,
                cta_location: variant,
                destination_url: hostUrl,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7357F5] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5B3DF5]"
          >
            <span>Join as Host</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={agentUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("agent_registration_click", {
                source_page: sourcePage,
                app_slug: appSlug,
                comparison_slug: comparisonSlug,
                cta_location: variant,
                destination_url: agentUrl,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            <span>Become an Agent</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                source_page: sourcePage,
                app_slug: appSlug,
                comparison_slug: comparisonSlug,
                cta_location: variant,
                destination_url: waUrl,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A36A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15803d]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Contact Livengage on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
