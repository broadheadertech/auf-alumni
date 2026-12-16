/**
 * Public hiring-partners directory.
 *
 * Server-rendered list of every verified / partner employer. Click-through
 * leads to `/companies/[slug]` (the dedicated company landing page). Filter
 * chips swap the URL between All / Partner / Verified — implemented as plain
 * Links so the page stays a server component.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { ArrowRight } from "@/components/icons";
import { api } from "@/lib/convex-api";
import { PageHeader } from "@/components/auf/PublicShell";

export const metadata: Metadata = {
  title: "Hiring partners | AUF Alumni",
  description:
    "Companies that hire from the verified AUF alumni network: partners, employers and the open roles they're filling now.",
};

type CompanyRow = {
  slug: string;
  name: string;
  tier: string;
  hqCity: string | null;
  logoUrl: string | null;
  jobsCount: number;
  alumniCount: number;
};

type Search = Promise<{ tier?: string | string[] }>;

async function safeFetch<T>(p: Promise<T>, fallback: T): Promise<T> {
  try {
    return await p;
  } catch {
    return fallback;
  }
}

function tierLabel(tier: string): string {
  if (tier === "partner") return "Partner";
  if (tier === "verified") return "Verified";
  return "Unverified";
}

export default async function CompaniesIndexPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const sp = await searchParams;
  const tierParam = Array.isArray(sp.tier) ? sp.tier[0] : sp.tier;
  const activeTier =
    tierParam === "partner" || tierParam === "verified" ? tierParam : null;

  const rows = await safeFetch(
    fetchQuery(api.companies.list, activeTier ? { tier: activeTier } : {}),
    [] as CompanyRow[],
  );

  const filters: Array<{ label: string; href: string; active: boolean }> = [
    { label: "All", href: "/companies", active: !activeTier },
    {
      label: "Partner",
      href: "/companies?tier=partner",
      active: activeTier === "partner",
    },
    {
      label: "Verified",
      href: "/companies?tier=verified",
      active: activeTier === "verified",
    },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Hiring partners" }]}
        eyebrow="Hiring partners"
        title="Companies hiring AUF alumni."
        lead="Verified and partner employers with a real connection to the AUF community: the people who post jobs here also work and refer here."
      />

      <div className="pub-wrap pub-body">
        <div className="pub-cnt flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav className="pub-btns !gap-2" aria-label="Employer tier">
            {filters.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                aria-current={f.active ? "page" : undefined}
                className={`pub-btn is-s${f.active ? "" : " is-o"}`}
              >
                {f.label}
              </Link>
            ))}
          </nav>
          <span>
            {rows.length} {rows.length === 1 ? "company" : "companies"}
          </span>
        </div>

        {rows.length === 0 ? (
          <div className="pub-empty pub-ledger">
            <p>No companies yet</p>
            <p>
              Once employers join the network they&apos;ll show up here. Are you
              hiring?{" "}
              <Link href="/for-employers" className="pub-lk">
                Get verified
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="pub-ledger">
            {rows.map((c) => (
              <li key={c.slug}>
                <Link href={`/companies/${c.slug}`} className="pub-row">
                  <div className="flex items-center gap-4">
                    {c.logoUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.logoUrl}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 flex-none border border-[var(--pub-line)] object-cover"
                      />
                    )}
                    <h2 className="!text-[28px]">{c.name}</h2>
                  </div>
                  <p>{tierLabel(c.tier)}</p>
                  <p className="pub-m">{c.hqCity ?? ""}</p>
                  <p className="pub-m">
                    {c.jobsCount} {c.jobsCount === 1 ? "job" : "jobs"} ·{" "}
                    {c.alumniCount}{" "}
                    {c.alumniCount === 1 ? "alum here" : "alumni here"}
                  </p>
                  <p className="pub-go">
                    <ArrowRight size={20} className="ml-auto text-[var(--pub-action)]" aria-hidden />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
