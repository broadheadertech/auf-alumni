/**
 * Public company landing page (Epic 12).
 *
 * Server-rendered. Pulls the employer org via slug, then surfaces:
 *   • brand band (logo / name / tier / hqCity / alumni count)
 *   • action row (follow-coming-soon, website, post-a-job upsell)
 *   • "open to hire" banner if any alumna at this org is open-to-hire
 *   • open jobs list (left column)
 *   • "AUF alumni here" rail (right column)
 *
 * All public-tier data only. Loose company-name join lives in
 * convex/companies.ts::getBySlug.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { ArrowRight, Briefcase, ExternalLink, MapPin, Sparkles, Users } from "@/components/icons";
import { Crumbs, Initials } from "@/components/auf/PublicShell";
import { api } from "@/lib/convex-api";
import { LinkArrow } from "@/components/auf/LinkArrow";

type Params = Promise<{ slug: string }>;

type Company = {
  _id: string;
  slug: string;
  name: string;
  tier: string;
  websiteUrl: string | null;
  hqCity: string | null;
  tagline: string | null;
  about: string | null;
  industry: string | null;
  companySize: string | null;
  foundedYear: number | null;
  planTier: string;
  jobPostsUsed: number;
  logoUrl: string | null;
  isOpenToHire: boolean;
  openToHireNote: string | null;
  jobs: Array<{
    _id: string;
    title: string;
    location: string;
    employmentType: string;
    salaryMin?: number;
    salaryMax?: number;
    salaryCurrency?: string;
    skills?: string[];
    publishedAt: number | null;
  }>;
  alumniHere: Array<{
    slug: string;
    displayName: string;
    currentRole: string | null;
    batch: number;
    program: string;
  }>;
  alumniCount: number;
  followerCount: number;
};

async function loadCompany(slug: string): Promise<Company | null> {
  try {
    const result = await fetchQuery(api.companies.getBySlug, { slug });
    return (result ?? null) as Company | null;
  } catch {
    return null;
  }
}

function firstLetter(name: string): string {
  return (name.trim().charAt(0) || "?").toUpperCase();
}

function tierLabel(tier: string): string {
  if (tier === "partner") return "Partner";
  if (tier === "verified") return "Verified employer";
  return "Unverified";
}

function formatSalary(
  min?: number,
  max?: number,
  ccy?: string,
): string | null {
  if (!min && !max) return null;
  const c = ccy ?? "PHP";
  if (min && max) return `${c} ${min.toLocaleString()}–${max.toLocaleString()}`;
  return `${c} ${(min ?? max)!.toLocaleString()}+`;
}

function formatEmploymentType(t: string): string {
  if (t === "full-time") return "Full-time";
  if (t === "part-time") return "Part-time";
  if (t === "contract") return "Contract";
  if (t === "internship") return "Internship";
  return t;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = await loadCompany(slug);
  if (!company) return { title: "Company not found | AUF Alumni" };
  const description = company.tagline
    ? `${company.name}: ${company.tagline}`
    : company.hqCity
    ? `${company.name} (${company.hqCity}) on the AUF Alumni Network: open jobs and alumni working here.`
    : `${company.name} on the AUF Alumni Network, a ${tierLabel(company.tier).toLowerCase()} hiring AUF graduates.`;
  return {
    title: `${company.name} on AUF Alumni`,
    description,
  };
}

export default async function CompanyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const company = await loadCompany(slug);

  if (!company) {
    return (
      <>
        <header className="pub-ph">
          <div className="pub-wrap">
            <Crumbs items={[{ label: "Hiring partners", href: "/companies" }]} />
            <h1>Company not found</h1>
            <p className="pub-lead">
              We couldn&apos;t find an employer with that link. The company may
              have been removed or never existed.
            </p>
            <div className="pub-btns">
              <Link href="/companies" className="pub-btn">
                Browse all hiring partners
              </Link>
            </div>
          </div>
        </header>
      </>
    );
  }

  const showJobs = company.jobs.length > 0;
  const facts = [
    company.industry,
    company.companySize && `${company.companySize} employees`,
    company.foundedYear && `Founded ${company.foundedYear}`,
  ].filter(Boolean) as string[];

  return (
    <>
      <header className="pub-ph pub-prof-h">
        <div className="pub-wrap">
          <Crumbs
            items={[
              { label: "Hiring partners", href: "/companies" },
              { label: company.name },
            ]}
          />
          <div className="pub-prof-top">
            {company.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={company.logoUrl}
                alt=""
                width={144}
                height={144}
                className="pub-prof-av is-logo"
              />
            ) : (
              <span className="pub-prof-av" aria-hidden>
                {firstLetter(company.name)}
              </span>
            )}
            <div className="min-w-0">
              <p className="pub-co-tier">
                <span className={`pub-tag${company.tier === "partner" ? " is-gold" : ""}`}>
                  {tierLabel(company.tier)}
                </span>
              </p>
              <h1>{company.name}</h1>
              {company.tagline && <p className="pub-lead">{company.tagline}</p>}
              <ul className="pub-prof-meta">
                {company.hqCity && (
                  <li>
                    <MapPin aria-hidden />
                    {company.hqCity}
                  </li>
                )}
                <li>
                  <Users aria-hidden />
                  {company.alumniCount}{" "}
                  {company.alumniCount === 1 ? "AUF alum here" : "AUF alumni here"}
                </li>
                <li>
                  <Briefcase aria-hidden />
                  {company.jobs.length}{" "}
                  {company.jobs.length === 1 ? "open role" : "open roles"}
                </li>
              </ul>
              <div className="pub-btns pub-co-act">
                {company.websiteUrl && (
                  <a
                    href={company.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-btn is-s"
                  >
                    Visit website <ExternalLink size={15} aria-hidden />
                  </a>
                )}
                <button
                  type="button"
                  disabled
                  title="Company follows coming soon"
                  className="pub-btn is-o is-s"
                >
                  Following coming soon
                </button>
                {!showJobs && (
                  <Link href="/for-employers" className="pub-btn is-o is-s">
                    Hiring? Post a job
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-wrap pub-body">
        {company.isOpenToHire && (
          <div className="pub-prof-open pub-co-open">
            <Sparkles aria-hidden />
            <div>
              <b>{company.name} is actively hiring.</b>
              {company.openToHireNote && <p>{company.openToHireNote}</p>}
            </div>
          </div>
        )}

        <div className="pub-co">
          <div className="pub-co-main">
            <section className="pub-psec">
              <h2>Open jobs</h2>
              {showJobs ? (
                <ul>
                  {company.jobs.map((j) => {
                    const salary = formatSalary(j.salaryMin, j.salaryMax, j.salaryCurrency);
                    return (
                      <li key={j._id}>
                        <Link href={`/jobs/${j._id}`} className="pub-co-job">
                          <span className="min-w-0">
                            <h3>{j.title}</h3>
                            <span className="pub-co-jm">
                              <span>
                                <MapPin aria-hidden />
                                {j.location}
                              </span>
                              <span>{formatEmploymentType(j.employmentType)}</span>
                              {salary && <span>{salary}</span>}
                            </span>
                            {j.skills && j.skills.length > 0 && (
                              <span className="pub-co-sk">
                                {j.skills.slice(0, 4).map((s) => (
                                  <span key={s} className="pub-tag">
                                    {s}
                                  </span>
                                ))}
                                {j.skills.length > 4 && (
                                  <span className="pub-tag">+{j.skills.length - 4}</span>
                                )}
                              </span>
                            )}
                          </span>
                          <span className="pub-lk">
                            View role <ArrowRight size={15} aria-hidden />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="pub-psec-e">
                  <p>No open roles right now.</p>
                  <p>Follow {company.name} to know when something opens up.</p>
                </div>
              )}
            </section>

            <section className="pub-psec">
              <h2>About this company</h2>
              {(facts.length > 0 || company.hqCity || company.websiteUrl) && (
                <ul className="pub-prof-meta pub-co-facts">
                  {facts.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                  {company.hqCity && (
                    <li>
                      <MapPin aria-hidden />
                      {company.hqCity}
                    </li>
                  )}
                  {company.websiteUrl && (
                    <li>
                      <a
                        href={company.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pub-lk"
                      >
                        {company.websiteUrl.replace(/^https?:\/\//, "")}
                      </a>
                      <ExternalLink aria-hidden />
                    </li>
                  )}
                  {company.planTier && company.planTier !== "free" && (
                    <li>
                      <span className="pub-tag">{company.planTier}</span>
                    </li>
                  )}
                </ul>
              )}
              {company.about ? (
                <p className="whitespace-pre-line">{company.about}</p>
              ) : (
                <p className="pub-psec-e">Company description coming soon.</p>
              )}
            </section>
          </div>

          <aside className="pub-co-side">
            <section className="pub-psec">
              <div className="pub-psec-h">
                <h2>AUF alumni here</h2>
                {company.alumniCount > 0 && (
                  <span className="pub-m">{company.alumniCount}</span>
                )}
              </div>
              {company.alumniHere.length === 0 ? (
                <p className="pub-psec-e">
                  No verified alumni list this company yet. Be the first:{" "}
                  <Link href="/signup" className="pub-lk">
                    join the network
                  </Link>
                  .
                </p>
              ) : (
                <ul>
                  {company.alumniHere.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/u/${a.slug}`} className="pub-co-al">
                        <Initials name={a.displayName} />
                        <span className="min-w-0">
                          <b>{a.displayName}</b>
                          {a.currentRole && <span>{a.currentRole}</span>}
                          <span>
                            {a.program} &apos;{String(a.batch).slice(-2)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {company.alumniCount > company.alumniHere.length && (
                <Link href="/signup" className="pub-lk lk-arrow pub-co-all">
                  See all {company.alumniCount} <LinkArrow />
                </Link>
              )}
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
