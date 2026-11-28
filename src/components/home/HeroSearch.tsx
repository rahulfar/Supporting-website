"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, ArrowRight } from "lucide-react";
import type { StreamingApp } from "@/types/app";

interface HeroSearchProps {
  apps: StreamingApp[];
}

export function HeroSearch({ apps }: HeroSearchProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return apps
      .filter(
        (app) =>
          app.name.toLowerCase().includes(q) ||
          app.shortName.toLowerCase().includes(q) ||
          app.alternateNames.some((n) => n.toLowerCase().includes(q)) ||
          app.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [apps, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      router.push("/live-streaming-app-comparison");
      return;
    }
    router.push(`/live-streaming-app-comparison?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search live streaming apps"
        className="flex items-center rounded-2xl border border-[#D0D5DD] bg-white p-1.5 shadow-sm transition focus-within:border-[#7357F5] focus-within:ring-4 focus-within:ring-[#7357F5]/10"
      >
        <Search className="ml-3 h-5 w-5 shrink-0 text-[#667085]" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          placeholder="Search Vone, Chill Chat, Chamet, Niki Live, Bigo Live..."
          className="w-full bg-transparent px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#667085] focus:outline-none sm:text-base"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7357F5]"
        >
          Search
        </button>
      </form>

      {focused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-xl">
          {matches.length > 0 ? (
            <ul className="divide-y divide-[#F2F4F7]">
              {matches.map((app) => (
                <li key={app.id}>
                  <Link
                    href={`/apps/${app.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-[#F7F8FC]"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={app.logo}
                        alt={`${app.name} logo`}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">
                          {app.name}
                        </p>
                        <p className="text-xs text-[#667085]">{app.category}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#7357F5]" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-[#667085]">
              No direct app name match. Press Enter to filter the full comparison
              table.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
