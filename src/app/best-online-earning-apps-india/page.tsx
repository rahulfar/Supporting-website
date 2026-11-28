import { ROUNDUP_PAGES } from "@/data/roundups";
import { buildMetadata } from "@/lib/seo";
import { RoundupTemplate } from "@/components/reviews/RoundupTemplate";

const data = ROUNDUP_PAGES["best-online-earning-apps-india"];

export const metadata = buildMetadata({
  title: data.seoTitle,
  description: data.seoDescription,
  path: `/${data.slug}`,
  type: "article",
  modifiedTime: data.lastUpdated,
  keywords: [
    "Best online earning apps in India 2026",
    "Best live streaming apps in India",
    "Live streaming app without investment",
  ],
});

export default function BestOnlineEarningAppsIndiaPage() {
  return <RoundupTemplate data={data} />;
}
