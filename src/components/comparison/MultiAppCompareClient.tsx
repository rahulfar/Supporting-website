"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  GitCompareArrows,
  Search,
  X,
} from "lucide-react";
import type { AppCategory, StreamingApp } from "@/types/app";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | AppCategory> = [
  "All",
  "Live Streaming & Party",
  "Video Chat & Social",
  "Live Entertainment",
  "Voice & Video Social",
];

interface MultiAppCompareClientProps {
  apps: StreamingApp[];
}

export function MultiAppCompareClient({ apps }: MultiAppCompareClientProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "vone",
    "chill-chat",
    "niki-live",
  ]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | AppCategory>("All");

  const filteredPool = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apps.filter((app) => {
      const catMatch = category === "All" || app.category === category;
      const textMatch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.alternateNames.some((n) => n.toLowerCase().includes(q)) ||
        app.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [apps, search, category]);

  const selectedApps = useMemo(
    () =>
      selectedIds
        .map((id) => apps.find((a) => a.id === id))
        .filter((a): a is StreamingApp => Boolean(a)),
    [selectedIds, apps]
  );

  const toggleApp = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev; // Keep minimum 2 selected
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      const next = [...prev, id];
      trackEvent("comparison_tool_use", {
        source_page: "/compare-apps",
        cta_location: "multi_app_selector",
        extra: next.join(","),
      });
      return next;
    });
  };

  const rows: Array<{
    label: string;
    render: (app: StreamingApp) => { value: string; status?: string };
  }> = [
    { label: "Category", render: (a) => ({ value: a.category }) },
    { label: "Developer / Publisher", render: (a) => ({ value: a.developer }) },
    {
      label: "India Availability",
      render: (a) => ({
        value: a.indiaAvailability.value,
        status: a.indiaAvailability.status,
      }),
    },
    {
      label: "Host Earning Model",
      render: (a) => ({
        value: a.earningModel.value,
        status: a.earningModel.status,
      }),
    },
    {
      label: "Gift & Coin System",
      render: (a) => ({
        value: a.giftSystem.value,
        status: a.giftSystem.status,
      }),
    },
    {
      label: "Payout Methods",
      render: (a) => ({
        value: a.withdrawalMethods.value,
        status: a.withdrawalMethods.status,
      }),
    },
    {
      label: "Minimum Withdrawal",
      render: (a) => ({
        value: a.minimumWithdrawal.value,
        status: a.minimumWithdrawal.status,
      }),
    },
    {
      label: "Host Eligibility",
      render: (a) => ({
        value: a.hostEligibility.value,
        status: a.hostEligibility.status,
      }),
    },
    {
      label: "Agency Opportunities",
      render: (a) => ({
        value: a.agencyAvailability.value,
        status: a.agencyAvailability.status,
      }),
    },
    {
      label: "Safety & Privacy",
      render: (a) => ({
        value: a.safetyInformation.value,
        status: a.safetyInformation.status,
      }),
    },
  ];

  const headToHeadLink =
    selectedApps.length >= 2
      ? `/compare/${selectedApps[0].compareKey}-vs-${selectedApps[1].compareKey}`
      : null;

  return (
    <div className="space-y-8">
      {/* Picker & Filters */}
      <div className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-5 sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#111827]">
              Select 2 to 4 Apps to Compare ({selectedIds.length}/4 Selected)
            </h2>
            <p className="text-sm text-[#475467]">
              Click any app pill below to add or swap it in the live comparison
              matrix.
            </p>
          </div>
          {headToHeadLink && (
            <Link
              href={headToHeadLink}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7357F5] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5B3DF5]"
            >
              <GitCompareArrows className="h-4 w-4" />
              <span>
                Open {selectedApps[0].shortName} vs {selectedApps[1].shortName}{" "}
                Page
              </span>
            </Link>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter apps by name (e.g. Vone, Poppo, Chamet, Tango)..."
              aria-label="Filter apps to compare"
              className="w-full rounded-xl border border-[#D0D5DD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] focus:border-[#7357F5] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition",
                  category === cat
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-[#D0D5DD] bg-white text-[#344054] hover:border-[#7357F5]"
                )}
              >
                {cat === "All" ? "All Categories" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
          {filteredPool.map((app) => {
            const isSelected = selectedIds.includes(app.id);
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => toggleApp(app.id)}
                aria-pressed={isSelected}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition",
                  isSelected
                    ? "border-[#7357F5] bg-[#F2EFFF] text-[#111827] shadow-xs"
                    : "border-[#E4E7EC] bg-white text-[#344054] hover:border-[#7357F5]/50"
                )}
              >
                <span className="flex items-center gap-2 truncate">
                  <Image
                    src={app.logo}
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 shrink-0 rounded-md"
                  />
                  <span className="truncate">{app.shortName}</span>
                </span>
                {isSelected ? (
                  <Check className="h-4 w-4 shrink-0 text-[#5B3DF5]" />
                ) : (
                  <span className="text-[10px] text-[#98A2B3]">+</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="table-scroll overflow-x-auto rounded-3xl border border-[#E4E7EC] bg-white shadow-sm">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E4E7EC] bg-[#F7F8FC]">
              <th className="sticky left-0 z-10 w-44 bg-[#F7F8FC] p-4 text-xs font-bold uppercase tracking-wider text-[#667085]">
                Attribute
              </th>
              {selectedApps.map((app) => (
                <th key={app.id} className="min-w-[210px] p-4 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={app.logo}
                        alt={`${app.name} logo`}
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-xl"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#111827]">
                          {app.name}
                        </p>
                        <Link
                          href={`/apps/${app.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5B3DF5] hover:underline"
                        >
                          Full review <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                    {selectedApps.length > 2 && (
                      <button
                        type="button"
                        onClick={() => toggleApp(app.id)}
                        aria-label={`Remove ${app.name}`}
                        className="rounded-lg p-1 text-[#98A2B3] hover:bg-white hover:text-[#111827]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2F4F7]">
            {rows.map((row) => (
              <tr key={row.label} className="align-top">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-white p-4 text-xs font-bold uppercase tracking-wide text-[#475467] shadow-[1px_0_0_#F2F4F7]"
                >
                  {row.label}
                </th>
                {selectedApps.map((app) => {
                  const cell = row.render(app);
                  return (
                    <td key={app.id} className="p-4">
                      <p className="text-xs leading-relaxed text-[#182230] sm:text-sm">
                        {cell.value}
                      </p>
                      {cell.status && (
                        <div className="mt-2">
                          <VerificationBadge status={cell.status} compact />
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
