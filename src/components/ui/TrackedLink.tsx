"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

interface TrackedExternalLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName;
  sourcePage: string;
  appSlug?: string;
  ctaLocation?: string;
}

export function TrackedExternalLink({
  eventName,
  sourcePage,
  appSlug,
  ctaLocation,
  href,
  onClick,
  children,
  ...rest
}: TrackedExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackEvent(eventName, {
          source_page: sourcePage,
          app_slug: appSlug,
          cta_location: ctaLocation,
          destination_url: href,
        });
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function ReviewVisitTracker({
  appSlug,
  sourcePage,
}: {
  appSlug: string;
  sourcePage: string;
}) {
  useEffect(() => {
    trackEvent("app_review_visit", {
      source_page: sourcePage,
      app_slug: appSlug,
    });
  }, [appSlug, sourcePage]);

  return null;
}
