import type { Metadata } from "next";
import { SITE_CONFIG } from "./config";

export interface SEOOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildMetadata(options: SEOOptions): Metadata {
  const canonicalPath = options.path === "/" ? "" : options.path;
  const url = `${SITE_CONFIG.url}${canonicalPath}`;
  const fullTitle = options.title.includes(SITE_CONFIG.name)
    ? options.title
    : `${options.title} | ${SITE_CONFIG.name}`;

  return {
    title: fullTitle,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: url,
    },
    robots: options.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description: options.description,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: options.type || "website",
      ...(options.type === "article" && options.modifiedTime
        ? { modifiedTime: options.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
    },
  };
}
