import { ROUNDUP_PAGES } from "@/data/roundups";
import { buildMetadata } from "@/lib/seo";
import { RoundupTemplate } from "@/components/reviews/RoundupTemplate";

const data = ROUNDUP_PAGES["best-live-streaming-apps-india"];

export const metadata = buildMetadata({
  title: data.seoTitle,
  description: data.seoDescription,
  path: `/${data.slug}`,
  type: "article",
  modifiedTime: data.lastUpdated,
  keywords: [
    "Best live streaming apps in India",
    "Live streaming app Android",
    "Vone app review",
    "Chill Chat app review",
  ],
});

export default function BestLiveStreamingAppsIndiaPage() {
  return <RoundupTemplate data={data} />;
}
