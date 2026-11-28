"use client";

import { useMemo, useState } from "react";
import type { AppCategory, StreamingApp } from "@/types/app";
import { AppCard } from "@/components/apps/AppCard";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | AppCategory> = [
  "All",
  "Live Streaming & Party",
  "Video Chat & Social",
  "Live Entertainment",
  "Voice & Video Social",
];

interface FeaturedAppsGridProps {
  apps: StreamingApp[];
}

export function FeaturedAppsGrid({ apps }: FeaturedAppsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | AppCategory>(
    "All"
  );

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return apps;
    return apps.filter((app) => app.category === selectedCategory);
  }, [apps, selectedCategory]);

  return (
    <div>
      <div
        className="mb-6 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter apps by category"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
                active
                  ? "border-[#7357F5] bg-[#7357F5] text-white shadow-xs"
                  : "border-[#E4E7EC] bg-white text-[#344054] hover:border-[#7357F5]/50 hover:text-[#111827]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}
