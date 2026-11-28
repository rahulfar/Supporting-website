import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GitCompareArrows, ShieldCheck } from "lucide-react";
import type { StreamingApp } from "@/types/app";

interface AppCardProps {
  app: StreamingApp;
}

export function AppCard({ app }: AppCardProps) {
  const compareHref =
    app.compareKey === "vone"
      ? "/compare/vone-vs-chill-chat"
      : `/compare/vone-vs-${app.compareKey}`;

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#7357F5]/40 hover:shadow-lg hover:shadow-[#111827]/5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
              src={app.logo}
              alt={`${app.name} app icon`}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-xl shadow-xs"
            />
            <div>
              <span className="inline-block rounded-full bg-[#F2EFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B3DF5]">
                {app.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#111827] group-hover:text-[#5B3DF5]">
                <Link href={`/apps/${app.slug}`}>{app.name}</Link>
              </h3>
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#475467]">
          {app.tagline}
        </p>

        <div className="mt-4 space-y-2 rounded-xl bg-[#F7F8FC] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#667085]">Rating status</span>
            <span className="font-semibold text-[#344054]">
              {app.verifiedRating !== null
                ? `${app.verifiedRating.toFixed(1)} / 5`
                : app.ratingLabel}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#667085]">Eligibility</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#111827]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
              18+ KYC
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#667085]">Agency option</span>
            <span className="font-semibold text-[#344054]">
              {app.livengageSupported ? "Livengage Hub Listed" : "Check Policy"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 pt-1">
        <Link
          href={`/apps/${app.slug}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111827] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7357F5]"
        >
          <span>Full Review</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href={compareHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-white px-3 py-2.5 text-xs font-semibold text-[#182230] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
        >
          <GitCompareArrows className="h-3.5 w-3.5" />
          <span>Compare</span>
        </Link>
      </div>
    </article>
  );
}
