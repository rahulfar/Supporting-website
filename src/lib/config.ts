export const SITE_CONFIG = {
  name: "LiveAppCompare",
  tagline: "Independent Live-Streaming App Comparison & Review Publication for India",
  description:
    "Compare live-streaming apps in India, understand host earning mechanics, verify payout and safety policies, and choose the right platform before registering.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://liveappcompare.in").replace(/\/$/, ""),
  locale: "en_IN",
  lastGlobalAuditDate: "2026-11-27",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
} as const;

export const LIVENGAGE_CONFIG = {
  brandName: "Livengage",
  baseUrl: (
    process.env.NEXT_PUBLIC_LIVENGAGE_URL || "https://livengage-web.vercel.app"
  ).replace(/\/$/, ""),
  whatsappNumber:
    process.env.NEXT_PUBLIC_LIVENGAGE_WHATSAPP_NUMBER || "918796802120",
  supportEmail:
    process.env.NEXT_PUBLIC_LIVENGAGE_SUPPORT_EMAIL || "support@livengage.com",
  paths: {
    becomeHost: "/become-a-host",
    becomeAgent: "/become-an-agent",
    contact: "/contact-us",
    voneAgency: "/vone-app-agency",
    chillChatAgency: "/chill-chat-agency",
    nikiLiveAgency: "/niki-live-agency",
    chametAgency: "/chamet-agency",
    bigoLiveAgency: "/bigo-live-agency",
    earningApps: "/earning-apps",
  },
} as const;

export interface UTMParams {
  source?: string;
  medium?: string;
  campaign: string;
  content?: string;
}

export function buildLivengageUrl(path: string, utm: UTMParams): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${LIVENGAGE_CONFIG.baseUrl}${normalizedPath}`);
  url.searchParams.set("utm_source", utm.source || "liveappcompare");
  url.searchParams.set("utm_medium", utm.medium || "editorial_referral");
  url.searchParams.set("utm_campaign", utm.campaign);
  if (utm.content) {
    url.searchParams.set("utm_content", utm.content);
  }
  return url.toString();
}

export function buildWhatsAppUrl(message: string, utmCampaign: string): string {
  const fullMessage = `${message} [Ref: LiveAppCompare | ${utmCampaign}]`;
  const url = new URL(`https://wa.me/${LIVENGAGE_CONFIG.whatsappNumber}`);
  url.searchParams.set("text", fullMessage);
  return url.toString();
}
