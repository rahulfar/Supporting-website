import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { AUTHORS, getAuthorBySlug } from "@/data/authors";
import { APP_REVIEWS } from "@/data/reviews";
import { GUIDE_ARTICLES } from "@/data/guides";
import { HOW_TO_JOIN_GUIDES } from "@/data/how-to-join";
import { getAppById } from "@/data/apps";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDisplayDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function generateStaticParams() {
  return AUTHORS.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};

  return buildMetadata({
    title: `${author.name} — Author & Editorial Profile`,
    description: author.shortBio,
    path: `/author/${author.slug}`,
  });
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const reviewsWritten = APP_REVIEWS.filter((r) => r.authorSlug === author.slug);
  const guidesWritten = GUIDE_ARTICLES.filter((g) => g.authorSlug === author.slug);
  const joinGuidesWritten = HOW_TO_JOIN_GUIDES.filter(
    (j) => j.authorSlug === author.slug
  );

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Editorial Policy", path: "/editorial-policy" },
    { name: author.name, path: `/author/${author.slug}` },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-3xl border border-[#E4E7EC] bg-[#F7F8FC] p-6 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F2EFFF] px-3 py-1 text-xs font-bold text-[#5B3DF5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A36A]" />
          <span>{author.role}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          {author.name}
        </h1>
        <p className="mt-2 text-xs font-medium text-[#667085]">
          Profile last updated {formatDisplayDate(author.lastUpdated)}
        </p>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#344054] sm:text-base">
          {author.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
            Editorial Focus & Expertise
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {author.expertise.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1 text-xs font-semibold text-[#111827]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#7357F5]/20 bg-white p-4 text-xs leading-relaxed text-[#475467]">
          <strong className="text-[#111827]">Methodology & Sources:</strong>{" "}
          {author.methodologyNote}{" "}
          <Link
            href="/editorial-policy"
            className="font-semibold text-[#5B3DF5] underline"
          >
            Read full Editorial Policy
          </Link>
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {reviewsWritten.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-[#111827]">
              App Reviews Maintained ({reviewsWritten.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {reviewsWritten.map((rev) => {
                const app = getAppById(rev.appId);
                return (
                  <Link
                    key={rev.slug}
                    href={`/apps/${rev.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white p-4 text-sm font-semibold text-[#111827] transition hover:border-[#7357F5] hover:text-[#5B3DF5]"
                  >
                    <div>
                      <p>{app?.name || rev.slug} Review</p>
                      <p className="text-xs font-normal text-[#667085]">
                        Updated {formatDisplayDate(rev.lastUpdated)}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {guidesWritten.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-[#111827]">
              Guides & Policy Checks ({guidesWritten.length})
            </h2>
            <div className="mt-4 space-y-3">
              {guidesWritten.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white p-4 transition hover:border-[#7357F5]"
                >
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{g.title}</p>
                    <p className="mt-0.5 text-xs text-[#667085]">
                      {g.category} · Updated {formatDisplayDate(g.lastUpdated)}
                    </p>
                  </div>
                  <BookOpen className="h-4 w-4 shrink-0 text-[#5B3DF5]" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {joinGuidesWritten.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-[#111827]">
              How-to-Join Registration Guides ({joinGuidesWritten.length})
            </h2>
            <div className="mt-4 space-y-3">
              {joinGuidesWritten.map((j) => (
                <Link
                  key={j.slug}
                  href={`/how-to-join/${j.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-white p-4 transition hover:border-[#7357F5]"
                >
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{j.title}</p>
                    <p className="mt-0.5 text-xs text-[#667085]">
                      Updated {formatDisplayDate(j.lastUpdated)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5B3DF5]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
