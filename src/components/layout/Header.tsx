"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { LIVENGAGE_CONFIG, buildLivengageUrl } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "App Reviews", href: "/apps" },
  { label: "Compare Tool", href: "/compare-apps" },
  { label: "Data Table", href: "/live-streaming-app-comparison" },
  { label: "Best in India", href: "/best-live-streaming-apps-india" },
  { label: "Guides", href: "/guides" },
  { label: "How to Join", href: "/how-to-join" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const hostCtaUrl = buildLivengageUrl(LIVENGAGE_CONFIG.paths.becomeHost, {
    campaign: "header_navigation",
    content: "become_a_host",
  });

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E7EC] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <Image
            src="/icons/brand-mark.svg"
            alt="LiveAppCompare logo"
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg"
            priority
          />
          <div className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold tracking-tight text-[#111827] sm:text-lg">
              LiveApp<span className="text-[#7357F5]">Compare</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-[#667085]">
              India Review Desk
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  active
                    ? "bg-[#F2EFFF] text-[#5B3DF5]"
                    : "text-[#344054] hover:bg-[#F7F8FC] hover:text-[#111827]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/live-streaming-app-comparison"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#475467] transition hover:border-[#7357F5] hover:text-[#7357F5]"
            aria-label="Search apps comparison database"
          >
            <Search className="h-4 w-4" />
          </Link>
          <a
            href={hostCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("host_registration_click", {
                source_page: pathname,
                cta_location: "header_desktop",
                destination_url: hostCtaUrl,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#7357F5]"
          >
            <span>Become a Host</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#111827] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E7EC] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                    active
                      ? "bg-[#F2EFFF] text-[#5B3DF5]"
                      : "text-[#182230] hover:bg-[#F7F8FC]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/editorial-policy"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#475467] hover:bg-[#F7F8FC]"
            >
              Editorial Policy
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#475467] hover:bg-[#F7F8FC]"
            >
              Contact
            </Link>
          </nav>

          <div className="mt-4 border-t border-[#E4E7EC] pt-4">
            <a
              href={hostCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMobileOpen(false);
                trackEvent("host_registration_click", {
                  source_page: pathname,
                  cta_location: "header_mobile",
                  destination_url: hostCtaUrl,
                });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7357F5] px-4 py-3 text-sm font-semibold text-white"
            >
              <span>Become a Host via Livengage</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
