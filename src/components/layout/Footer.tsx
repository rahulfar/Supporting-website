import Link from "next/link";
import Image from "next/image";
import { LIVENGAGE_CONFIG, SITE_CONFIG, buildLivengageUrl } from "@/lib/config";

export function Footer() {
  const hostLink = buildLivengageUrl(LIVENGAGE_CONFIG.paths.becomeHost, {
    campaign: "footer_navigation",
    content: "footer_host",
  });
  const agentLink = buildLivengageUrl(LIVENGAGE_CONFIG.paths.becomeAgent, {
    campaign: "footer_navigation",
    content: "footer_agent",
  });

  return (
    <footer className="border-t border-[#E4E7EC] bg-[#111827] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/icons/brand-mark.svg"
                alt="LiveAppCompare brand icon"
                width={34}
                height={34}
                className="h-8 w-8 rounded-lg"
              />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-white">
                LiveApp<span className="text-[#A78BFA]">Compare</span>
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Independent editorial comparison and policy research hub for
              live-streaming apps in India. We document verified store details,
              host eligibility, payout mechanics, and safety practices without
              fabricated earnings or fake ratings.
            </p>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Disclosure:</strong>{" "}
              {SITE_CONFIG.name} is an independent supporting publication that
              refers host and agency inquiries to{" "}
              <a
                href={LIVENGAGE_CONFIG.baseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A78BFA] underline underline-offset-2 hover:text-white"
              >
                Livengage
              </a>
              . Always verify current payout rates and terms directly inside
              each official application.
            </div>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">
              Top App Reviews
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/apps/vone-app-review" className="hover:text-white">
                  Vone (Poppo Live) Review
                </Link>
              </li>
              <li>
                <Link href="/apps/chill-chat-review" className="hover:text-white">
                  Chill Chat (Chamet) Review
                </Link>
              </li>
              <li>
                <Link href="/apps/niki-live-review" className="hover:text-white">
                  Niki Live Review
                </Link>
              </li>
              <li>
                <Link href="/apps/bigo-live-review" className="hover:text-white">
                  Bigo Live Review
                </Link>
              </li>
              <li>
                <Link href="/apps/tango-review" className="hover:text-white">
                  Tango Review
                </Link>
              </li>
              <li>
                <Link href="/apps" className="text-[#A78BFA] hover:text-white">
                  View All 10 Apps →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">
              Comparisons & Roundups
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/compare-apps" className="hover:text-white">
                  Interactive Comparison Tool
                </Link>
              </li>
              <li>
                <Link
                  href="/live-streaming-app-comparison"
                  className="hover:text-white"
                >
                  Downloadable Data Table (CSV)
                </Link>
              </li>
              <li>
                <Link
                  href="/compare/vone-vs-chill-chat"
                  className="hover:text-white"
                >
                  Vone vs Chill Chat
                </Link>
              </li>
              <li>
                <Link
                  href="/best-live-streaming-apps-india"
                  className="hover:text-white"
                >
                  Best Live Streaming Apps India
                </Link>
              </li>
              <li>
                <Link
                  href="/best-online-earning-apps-india"
                  className="hover:text-white"
                >
                  Best Online Earning Apps 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/best-live-streaming-apps-without-investment"
                  className="hover:text-white"
                >
                  Apps Without Investment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">
              Guides & Publication
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/guides/chamet-is-now-chill-chat"
                  className="hover:text-white"
                >
                  Chamet vs Chill Chat Explained
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/vone-and-poppo-live-explained"
                  className="hover:text-white"
                >
                  Vone & Poppo Live Explained
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/live-streaming-app-payout-methods"
                  className="hover:text-white"
                >
                  Payout Methods in India
                </Link>
              </li>
              <li>
                <Link
                  href="/how-to-join/vone-host-registration"
                  className="hover:text-white"
                >
                  Vone Host Registration
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-white">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={hostLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A78BFA] hover:text-white"
                >
                  Join as Host (Livengage) ↗
                </a>
              </li>
              <li>
                <a
                  href={agentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A78BFA] hover:text-white"
                >
                  Become an Agent ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            Independent research for India&apos;s live-streaming creator economy.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link
              href="/author/editorial-research-desk"
              className="hover:text-white"
            >
              Editorial Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
