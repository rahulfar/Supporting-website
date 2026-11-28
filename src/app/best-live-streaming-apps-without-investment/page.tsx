import { ROUNDUP_PAGES } from "@/data/roundups";
import { buildMetadata } from "@/lib/seo";
import { RoundupTemplate } from "@/components/reviews/RoundupTemplate";

const data = ROUNDUP_PAGES["best-live-streaming-apps-without-investment"];

export const metadata = buildMetadata({
  title: data.seoTitle,
  description: data.seoDescription,
  path: `/${data.slug}`,
  type: "article",
  modifiedTime: data.lastUpdated,
  keywords: [
    "Live streaming app without investment",
    "Online earning app without investment",
    "Free host registration India",
  ],
});

export default function BestLiveStreamingAppsWithoutInvestmentPage() {
  return <RoundupTemplate data={data} />;
}
