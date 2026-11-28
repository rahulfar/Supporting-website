import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
        We couldn&apos;t find that review or comparison
      </h1>
      <p className="mt-3 text-base text-[#475467]">
        The page may have been moved, or the comparison slug may not match an
        indexed app. Explore our verified catalog or launch the interactive
        comparison tool instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7357F5]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Homepage
        </Link>
        <Link
          href="/compare-apps"
          className="inline-flex items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5]"
        >
          <Search className="h-4 w-4 text-[#7357F5]" />
          Open Comparison Tool
        </Link>
      </div>
    </div>
  );
}
