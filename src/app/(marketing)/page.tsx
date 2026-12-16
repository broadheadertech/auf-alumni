/**
 * Marketing landing — AUF Alumni redesign.
 *
 * Navy hero over the campus photo (headline, calls to action, jobs search,
 * a row of the AUF colleges), then: stats, how it works beside the referral
 * illustration, featured jobs as a ledger, mentors, news beside events, the
 * employer band, a testimonial and the closing call to action.
 *
 * Server component — hydrates stats / jobs / mentors / news / events from
 * Convex via `fetchQuery`. Public, unauthenticated queries only.
 *
 * Section copy is admin-editable (Admin → Content management → Main page) and
 * read from convex/siteContent.ts; the registry defaults are the fallback.
 */

import Link from "next/link";
import { ArrowRight, Briefcase, Check, ShieldCheck, Star, Users } from "@/components/icons";
import { fetchQuery } from "convex/nextjs";
import { Initials, Portrait } from "@/components/auf/PublicShell";
import { DEPARTMENTS } from "@/lib/college-content";
import { NewsCard } from "@/components/auf/NewsCard";
import { HeroSearch } from "@/components/auf/HeroSearch";
import { api } from "@/lib/convex-api";
import { PAGES, defaultsFor } from "../../../convex/helpers/siteContentPages";
import { LinkArrow } from "@/components/auf/LinkArrow";

export const metadata = {
  title: "AUF Alumni Network: where AUF alumni hire AUF alumni",
  description:
    "The official career and mentorship network for Angeles University Foundation alumni. Verified by the registrar, trusted by 1,400+ employers.",
};

type PublicStats = {
  verifiedAlumni: number;
  openJobs: number;
  countries: number;
  introsPct: number;
};

type PublicJob = {
  _id: string;
  title: string;
  employerName: string;
  employerSlug: string;
  location: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
};

type PublicMentor = {
  _id: string;
  displayName: string;
  slug: string;
  program?: string;
  batch?: number;
  currentRole?: string;
  company?: string;
};

type PublicArticle = {
  _id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  publishedAt: number;
  coverUrl: string | null;
};

type PublicEvent = {
  _id: string;
  title: string;
  description: string;
  startsAt: number;
  endsAt: number | null;
  location: string | null;
  category: string | null;
  coverUrl: string | null;
};

type Copy = Record<string, string>;

const DEFAULT_COPY: Copy = defaultsFor(PAGES.home);

const EMPTY_STATS: PublicStats = {
  verifiedAlumni: 0,
  openJobs: 0,
  countries: 0,
  introsPct: 0,
};

const DATE_FMT = new Intl.DateTimeFormat("en-PH", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const TIME_FMT = new Intl.DateTimeFormat("en-PH", {
  hour: "numeric",
  minute: "2-digit",
});

const MONTH_FMT = new Intl.DateTimeFormat("en-PH", { month: "short" });

async function safeFetch<T>(p: Promise<T>, fallback: T): Promise<T> {
  try {
    return await p;
  } catch {
    return fallback;
  }
}

/** Render text with admin-entered line breaks preserved. */
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {line}
        </span>
      ))}
    </>
  );
}

export default async function HomePage() {
  const [copy, stats, jobs, mentors, articles, events] = await Promise.all([
    safeFetch(
      fetchQuery(api.siteContent.get, { key: "home" }) as Promise<Copy>,
      DEFAULT_COPY,
    ),
    safeFetch(fetchQuery(api.analytics.publicStats, {}), EMPTY_STATS),
    safeFetch(fetchQuery(api.jobs.publicFeatured, {}), [] as PublicJob[]),
    safeFetch(
      fetchQuery(api.directory.publicMentors, {}),
      [] as PublicMentor[],
    ),
    safeFetch(
      fetchQuery(api.articles.listPublished, { limit: 3 }),
      [] as PublicArticle[],
    ),
    safeFetch(
      fetchQuery(api.events.listPublic, { limit: 3 }),
      [] as PublicEvent[],
    ),
  ]);

  const c: Copy = { ...DEFAULT_COPY, ...copy };

  return (
    <>
      <Hero copy={c} />
      <StatsStrip stats={stats} />
      <HowItWorks copy={c} />
      <FeaturedJobs jobs={jobs} copy={c} />
      <MentorSpotlight mentors={mentors} copy={c} />
      <NewsAndEvents articles={articles} events={events} />
      <EmployerBand />
      <Testimonial copy={c} />
      <FinalCTA copy={c} />
    </>
  );
}

/** The gold arch that tops each college tile in the hero. */
function ArchHead() {
  return (
    <svg viewBox="0 0 160 68" aria-hidden="true">
      <path className="pub-rim" fill="#e0b95f" d="M0 0C0 36 42 54 80 68C118 54 160 36 160 0Z" />
      <path fill="#ffffff" d="M4 -4V0C4 33 44 50 80 63.5C116 50 156 33 156 0V-4Z" />
    </svg>
  );
}

function Hero({ copy }: { copy: Copy }) {

  return (
    <section className="pub-hero">
      {/* Decorative: the campus photo, tinted, under a navy veil. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pub-hbg" src="/auf-campus-duotone.jpg" alt="" aria-hidden />
      <div className="pub-veil" aria-hidden />
      <div className="pub-wrap">
        <p className="pub-open">{copy.heroBadge}</p>
        <h1>
          {copy.heroTitleLead} {copy.heroTitleAccent}
          <br />
          {copy.heroTitleMiddle} {copy.heroTitleHighlight}
        </h1>
        <div className="pub-hrow">
          <div>
            <p className="pub-lead">{copy.heroSubtitle}</p>
            <div className="pub-btns">
              <Link href="/signup" className="pub-btn">
                {copy.heroPrimaryCta}
              </Link>
              <Link href="/for-employers" className="pub-btn is-ow">
                {copy.heroSecondaryCta}
              </Link>
              <Link href="/login" className="pub-owl lk-arrow">
                I already have an account <LinkArrow />
              </Link>
            </div>
          </div>
          <div className="pub-find">
            {/* Same filter the public board understands: q (free text). */}
            <HeroSearch />
            <p>
              <b>{copy.heroSocialProofNumber}</b> {copy.heroSocialProofText}
            </p>
          </div>
        </div>

        <nav
          className="pub-arcade"
          aria-label="Colleges"
          style={{ "--n": DEPARTMENTS.length } as React.CSSProperties}
        >
          {DEPARTMENTS.map(({ name, mascot, logo }, i) => {
            const m = name.match(/^(College of|School of)\s+(.*)$/);
            // "CCS Dragons" → code "CCS", team "Dragons".
            const [code, ...team] = mascot.split(" ");
            return (
              <Link
                key={name}
                href="/colleges"
                className="pub-arch"
                title={name}
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="pub-arch-in">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo} alt="" width={88} height={88} loading="lazy" decoding="async" />
                  {/* Full name: shown on the mobile arches, read by screen
                      readers everywhere; the desktop strip shows the code. */}
                  <span className="pub-arch-name">
                    {m ? (
                      <>
                        <small>{m[1]}</small>
                        <b>{m[2]}</b>
                      </>
                    ) : (
                      <b>{name}</b>
                    )}
                  </span>
                  <span className="pub-arch-code" aria-hidden>
                    <b>{code}</b>
                    <small>{team.join(" ")}</small>
                  </span>
                </span>
                <ArchHead />
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

function StatsStrip({ stats }: { stats: PublicStats }) {
  const fmt = (n: number) => (n > 0 ? n.toLocaleString() : "—");
  const pct = (n: number) => (n > 0 ? `${n}%` : "—");
  const rows: Array<[string, string]> = [
    [fmt(stats.verifiedAlumni), "Verified alumni"],
    [fmt(stats.openJobs), "Jobs published"],
    [stats.countries > 0 ? String(stats.countries) : "—", "Countries"],
    [pct(stats.introsPct), "Jobs with insider intro"],
  ];
  return (
    <div className="pub-wrap">
      <div className="pub-stats">
        {rows.map(([v, l]) => (
          <p key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function HowItWorks({ copy }: { copy: Copy }) {
  const steps = [
    { t: copy.howStep1Title, d: copy.howStep1Body, Icon: ShieldCheck },
    { t: copy.howStep2Title, d: copy.howStep2Body, Icon: Users },
    { t: copy.howStep3Title, d: copy.howStep3Body, Icon: Briefcase },
  ];
  return (
    <section className="pub-sec" id="how" aria-labelledby="how-title">
      <div className="pub-wrap pub-how">
        <div>
          <p className="pub-eyebrow">{copy.howEyebrow}</p>
          <h2 id="how-title">
            <Lines text={copy.howTitle} />
          </h2>
          <ol className="pub-steps">
            {steps.map(({ t, d, Icon }) => (
              <li key={t}>
                <Icon strokeWidth={1.5} aria-hidden />
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ReferralIllustration />
      </div>
    </section>
  );
}

/**
 * Illustration of a referral in progress: a verified employer's role, a
 * referral request and the alum who can refer. Decorative — hidden from
 * assistive tech and out of the tab order.
 */
function ReferralIllustration() {
  return (
    <div className="pub-letter" aria-hidden>
      <div className="pub-job1">
        <p>Kumu · Verified employer ✓</p>
        <h3>Frontend Engineer</h3>
        <p className="pub-m">Taguig, NCR · Hybrid · ₱70K – ₱95K</p>
        <p>4 AUF alumni work here</p>
        <p className="pub-m">Anjelica P. is open to referring</p>
      </div>
      <div className="pub-sheet">
        <p className="pub-sheet-top">
          <span>Referral request</span>
          <span>2 min ago</span>
        </p>
        <q>
          &ldquo;Hi Anjelica! Saw your post about the Kumu frontend role. Would love to chat
          about it. I&apos;m BS IT &apos;23, currently at HealthLink…&rdquo;
        </q>
        <div className="pub-btns">
          <button type="button" className="pub-btn is-s" tabIndex={-1}>
            Refer Lara
          </button>
          <button type="button" className="pub-btn is-s is-o" tabIndex={-1}>
            Reply
          </button>
        </div>
      </div>
      <div className="pub-who">
        <Initials name="Anjelica Pineda" />
        <div>
          <p>
            <b>Anjelica Pineda</b>
          </p>
          <p className="pub-m">BS IT &apos;21 · Sr. Frontend Eng.</p>
          <p className="mt-1.5">
            <span className="pub-tag">Open to refer</span>
            <span className="pub-tag">Mentor</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function formatPay(job: PublicJob): string | null {
  const { salaryMin, salaryMax, salaryCurrency } = job;
  if (salaryMin == null && salaryMax == null) return null;
  const cur = salaryCurrency ?? "PHP";
  const sym = cur === "PHP" ? "₱" : `${cur} `;
  const fmt = (n: number) =>
    n >= 1000 ? `${sym}${(n / 1000).toFixed(0)}K` : `${sym}${n}`;
  if (salaryMin != null && salaryMax != null) {
    return `${fmt(salaryMin)} – ${fmt(salaryMax)}`;
  }
  return fmt((salaryMin ?? salaryMax) as number);
}

function FeaturedJobs({ jobs, copy }: { jobs: PublicJob[]; copy: Copy }) {
  return (
    <section className="pub-sec !pt-0" id="jobs" aria-labelledby="jobs-title">
      <div className="pub-wrap">
        <div className="pub-hd">
          <div>
            <p className="pub-eyebrow">{copy.jobsEyebrow}</p>
            <h2 id="jobs-title">
              <Lines text={copy.jobsTitle} />
            </h2>
          </div>
          <Link href="/careers" className="pub-btn is-o">
            Browse all openings <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        {jobs.length === 0 ? (
          <div className="pub-empty pub-ledger">
            <p>No jobs published yet.</p>
            <p>Be the first employer to reach AUF alumni.</p>
            <Link href="/for-employers" className="pub-btn mt-6">
              Post a job <LinkArrow />
            </Link>
          </div>
        ) : (
          <div className="pub-ledger">
            {jobs.map((j) => {
              const pay = formatPay(j);
              return (
                <Link key={j._id} href="/login" className="pub-row">
                  <div>
                    <h3>{j.title}</h3>
                    <p className="pub-m">Posted recently</p>
                  </div>
                  <p>{j.employerName}</p>
                  <p className="pub-m">{j.location}</p>
                  <p className="pub-pay">{pay ?? ""}</p>
                  <p className="pub-go">
                    <span className="pub-tag !mr-0">{j.employerSlug || "partner"}</span>
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function batchSuffix(batch?: number): string {
  if (batch == null) return "";
  const yy = String(batch).slice(-2);
  return `'${yy}`;
}

function MentorSpotlight({
  mentors,
  copy,
}: {
  mentors: PublicMentor[];
  copy: Copy;
}) {
  const bullets = copy.mentorsBullets
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <section className="pub-sec pub-ment" id="mentors" aria-labelledby="mentors-title">
      <div className="pub-wrap pub-ment-g">
        <div>
          <p className="pub-eyebrow">{copy.mentorsEyebrow}</p>
          <h2 id="mentors-title">{copy.mentorsTitle}</h2>
          <p>{copy.mentorsBody}</p>
          <ul className="pub-ticks">
            {bullets.map((p) => (
              <li key={p}>
                <Check aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <Link href="/signup" className="pub-btn">
            Browse mentors <LinkArrow />
          </Link>
        </div>

        {mentors.length === 0 ? (
          <div>
            <h3 className="text-[28px] text-[var(--pub-navy)]">No mentors listed yet.</h3>
            <p className="mt-2 mb-6">Verified alumni can opt-in to mentor from their profile.</p>
            <Link href="/signup" className="pub-btn is-o">
              Join and opt in <LinkArrow />
            </Link>
          </div>
        ) : (
          <ul className="pub-niches">
            {mentors.slice(0, 4).map((a) => (
              <li key={a._id}>
                <Link href={`/u/${a.slug}`} className="pub-niche">
                  <Portrait name={a.displayName} />
                  <span className="pub-niche-b">
                    <h3>{a.displayName}</h3>
                    {(a.batch != null || a.program) && (
                      <p className="pub-niche-k">
                        {batchSuffix(a.batch)}
                        {a.batch != null && a.program ? " · " : ""}
                        {a.program ?? ""}
                      </p>
                    )}
                    <p>
                      {a.currentRole ?? "Open to mentor"}
                      {a.company && <> · {a.company}</>}
                    </p>
                    <span className="pub-niche-f">
                      <span className="pub-niche-r">
                        <Star size={14} aria-hidden /> 4.9 · 124 sessions
                      </span>
                      <span className="pub-lk lk-arrow">Book <LinkArrow /></span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/**
 * Newsroom and upcoming events, side by side. Each half renders only when it
 * has something in it — an empty "latest news" strip reads worse than none.
 *
 * Only events an admin has explicitly marked public reach the events list
 * (see events.listPublic). RSVP needs an account, hence the sign-in call to
 * action rather than a link into the alumni app that would bounce to /login.
 */
function NewsAndEvents({
  articles,
  events,
}: {
  articles: PublicArticle[];
  events: PublicEvent[];
}) {
  if (articles.length === 0 && events.length === 0) return null;
  return (
    <section className="pub-sec" id="news">
      <div className="pub-wrap pub-newsec">
        {articles.length > 0 && (
          <div>
            <p className="pub-eyebrow">Newsroom</p>
            <h2>News and stories from the network</h2>
            <div className="pub-news">
              {articles.map((a, i) => (
                <NewsCard
                  key={a._id}
                  href={`/news/${a.slug}`}
                  title={a.title}
                  excerpt={a.excerpt}
                  category={a.category}
                  date={DATE_FMT.format(new Date(a.publishedAt))}
                  coverUrl={a.coverUrl}
                  index={i}
                />
              ))}
            </div>
            <Link href="/news" className="pub-btn is-o">
              Read the newsroom <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        )}
        {events.length > 0 && (
          <div>
            <p className="pub-eyebrow">What&apos;s on</p>
            <h2>Upcoming alumni events</h2>
            <div className="pub-evs">
            {events.map((e) => {
              const start = new Date(e.startsAt);
              return (
                <div key={e._id} className="pub-ev">
                  <p className="pub-ev-d" aria-hidden>
                    <span>{MONTH_FMT.format(start)}</span>
                    <b>{start.getDate()}</b>
                  </p>
                  <div>
                    <h3>{e.title}</h3>
                    <p className="pub-m">
                      {DATE_FMT.format(start)} · {TIME_FMT.format(start)}
                    </p>
                    {e.location && <p className="pub-m">{e.location}</p>}
                    <p className="pub-x line-clamp-3">{e.description}</p>
                  </div>
                </div>
              );
            })}
            </div>
            <Link href="/login" className="pub-btn is-o">
              Sign in to RSVP <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/** Employer pitch — the same copy as the /for-employers header. */
function EmployerBand() {
  return (
    <section className="pub-emp" id="employers" aria-labelledby="employers-title">
      <div className="pub-wrap">
        <h2 id="employers-title">Hire AUF-verified alumni, without the noise.</h2>
        <div>
          <p>
            Reach 38,000+ alumni of Angeles University Foundation, each verified
            against the school registrar. No bot applicants, no recycled resumes
            from unrelated schools, no cold-DM recruiter spam.
          </p>
          <div className="pub-btns">
            <Link href="/for-employers" className="pub-btn is-w">
              Post a job
            </Link>
            <Link href="/companies" className="pub-btn is-ow">
              Hiring partners
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonial({ copy }: { copy: Copy }) {
  return (
    <section className="pub-sec" id="story">
      <div className="pub-wrap pub-quote">
        <Portrait name={copy.testimonialName} />
        <figure>
          <blockquote>&ldquo;{copy.testimonialQuote}&rdquo;</blockquote>
          <figcaption>
            <p>
              <b>{copy.testimonialName}</b>
            </p>
            <p className="pub-m">{copy.testimonialRole}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function FinalCTA({ copy }: { copy: Copy }) {
  return (
    <section className="pub-cta" id="join" aria-labelledby="cta-title">
      <div className="pub-wrap">
        <div>
          <p className="pub-c">{copy.ctaEyebrow}</p>
          <h2 id="cta-title">{copy.ctaTitle}</h2>
          <p>{copy.ctaBody}</p>
        </div>
        <div className="pub-btns">
          <Link href="/signup" className="pub-btn">
            Join free <ArrowRight size={16} aria-hidden />
          </Link>
          <Link href="/login" className="pub-btn is-ow">
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
