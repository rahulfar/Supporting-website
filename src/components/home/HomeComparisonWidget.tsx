"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import type { StreamingApp } from "@/types/app";
import { buildComparisonMatrix } from "@/lib/comparison";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { trackEvent } from "@/lib/analytics";

interface HomeComparisonWidgetProps {
  apps: StreamingApp[];
}

export function HomeComparisonWidget({ apps }: HomeComparisonWidgetProps) {
  const [appAId, setAppAId] = useState(apps[0]?.id || "vone");
  const [appBId, setAppBId] = useState(apps[1]?.id || "chill-chat");

  const appA = apps.find((a) => a.id === appAId) || apps[0];
  const appB = apps.find((a) => a.id === appBId) || apps[1];

  const rows = buildComparisonMatrix(appA, appB).slice(0, 7);
  const directCompareUrl = `/compare/${appA.compareKey}-vs-${appB.compareKey}`;

  return (
    <div className="rounded-3xl border border-[#E4E7EC] bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#E4E7EC] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="home-compare-a"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#667085]"
            >
              First App
            </label>
            <select
              id="home-compare-a"
              value={appAId}
              onChange={(e) => {
                setAppAId(e.target.value);
                trackEvent("comparison_tool_use", {
                  source_page: "/",
                  cta_location: "home_widget",
                  extra: `${e.target.value}_vs_${appBId}`,
                });
              }}
              className="w-full rounded-xl border border-[#D0D5DD] bg-[#F7F8FC] px-3.5 py-2.5 text-sm font-semibold text-[#111827] focus:border-[#7357F5] focus:bg-white focus:outline-none"
            >
              {apps.map((app) => (
                <option key={app.id} value={app.id} disabled={app.id === appBId}>
                  {app.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="home-compare-b"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#667085]"
            >
              Second App
            </label>
            <select
              id="home-compare-b"
              value={appBId}
              onChange={(e) => {
                setAppBId(e.target.value);
                trackEvent("comparison_tool_use", {
                  source_page: "/",
                  cta_location: "home_widget",
                  extra: `${appAId}_vs_${e.target.value}`,
                });
              }}
              className="w-full rounded-xl border border-[#D0D5DD] bg-[#F7F8FC] px-3.5 py-2.5 text-sm font-semibold text-[#111827] focus:border-[#7357F5] focus:bg-white focus:outline-none"
            >
              {apps.map((app) => (
                <option key={app.id} value={app.id} disabled={app.id === appAId}>
                  {app.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={directCompareUrl}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7357F5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5B3DF5]"
          >
            <GitCompareArrows className="h-4 w-4" />
            <span>Full Head-to-Head</span>
          </Link>
          <Link
            href="/compare-apps"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D5DD] px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
          >
            <span>Compare 3+ Apps</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="table-scroll mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E4E7EC]">
              <th className="w-44 py-3 pr-4 text-xs font-bold uppercase tracking-wider text-[#667085]">
                Criterion
              </th>
              <th className="w-1/2 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={appA.logo}
                    alt={`${appA.name} logo`}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-lg"
                  />
                  <div>
                    <p className="font-bold text-[#111827]">{appA.name}</p>
                    <Link
                      href={`/apps/${appA.slug}`}
                      className="text-xs font-medium text-[#7357F5] hover:underline"
                    >
                      Read review →
                    </Link>
                  </div>
                </div>
              </th>
              <th className="w-1/2 pl-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={appB.logo}
                    alt={`${appB.name} logo`}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-lg"
                  />
                  <div>
                    <p className="font-bold text-[#111827]">{appB.name}</p>
                    <Link
                      href={`/apps/${appB.slug}`}
                      className="text-xs font-medium text-[#7357F5] hover:underline"
                    >
                      Read review →
                    </Link>
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2F4F7]">
            {rows.map((row) => (
              <tr key={row.key} className="align-top">
                <th
                  scope="row"
                  className="py-4 pr-4 text-xs font-bold uppercase tracking-wide text-[#475467]"
                >
                  {row.label}
                </th>
                <td className="px-4 py-4">
                  <p className="text-sm leading-relaxed text-[#182230]">
                    {row.appAValue}
                  </p>
                  <div className="mt-2">
                    <VerificationBadge status={row.appAStatus} compact />
                  </div>
                </td>
                <td className="py-4 pl-4">
                  <p className="text-sm leading-relaxed text-[#182230]">
                    {row.appBValue}
                  </p>
                  <div className="mt-2">
                    <VerificationBadge status={row.appBStatus} compact />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
