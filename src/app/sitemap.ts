import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { STREAMING_APPS } from "@/data/apps";
import { FEATURED_COMPARISONS } from "@/data/comparisons";
import { GUIDE_ARTICLES } from "@/data/guides";
import { HOW_TO_JOIN_GUIDES } from "@/data/how-to-join";
import { AUTHORS } from "@/data/authors";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const lastMod = new Date(`${SITE_CONFIG.lastGlobalAuditDate}T00:00:00Z`);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}`, lastModified: lastMod, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/apps`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/compare`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/compare-apps`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/live-streaming-app-comparison`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/best-live-streaming-apps-india`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/best-online-earning-apps-india`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/best-live-streaming-apps-without-investment`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/best-live-streaming-apps-for-beginners`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/guides`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/how-to-join`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/editorial-policy`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy-policy`, lastModified: lastMod, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms-and-conditions`, lastModified: lastMod, changeFrequency: "yearly", priority: 0.4 },
  ];

  const appRoutes: MetadataRoute.Sitemap = STREAMING_APPS.map((app) => ({
    url: `${base}/apps/${app.slug}`,
    lastModified: new Date(`${app.lastUpdated}T00:00:00Z`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = FEATURED_COMPARISONS.map((pair) => ({
    url: `${base}/compare/${pair.slug}`,
    lastModified: new Date(`${pair.lastUpdated}T00:00:00Z`),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDE_ARTICLES.map((guide) => ({
    url: `${base}/guides/${guide.slug}`,
    lastModified: new Date(`${guide.lastUpdated}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const joinRoutes: MetadataRoute.Sitemap = HOW_TO_JOIN_GUIDES.map((guide) => ({
    url: `${base}/how-to-join/${guide.slug}`,
    lastModified: new Date(`${guide.lastUpdated}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const authorRoutes: MetadataRoute.Sitemap = AUTHORS.map((author) => ({
    url: `${base}/author/${author.slug}`,
    lastModified: new Date(`${author.lastUpdated}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...appRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...joinRoutes,
    ...authorRoutes,
  ];
}
