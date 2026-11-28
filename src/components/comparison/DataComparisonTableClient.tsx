"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { AppCategory, StreamingApp } from "@/types/app";
import { generateComparisonCsv } from "@/lib/comparison";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { trackEvent } from "@/lib/analytics";
import { formatDisplayDate } from "@/lib/utils";

type SortKey = "editorialRank" | "name" | "category";

const CATEGORIES: Array<"All" | AppCategory> = [
  "All",
  "Live Streaming & Party",
  "Video Chat & Social",
  "Live Entertainment",
  "Voice & Video Social",
];

interface DataComparisonTableClientProps {
  apps: StreamingApp[];
  initialQuery?: string;
}

export function DataComparisonTableClient({
  apps,
  initialQuery = "",
}: DataComparisonTableClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<"All" | AppCategory>("All");
  const [livengageOnly, setLivengageOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("editorialRank");
  const [sortAsc, setSortAsc] = useState(true);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = apps.filter((app) => {
      const catOk = category === "All" || app.category === category;
      const agencyOk = !livengageOnly || app.livengageSupported;
      const searchOk =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.alternateNames.some((n) => n.toLowerCase().includes(q)) ||
        app.category.toLowerCase().includes(q) ||
        app.earningModel.value.toLowerCase().includes(q) ||
        app.withdrawalMethods.value.toLowerCase().includes(q) ||
        app.indiaAvailability.value.toLowerCase().includes(q);
      return catOk && agencyOk && searchOk;
    });

    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "editorialRank") {
        cmp = a.editorialRank - b.editorialRank;
      } else if (sortKey === "name") {
        cmp = a.name.localeCompare(b.name);
      } else {
        cmp = a.category.localeCompare(b.category);
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [apps, query, category, livengageOnly, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const handleExportCsv = () => {
    const csv = generateComparisonCsv(filteredApps);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "liveappcompare-india-streaming-apps.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    trackEvent("csv_export", {
      source_page: "/live-streaming-app-comparison",
      cta_location: "data_table_csv_button",
      extra: `${filteredApps.length}_rows`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps, alternate names, payout rails, or features..."
              aria-label="Search comparison table"
              className="w-full rounded-xl border border-[#D0D5DD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] focus:border-[#7357F5] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-white px-3 py-2 text-xs">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#667085]" />
              <select
                aria-label="Filter by category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as "All" | AppCategory)
                }
                className="bg-transparent font-semibold text-[#111827] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === "All" ? "All Categories" : c}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-3 py-2 text-xs font-semibold text-[#111827]">
              <input
                type="checkbox"
                checked={livengageOnly}
                onChange={(e) => setLivengageOnly(e.target.checked)}
                className="h-4 w-4 rounded accent-[#7357F5]"
              />
              <span>Livengage Onboarding Listed</span>
            </label>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7357F5]"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV ({filteredApps.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="table-scroll overflow-x-auto rounded-3xl border border-[#E4E7EC] bg-white shadow-sm">
        <table className="w-full min-w-[1120px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#E4E7EC] bg-[#111827] text-white">
              <th className="sticky left-0 z-10 w-52 bg-[#111827] p-4 font-semibold">
                <button
                  type="button"
                  onClick={() => handleSort("name")}
                  className="inline-flex items-center gap-1.5 hover:text-[#A78BFA]"
                >
                  <span>App Name</span>
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="p-4 font-semibold">
                <button
                  type="button"
                  onClick={() => handleSort("category")}
                  className="inline-flex items-center gap-1.5 hover:text-[#A78BFA]"
                >
                  <span>Category</span>
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="min-w-[200px] p-4 font-semibold">Host Earning Model</th>
              <th className="min-w-[200px] p-4 font-semibold">Gift System</th>
              <th className="min-w-[200px] p-4 font-semibold">Withdrawal Methods</th>
              <th className="min-w-[180px] p-4 font-semibold">Minimum Withdrawal</th>
              <th className="min-w-[200px] p-4 font-semibold">India Availability</th>
              <th className="min-w-[180px] p-4 font-semibold">Host Eligibility</th>
              <th className="min-w-[180px] p-4 font-semibold">Agency Availability</th>
              <th className="min-w-[200px] p-4 font-semibold">Safety Information</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2F4F7]">
            {filteredApps.length === 0 ? (
              <tr>
                <td colSpan={10} className="p-8 text-center text-[#667085]">
                  No applications match your current search or filter criteria.
                </td>
              </tr>
            ) : (
              filteredApps.map((app) => (
                <tr key={app.id} className="align-top hover:bg-[#F7F8FC]/70">
                  <td className="sticky left-0 z-10 bg-white p-4 shadow-[1px_0_0_#F2F4F7]">
                    <div className="flex items-start gap-2.5">
                      <Image
                        src={app.logo}
                        alt={`${app.name} icon`}
                        width={32}
                        height={32}
                        className="h-8 w-8 shrink-0 rounded-lg"
                      />
                      <div>
                        <Link
                          href={`/apps/${app.slug}`}
                          className="font-bold text-[#111827] hover:text-[#5B3DF5]"
                        >
                          {app.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
                          <Link
                            href={`/apps/${app.slug}`}
                            className="font-semibold text-[#5B3DF5] hover:underline"
                          >
                            Review
                          </Link>
                          {app.officialWebsite && (
                            <a
                              href={app.officialWebsite}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 text-[#667085] hover:text-[#111827]"
                            >
                              Site <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-[10px] text-[#98A2B3]">
                          Audited {formatDisplayDate(app.lastUpdated)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-block rounded-full bg-[#F2EFFF] px-2.5 py-1 text-xs font-semibold text-[#5B3DF5]">
                      {app.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.earningModel.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.earningModel.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.giftSystem.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.giftSystem.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.withdrawalMethods.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.withdrawalMethods.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.minimumWithdrawal.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.minimumWithdrawal.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.indiaAvailability.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.indiaAvailability.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.hostEligibility.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.hostEligibility.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.agencyAvailability.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.agencyAvailability.status} compact />
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs leading-relaxed text-[#344054]">
                      {app.safetyInformation.value}
                    </p>
                    <div className="mt-1.5">
                      <VerificationBadge status={app.safetyInformation.status} compact />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
