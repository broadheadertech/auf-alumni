/**
 * Colleges — public overview of the AUF colleges and their programs.
 *
 * The college + program list comes from the admin-managed taxonomy tables
 * (Admin → Colleges & programs), the same source every picker and filter uses,
 * so this page can't drift from the database. The descriptive blurbs are
 * marketing copy keyed by college name; colleges without one still render.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/lib/convex-api";
import { PageHeader } from "@/components/auf/PublicShell";
import { BLURBS, iconFor, logoFor } from "@/lib/college-content";
import { LinkArrow } from "@/components/auf/LinkArrow";

export const metadata: Metadata = {
  title: "Colleges | AUF Alumni Network",
  description:
    "Browse the AUF colleges and programs represented in the alumni network, from Computer Studies and Engineering to Nursing and Allied Medical Professions.",
};

type CollegeRow = { name: string; programs: string[] };

async function loadColleges(): Promise<CollegeRow[]> {
  try {
    const [colleges, programs] = await Promise.all([
      fetchQuery(api.taxonomy.listColleges, {}),
      fetchQuery(api.taxonomy.listPrograms, {}),
    ]);
    return (colleges as Array<{ name: string }>).map((c) => ({
      name: c.name,
      programs: (programs as Array<{ name: string; collegeName: string }>)
        .filter((p) => p.collegeName === c.name)
        .map((p) => p.name),
    }));
  } catch {
    return [];
  }
}

const NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

export default async function CollegesPage() {
  const colleges = await loadColleges();
  const count = colleges.length;
  const countWord = NUMBER_WORDS[count] ?? String(count);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Colleges" }]}
        eyebrow="Across AUF"
        title={
          count > 0
            ? `${countWord} ${count === 1 ? "college" : "colleges"}, one network.`
            : "Every college, one network."
        }
        lead="Whatever you studied at Angeles University Foundation, this is your network. Browse alumni by college, batch, or program, or filter to the discipline that matches the role you are hiring for."
      />

      <div className="pub-wrap pub-body">
        {count === 0 ? (
          <div className="pub-empty">
            <p>The college list is being updated. Please check back soon.</p>
          </div>
        ) : (
          <ul className="pub-ledger">
            {colleges.map((c) => {
              const Icon = iconFor(c.name);
              const logo = logoFor(c.name);
              return (
                <li key={c.name} className="pub-col7">
                  <span className="pub-pic" aria-hidden>
                    <svg viewBox="0 0 140 210" preserveAspectRatio="none">
                      {/* With a mascot logo the shield turns white (outlined) so the
                          lighter logos keep their contrast. */}
                      <path
                        fill={logo ? "#ffffff" : "#dcede8"}
                        stroke={logo ? "#a3cfc4" : "none"}
                        strokeWidth={2}
                        vectorEffect="non-scaling-stroke"
                        d="M1 1H139V118C139 163 104 189 70 209C36 189 1 163 1 118Z"
                      />
                    </svg>
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logo.src} alt="" width={80} height={80} loading="lazy" decoding="async" />
                    ) : (
                      <Icon strokeWidth={1.5} />
                    )}
                  </span>
                  <div>
                    <h2>{c.name}</h2>
                    {BLURBS[c.name] && <p className="pub-m">{BLURBS[c.name]}</p>}
                  </div>
                  {c.programs.length > 0 ? (
                    <ul>
                      {c.programs.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ) : (
                    <span />
                  )}
                  <p>
                    <Link href="/signup" className="pub-lk lk-arrow">
                      Browse alumni <LinkArrow />
                    </Link>
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
