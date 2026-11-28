"use client";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "host_registration_click"
  | "agent_registration_click"
  | "comparison_tool_use"
  | "app_review_visit"
  | "outbound_app_link"
  | "csv_export"
  | "contact_form_submit";

export interface AnalyticsPayload {
  source_page: string;
  app_slug?: string;
  comparison_slug?: string;
  cta_location?: string;
  destination_url?: string;
  extra?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      target: string | Date,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload
): void {
  if (typeof window === "undefined") return;

  const eventParams = {
    source_page: payload.source_page,
    app_slug: payload.app_slug,
    comparison_slug: payload.comparison_slug,
    cta_location: payload.cta_location,
    destination_url: payload.destination_url,
    extra: payload.extra,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParams);
  }
}
