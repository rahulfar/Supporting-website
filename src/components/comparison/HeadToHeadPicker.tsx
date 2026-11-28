"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GitCompareArrows } from "lucide-react";
import type { StreamingApp } from "@/types/app";
import { trackEvent } from "@/lib/analytics";

interface HeadToHeadPickerProps {
  apps: StreamingApp[];
  initialA?: string;
  initialB?: string;
  sourcePage: string;
}

export function HeadToHeadPicker({
  apps,
  initialA = "vone",
  initialB = "chill-chat",
  sourcePage,
}: HeadToHeadPickerProps) {
  const [appA, setAppA] = useState(initialA);
  const [appB, setAppB] = useState(initialB);
  const router = useRouter();

  const handleCompare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appA || !appB || appA === appB) return;
    const slug = `${appA}-vs-${appB}`;
    trackEvent("comparison_tool_use", {
      source_page: sourcePage,
      comparison_slug: slug,
      cta_location: "head_to_head_picker",
    });
    router.push(`/compare/${slug}`);
  };

  return (
    <form
      onSubmit={handleCompare}
      className="flex flex-col gap-3 rounded-2xl border border-[#E4E7EC] bg-[#F7F8FC] p-4 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label
          htmlFor="picker-app-a"
          className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#667085]"
        >
          App 1
        </label>
        <select
          id="picker-app-a"
          value={appA}
          onChange={(e) => setAppA(e.target.value)}
          className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3 py-2.5 text-sm font-semibold text-[#111827] focus:border-[#7357F5] focus:outline-none"
        >
          {apps.map((app) => (
            <option
              key={app.id}
              value={app.compareKey}
              disabled={app.compareKey === appB}
            >
              {app.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label
          htmlFor="picker-app-b"
          className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#667085]"
        >
          App 2
        </label>
        <select
          id="picker-app-b"
          value={appB}
          onChange={(e) => setAppB(e.target.value)}
          className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3 py-2.5 text-sm font-semibold text-[#111827] focus:border-[#7357F5] focus:outline-none"
        >
          {apps.map((app) => (
            <option
              key={app.id}
              value={app.compareKey}
              disabled={app.compareKey === appA}
            >
              {app.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={appA === appB}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7357F5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5B3DF5] disabled:opacity-50"
      >
        <GitCompareArrows className="h-4 w-4" />
        <span>Compare Pair</span>
      </button>
    </form>
  );
}
