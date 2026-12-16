/**
 * Public openings board — where "Browse all openings" on the landing page goes.
 *
 * That CTA used to point at /jobs, which lives in the alumni shell behind auth,
 * so a signed-out visitor saw "0 jobs — No jobs published yet" while roles were
 * live. This page lists every published role to anyone; applying still requires
 * a verified alumni account, which is the whole funnel.
 *
 * Server component: fetches and filters by the URL (type, mode, and q — the
 * text the home hero search submits). Rows link to the employer page, where
 * the role sits with the rest of that employer's openings.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { ArrowRight, Sparkles } from "@/components/icons";
import { api } from "@/lib/convex-api";
import { PageHeader } from "@/components/auf/PublicShell";
import { CareersFilters } from "./CareersFilters";

export const metadata: Metadata = {
  title: "Open roles | AUF Alumni",
  description:
    "Every role employers are hiring for through the verified AUF alumni network. Browse openings by type and location, then join to apply.",
};

type Opening = {
  _id: string;
  title: string;
  employerName: string;
  employerSlug: string;
  employerTier: string;
  location: string;
  workMode: string | null;
  employmentType: string;
  experienceLevel: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryCurrency: string | null;
  skills: string[];
  publishedAt: number;
};

type Search = Promise<{
  type?: string | string[];
  mode?: string | string[];
  q?: string | string[];
}>;

const TYPE_LABEL: Record<string, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
};

const EXP_LABEL: Record<string, string> = {
  entry: "Entry level",
  mid: "Mid-level",
  senior: "Senior",
  lead: "Lead / manager",
};

async function safeFetch<T>(p: Promise<T>, fallback: T): Promise<T> {
  try {
    return await p;
  } catch {
    return fallback;
  }
}

function one(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

function formatSalary(
  min: number | null,
  max: number | null,
  currency: string | null,
): string | null {
  if (min == null && max == null) return null;
  const symbol = currency === "PHP" || currency == null ? "₱" : `${currency} `;
  const fmt = (n: number) =>
    n >= 1000 ? `${symbol}${Math.round(n / 1000)}k` : `${symbol}${n}`;
  if (min != null && max != null) return `${fmt(min)}–${fmt(max)}`;
  return fmt((min ?? max) as number);
}

/** Work mode is optional on older postings; infer it from the location text. */
function modeOf(job: Opening): string {
  if (job.workMode) return job.workMode.toLowerCase();
  const l = job.location.toLowerCase();
  if (l.includes("remote")) return "remote";
  if (l.includes("hybrid")) return "hybrid";
  return "onsite";
}

/** Free-text match for the search box: title, employer, location or skills. */
function matchesQuery(job: Opening, q: string): boolean {
  if (!q) return true;
  const hay = [job.title, job.employerName, job.location, ...job.skills]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => hay.includes(term));
}

function sinceLabel(ms: number): string {
  const days = Math.floor((Date.now() - ms) / 86_400_000);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 30) return `Posted ${days} days ago`;
  const months = Math.round(days / 30);
  return `Posted ${months} month${months === 1 ? "" : "s"} ago`;
}

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const { type: rawType, mode: rawMode, q: rawQ } = await searchParams;
  const type = one(rawType);
  const mode = one(rawMode);
  const q = one(rawQ).trim();

  const all = await safeFetch<Opening[]>(
    fetchQuery(api.jobs.publicOpenings) as Promise<Opening[]>,
    [],
  );

  const jobs = all.filter((j) => {
    if (type && j.employmentType !== type) return false;
    if (mode && modeOf(j) !== mode) return false;
    if (!matchesQuery(j, q)) return false;
    return true;
  });

  const employers = new Set(all.map((j) => j.employerSlug)).size;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Careers" }]}
        title="Roles hiring from the AUF alumni network"
        lead={
          all.length === 0
            ? "No roles are open right now. New postings appear here as soon as the school approves them."
            : `${all.length} open ${all.length === 1 ? "role" : "roles"} from ${employers} ${
                employers === 1 ? "employer" : "employers"
              }. Every posting is reviewed by AUF before it goes live. Browsing is open to everyone; applying takes a verified alumni account.`
        }
        actions={
          <>
            <Link href="/signup" className="pub-btn">
              Join to apply <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/companies" className="pub-btn is-o">
              Browse hiring partners
            </Link>
          </>
        }
      />

      <div className="pub-wrap pub-body">
        {all.length > 0 && <CareersFilters q={q} type={type} mode={mode} />}

        {jobs.length === 0 ? (
          <div className="pub-empty pub-ledger">
            <p>
              {all.length === 0
                ? "No openings published yet"
                : "No roles match these filters"}
            </p>
            <p>
              {all.length === 0
                ? "Employers post through the school, and every listing is reviewed before it appears. Check back soon."
                : "Try a different role type or location."}
            </p>
            <Link
              href={all.length === 0 ? "/for-employers" : "/careers"}
              className="pub-btn is-o mt-6"
            >
              {all.length === 0 ? "Hiring? Post a role" : "Show every role"}
            </Link>
          </div>
        ) : (
          <>
            <p className="pub-cnt" aria-live="polite">
              Showing {jobs.length} of {all.length} open {all.length === 1 ? "role" : "roles"}
              {(type || mode || q) && (
                <>
                  {" · "}
                  <Link href="/careers" className="pub-lk">
                    Clear
                  </Link>
                </>
              )}
            </p>
            <ul className="pub-ledger">
              {jobs.map((j) => {
                const salary = formatSalary(j.salaryMin, j.salaryMax, j.salaryCurrency);
                const typeLabel = TYPE_LABEL[j.employmentType] ?? j.employmentType;
                const level = j.experienceLevel
                  ? EXP_LABEL[j.experienceLevel] ?? j.experienceLevel
                  : null;
                return (
                  <li key={j._id}>
                    <Link href={`/companies/${j.employerSlug}`} className="pub-row">
                      <div>
                        <h2 className="!text-[28px]">{j.title}</h2>
                        <p className="pub-m">
                          {typeLabel}
                          {level ? `, ${level.toLowerCase()}` : ""} · {sinceLabel(j.publishedAt)}
                        </p>
                      </div>
                      <p>
                        {j.employerName}
                        {j.employerTier === "partner" && (
                          <span className="pub-tag ml-2 inline-flex items-center gap-1 !text-[13px]">
                            <Sparkles size={12} aria-hidden /> Partner
                          </span>
                        )}
                      </p>
                      <p className="pub-m">{j.location}</p>
                      <p className="pub-pay">{salary ?? ""}</p>
                      <p className="pub-go">
                        <span className="pub-lk">View employer</span>
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <aside className="pub-box mt-14 flex flex-wrap items-center justify-between gap-6">
              <div>
                <h2>Applying takes a verified account</h2>
                <p className="!mb-0 max-w-[560px]">
                  AUF verifies every alumnus before they can apply, so employers
                  know exactly who they are hearing from.
                </p>
              </div>
              <Link href="/signup" className="pub-btn">
                Verify and apply <ArrowRight size={16} aria-hidden />
              </Link>
            </aside>
          </>
        )}
      </div>
    </>
  );
}
